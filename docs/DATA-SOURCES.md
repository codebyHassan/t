# Data Sources & Freshness Policy

- **FMCSA SAFER Company Snapshot** (`https://safer.fmcsa.dot.gov/companysnapshot.aspx`): Official ad-hoc carrier snapshot. Per FMCSA's FAQ, company snapshot data updates daily while inspection and crash counts update weekly.
- **FMCSA Company Census File** (`https://data.transportation.gov/Trucking-and-Motorcoaches/Company-Census-File/az4n-8mr2`): Public bulk census dataset updated daily (~24 hours old); never labeled as real-time.
- **Simulated Demo Carriers** (`data/sample-carriers.json`): Fictional sample records (`9000001`–`9000004`) used for offline/educational testing.
- **Time Zones**: Browser `Intl.DateTimeFormat` using IANA zone identifiers so Daylight Saving Time transitions are handled automatically.
