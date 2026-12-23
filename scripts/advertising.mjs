// Build-only configuration. An inactive provider contributes nothing to the public site.
export function adNetwork({ head, disclosure }) {
  if (!head?.trim() || !disclosure?.trim()) {
    throw new Error("An ad network requires both a tag and a privacy disclosure.");
  }
  return { head, disclosure };
}

export const adsense = adNetwork({
  head: '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4983054307543608" crossorigin="anonymous"></script>',
  disclosure: `We use Google AdSense. Google and its partners may place or read cookies and use web beacons, IP addresses and other identifiers to deliver and measure ads. They may personalize ads based on visits to this and other sites, subject to your choices.

Learn [how Google uses information from partner sites](https://policies.google.com/technologies/partner-sites) and manage personalized advertising in [My Ad Center](https://myadcenter.google.com/).`,
});

// Select a reviewed network here only when it goes live.
export const activeAds = null;
