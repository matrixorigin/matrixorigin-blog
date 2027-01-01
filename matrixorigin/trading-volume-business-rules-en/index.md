---
title: "What does “three times normal trading volume” mean?"
date: "2026-12-25"
description: "“Find stocks trading at three times normal volume before an announcement.” The most revealing result may be a stock missing from the list."
lang: en
status: published
tags: [knowledge-hub]
topic: data
translations:
  zh: trading-volume-business-rules-zh
---

# What does “three times normal trading volume” mean?

“Find stocks trading at three times normal volume before an announcement.” The most revealing result may be a stock missing from the list. It traded three million shares yesterday against a historical daily average of one million. Why did it disappear?

### Moving the window by one day changes the list

Take a series simple enough to calculate by hand. Each of the preceding thirty sessions recorded one million shares. Three million on the observation day is exactly three times the average. A filter for “at least three times” includes the stock. A strict “more than” comparison drops it.

Even an inclusive filter can miss it. Shift the window forward one day, removing one million shares and adding the three million observed. The total reaches 32 million over thirty sessions, or about 1.0667 million per day. Using the unrounded average, the ratio falls to 2.8125.

In the Hong Kong Securities and Futures Commission pilot described by MatrixOrigin, analysts could ask in English or Chinese. The router requested missing dates. The source database precomputed 30-day average volume, 50-day moving averages and consecutive days above the moving average on a T+1 schedule. Analysts could inspect how those measures were derived. <sup>[1]</sup>

### What happens to the denominator during a suspension?

Now consider a stock suspended for five sessions, with one million shares traded on each of the other twenty-five days. Averaging over active days gives one million. Counting the five suspensions as zero volume reduces the daily average to about 833,333 shares.

At 2.6 million shares on the observation day, the first convention produces a ratio of 2.6 and the second 3.12. Analysts need the number of days used and the reason for each blank entry. A suspension, a pending update and missing data can look alike in a table while requiring different treatment.

Show the calculation and trading calendar alongside the list. With the same rule, a stock without suspensions may use more days. Analysts can then compare both stocks against visible baselines.

### Where do daytime trades belong after an evening announcement?

Consider a stock that closes at four with an announcement at six that evening. Joining by calendar date could treat earlier trades as reactions to later news. Show the observation window and first and last trades included. Move the announcement to before opening and check which trades change windows.

Historical prices came from SAS, market capitalization and industry from Oracle, and financial records from MongoDB. Holdings changes required access to HKEX’s CCASS site. An HTTP step joined news events with volume baselines. Analysts could inspect executed SQL and derived measures. <sup>[1]</sup> Pick one result and ask where its announcement timestamp and trading date came from.

Ask for companies in the same industry only. The stock universe changes, while the agreed window, suspension convention and threshold should carry over. If many stocks exactly at the threshold suddenly appear, inspect whether the comparison operator changed in the rewritten query.

### Reproducing the same result on an existing metrics platform

A team using the dbt Semantic Layer can start by showing how MetricFlow builds queries across related entities using existing measures and dimensions. <sup>[2]</sup> If analysts routinely move between announcements, prices and holdings in one conversation, give MOI the same questions and examine how it routes and clarifies them. An organization can retain a central owner for metrics while adding cross-source workflows.

The Spider dataset contains 10,181 natural language questions across 200 databases, illustrating the difficulty of generating queries across databases.<sup>[3]</sup> For the missing stock, trace one result backwards. Find the announcement time, verify the first and last sessions in the average and inspect whether the threshold includes equality. The first departure from the agreed rule explains where the list began to change.

### References

[1] [matrixorigin.cn · hk sfc market data analyst](https://matrixorigin.cn/case/hk-sfc-market-data-analyst)

[2] [docs.getdbt.com · build metrics intro](https://docs.getdbt.com/docs/build/build-metrics-intro)

[3] [aclanthology.org · D18 1425](https://aclanthology.org/D18-1425/)
