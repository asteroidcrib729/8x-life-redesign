const siteUrl = (process.argv[2] || "https://8x-life-faraz.vercel.app").replace(
  /\/+$/,
  ""
);

async function fetchOnce(url, { expectJson = false, expectImage = false } = {}) {
  console.log(`-> GET ${url}`);
  const res = await fetch(url, {
    redirect: "manual",
    signal: AbortSignal.timeout(15_000),
    headers: { "user-agent": "8x-life-redesign-public-check/1.0" },
  });

  if (res.status >= 300 && res.status < 400) {
    const location = res.headers.get("location") || "";
    const err = new Error(`Unexpected redirect (${res.status}) on ${url} -> ${location}`);
    err.nonRetryable = true;
    throw err;
  }

  if (res.status !== 200) {
    const err = new Error(`Expected HTTP 200 for ${url}, received ${res.status}`);
    err.retryable = res.status >= 500;
    throw err;
  }

  if (expectJson) {
    const data = await res.json();
    if (!data?.ok || data?.database !== "connected") {
      throw new Error(`Unexpected /api/health payload: ${JSON.stringify(data)}`);
    }
    return data;
  }

  if (expectImage) {
    const contentType = res.headers.get("content-type") || "";
    if (!contentType.startsWith("image/")) {
      throw new Error(`Expected image/* content-type on ${url}, got ${contentType}`);
    }
    return { contentType };
  }

  const html = await res.text();
  if (!html.includes("we orchestrate") || html.includes("Vercel Authentication")) {
    const err = new Error(
      `Homepage content check failed or returned Vercel auth gate on ${url}`
    );
    err.nonRetryable = true;
    throw err;
  }

  return { bytes: html.length };
}

async function checkEndpoint(url, options = {}) {
  const maxAttempts = 3;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fetchOnce(url, options);
    } catch (error) {
      const canRetry = !error?.nonRetryable && attempt < maxAttempts;
      if (!canRetry) {
        throw error;
      }
      console.warn(
        `Attempt ${attempt}/${maxAttempts} failed for ${url} (${error.message}); retrying...`
      );
      await new Promise((resolve) => setTimeout(resolve, 2500));
    }
  }
}

async function main() {
  console.log(`Verifying anonymous public access for ${siteUrl}...`);
  const home = await checkEndpoint(`${siteUrl}/`);
  const health = await checkEndpoint(`${siteUrl}/api/health`, { expectJson: true });
  const og = await checkEndpoint(`${siteUrl}/opengraph-image`, { expectImage: true });

  console.log("Public homepage OK:", home);
  console.log("Public /api/health OK:", health);
  console.log("Public /opengraph-image OK:", og);
}

main().catch((err) => {
  console.error("Public release verification failed:", err);
  process.exit(1);
});
