// Solovéy store links: the one place to change when the stores go public.
// The apps keep their own copies (Android and iOS each have one place too).

export const stores = {
  // Today only closed-test testers can install it; the link stays the same when it goes public.
  android: "https://play.google.com/store/apps/details?id=dev.nazarii.solovey",
  // TestFlight public beta for now. When the App Store listing is live, switch to
  // "https://apps.apple.com/app/id6842638947" and set `iphoneBeta` to false.
  iphone: "https://testflight.apple.com/join/g1dNrnNs",
};

// The iPhone button says «Бета для iPhone» / "iPhone beta" while this is true.
export const iphoneBeta = true;

// Shows one quiet line under the store buttons: Android installs are by invitation for now.
export const androidClosedTest = true;

export const contact = "hello@nazarii.dev";
