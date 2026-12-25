// Solovéy store links: the one place to change when the stores go public.
// The apps keep their own copies (Android and iOS each have one place too).

export const stores = {
  // Today only closed-test testers can install it; the link stays the same when it goes public.
  android: "https://play.google.com/store/apps/details?id=dev.nazarii.solovey",
  // TestFlight public beta for now. When the App Store listing is live, switch to
  // "https://apps.apple.com/app/id6842638947" and set `iphoneBeta` to false.
  iphone: "https://testflight.apple.com/join/g1dNrnNs",
};

// The number after `pt=` in any campaign link made in App Store Connect → Analytics →
// Campaigns (Apple offers those only once the app has some data). Apple counts downloads
// per link only when it's there; Google Play needs nothing like it.
export const appleProvider = "";

// A link's tag, `?from=instagram`: the same rule as on the server and in the Android app.
const tag = /^[a-z0-9_-]{1,32}$/;
export const isTag = (from: string | null): from is string => from !== null && tag.test(from);

/** The store addresses, telling each store which link the person came by. */
export function storesFor(from: string) {
  const android = new URL(stores.android);
  android.searchParams.set("referrer", `utm_source=${from}`);
  const iphone = new URL(stores.iphone);
  // TestFlight has no such thing, so this waits for the App Store address above.
  if (iphone.hostname === "apps.apple.com" && appleProvider) {
    iphone.searchParams.set("pt", appleProvider);
    iphone.searchParams.set("ct", from);
    iphone.searchParams.set("mt", "8");
  }
  return { android: android.href, iphone: iphone.href };
}

// The iPhone button says «Бета для iPhone» / "iPhone beta" while this is true.
export const iphoneBeta = true;

// Shows one quiet line under the store buttons: Android installs are by invitation for now.
export const androidClosedTest = true;

export const contact = "hello@nazarii.dev";
