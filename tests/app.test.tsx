import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../src/App';
import { SCHEMES } from '../src/data/schemes';

// Polyfill scrollIntoView for jsdom
if (!Element.prototype.scrollIntoView) {
  Element.prototype.scrollIntoView = vi.fn();
}

describe('SchemeSaathi End-to-End Application Tests', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  it('1. Main screen loads with offline/demo notice and all 18 schemes', () => {
    render(<App />);
    expect(screen.getByText('SchemeSaathi')).toBeTruthy();
    expect(
      screen.getByText('API key not set — running in offline/demo mode')
    ).toBeTruthy();
    expect(screen.getByText('18 schemes shown')).toBeTruthy();
  });

  it('2. All six categories filter schemes accurately', async () => {
    const user = userEvent.setup();
    render(<App />);

    const categories = [
      { label: 'Farmer', expected: 'PM-KISAN Samman Nidhi' },
      { label: 'Student', expected: 'National Scholarship Portal (NSP) Post-Matric Aid' },
      { label: 'Women', expected: 'Pradhan Mantri Ujjwala Yojana (PMUY)' },
      { label: 'Pension', expected: 'Atal Pension Yojana (APY)' },
      { label: 'Employment', expected: 'PM Vishwakarma Yojana' },
      { label: 'Healthcare', expected: 'Ayushman Bharat PM-JAY' },
    ];

    for (const cat of categories) {
      const tab = screen.getByRole('tab', { name: new RegExp(cat.label) });
      await user.click(tab);
      expect(screen.getByText('3 schemes shown')).toBeTruthy();
      expect(screen.getByText(cat.expected)).toBeTruthy();
    }
  });

  it('3. Instant keyword search filters schemes across languages', async () => {
    const user = userEvent.setup();
    render(<App />);

    const searchInput = screen.getByPlaceholderText(/Search schemes/i);
    await user.type(searchInput, 'Vishwakarma');

    expect(screen.getByText('1 schemes shown')).toBeTruthy();
    expect(screen.getByText('PM Vishwakarma Yojana')).toBeTruthy();

    await user.clear(searchInput);
    expect(screen.getByText('18 schemes shown')).toBeTruthy();
  });

  it('4. Eligibility questionnaire produces matching results and shows official preliminary disclaimer', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getAllByRole('button', { name: /^Eligibility$/i })[0]);

    // Step 1: Farmer
    await user.click(
      screen.getByRole('button', { name: /Farmer \/ Agricultural Cultivator/i })
    );
    await user.click(screen.getByRole('button', { name: /^Next$/i }));

    // Step 2: Age 26 - 40
    await user.click(screen.getByRole('button', { name: /26 – 40 years/i }));
    await user.click(screen.getByRole('button', { name: /^Next$/i }));

    // Step 3: Income BPL
    await user.click(screen.getByRole('button', { name: /Below ₹1\.5 Lakh/i }));
    await user.click(screen.getByRole('button', { name: /^Next$/i }));

    // Step 4: Male
    await user.click(screen.getByRole('button', { name: /^Male$/i }));
    await user.click(screen.getByRole('button', { name: /^Next$/i }));

    // Step 5: Rural + All India -> See Preliminary Matches
    await user.click(
      screen.getByRole('button', { name: /See Preliminary Matches/i })
    );

    expect(screen.getByText(/Preliminary Scheme Matches/i)).toBeTruthy();
    expect(screen.getByText('Illustrative Eligibility Match')).toBeTruthy();
    expect(
      screen.getAllByText(
        /Preliminary guidance only\. Final eligibility is determined by the relevant government authority\./i
      ).length
    ).toBeGreaterThan(0);
    expect(screen.getByText('PM-KISAN Samman Nidhi')).toBeTruthy();
  });

  it('5. Scheme details modal opens with verified info, benefits, docs, and valid external official portal links', async () => {
    const user = userEvent.setup();
    render(<App />);

    const detailButtons = screen.getAllByRole('button', {
      name: /View Details/i,
    });
    await user.click(detailButtons[0]);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeTruthy();
    expect(
      within(dialog).getByText('Verified scheme information')
    ).toBeTruthy();
    expect(
      within(dialog).getByText('Official Eligibility Criteria')
    ).toBeTruthy();
    expect(within(dialog).getByText('Required Documents')).toBeTruthy();

    const portalLink = within(dialog).getByRole('link', {
      name: /Visit Official Portal/i,
    });
    expect(portalLink.getAttribute('href')).toBe('https://pmkisan.gov.in/');
    expect(portalLink.getAttribute('target')).toBe('_blank');
    expect(portalLink.getAttribute('rel')).toBe('noopener noreferrer');

    // Verify all 18 dataset portal URLs are well-formed https URLs
    for (const scheme of SCHEMES) {
      expect(scheme.officialPortal.startsWith('https://')).toBe(true);
    }
  });

  it('6. Language switching translates interface dynamically to Telugu and Hindi without refresh', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Switch to Telugu
    await user.click(screen.getByRole('button', { name: /Switch language to Telugu/i }));
    expect(screen.getByText('పథకాల అన్వేషణ')).toBeTruthy();
    expect(screen.getByText('వాయిస్ సహాయకుడు')).toBeTruthy();
    expect(screen.getByText('పీఎం-కిసాన్ సమ్మాన్ నిధి')).toBeTruthy();

    // Switch to Hindi
    await user.click(screen.getByRole('button', { name: /Switch language to Hindi/i }));
    expect(screen.getByText('योजना खोजें')).toBeTruthy();
    expect(screen.getByText('वॉइस सहायक')).toBeTruthy();
    expect(screen.getByText('पीएम-किसान सम्मान निधि')).toBeTruthy();
  });

  it('7. Voice text fallback, SpeechRecognition error handling, and unavailable speechSynthesis fallback work gracefully', async () => {
    const user = userEvent.setup();

    // Mock SpeechRecognition to simulate denied permission error
    const mockStop = vi.fn();
    class MockSpeechRecognition {
      lang = '';
      interimResults = false;
      maxAlternatives = 1;
      continuous = false;
      onresult: ((e: unknown) => void) | null = null;
      onerror: ((e: { error?: string }) => void) | null = null;
      onend: (() => void) | null = null;
      start() {
        this.onerror?.({ error: 'not-allowed' });
      }
      stop = mockStop;
    }
    (window as unknown as Record<string, unknown>).SpeechRecognition =
      MockSpeechRecognition;

    render(<App />);

    // Trigger mic -> denied permission handled gracefully
    const micBtn = screen.getByRole('button', { name: /Tap to Speak/i });
    await user.click(micBtn);
    expect(
      screen.getByText(/Microphone permission was denied/i)
    ).toBeTruthy();

    // Test text fallback query submission
    const queryInput = screen.getByPlaceholderText(/Ask about farmer support/i);
    await user.type(queryInput, 'health insurance 5 lakh');
    await user.click(screen.getByRole('button', { name: /^Ask$/i }));

    expect(
      screen.getByText(/Based on your query, I recommend Ayushman Bharat PM-JAY/i)
    ).toBeTruthy();

    // Clicking Listen when speechSynthesis is unavailable in jsdom shows non-blocking fallback notice
    const listenButtons = screen.getAllByRole('button', { name: /^Listen$/i });
    await user.click(listenButtons[0]);
    expect(
      screen.getByText(/Voice playback \(speech synthesis\) is unavailable/i)
    ).toBeTruthy();

    delete (window as unknown as Record<string, unknown>).SpeechRecognition;
  });

  it('8 & 9. Saved schemes and document readiness checklist persist in localStorage across refresh', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);

    // Save the first scheme (PM-KISAN)
    const saveButtons = screen.getAllByRole('button', { name: /^Save$/i });
    await user.click(saveButtons[0]);

    // Navigate to Saved tab
    await user.click(screen.getByRole('button', { name: /Saved \(1\)/i }));
    expect(screen.getByText('PM-KISAN Samman Nidhi')).toBeTruthy();
    expect(screen.getByText('0/4 documents ready')).toBeTruthy();

    // Check 2 documents
    const checkboxes = screen.getAllByRole('checkbox');
    await user.click(checkboxes[0]);
    await user.click(checkboxes[1]);
    expect(screen.getByText('2/4 documents ready')).toBeTruthy();

    // Unmount and remount App to simulate full browser page reload
    unmount();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Saved \(1\)/i }));
    expect(screen.getByText('PM-KISAN Samman Nidhi')).toBeTruthy();
    expect(screen.getByText('2/4 documents ready')).toBeTruthy();
  });
});
