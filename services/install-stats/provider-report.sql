-- Administrator-only report from recorded installations, not page views or
-- synthetic/historical estimates. Keep unknown to show detection coverage.
SELECT provider, COUNT(*) AS recorded_installations
FROM installations
GROUP BY provider
ORDER BY recorded_installations DESC, provider;
