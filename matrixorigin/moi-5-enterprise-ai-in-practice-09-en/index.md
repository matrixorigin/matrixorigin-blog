---
title: "Enterprise AI in Practice (09): Auto-Suspend Compute and Zero-Copy Data Sharing—Building a Cost-Smart Data Fabric"
author: MatrixOrigin
description: "Part 2 of the Enterprise AI in Practice series: inside MOI's Data Fabric—10-minute Auto Suspend elastic compute, multi-source connectors that unify legacy systems, and zero-copy read-only cross-department sharing for a cost-smart, secure data foundation."
tags: ["Technical Insights"]
keywords: ["MOI 5.0", "Data Fabric", "Auto Suspend", "Data Connectors", "Zero-Copy Sharing"]
date: "2026-12-11T17:00:00+08:00"
publishTime: "2026-12-11T17:00:00+08:00"
image:
  "1": "/images/blog-covers/technical.png"
  "235": "/images/blog-covers/technical.png"
lang: en
status: published
translations:
  zh: moi-5-enterprise-ai-in-practice-09
---

**Series Guide | Part 2: Data Foundation & Governance**

Welcome back to Part 2 of *Enterprise AI in Practice*! Having tamed unstructured policy documents (Article 07) and structured business tables (Article 08), we now zoom out to the underlying architecture that keeps everything fast, secure, and financially sustainable.

**Previously & What's New:** In Article 08, we used MOI's Unified Catalog and SQL Editor to uncover top at-risk VIP accounts in under half a second. Yet when CIOs and VPs of Engineering evaluate an enterprise data platform, three persistent anxieties always surface: **Cloud Bill Anxiety** (clusters running idle 24/7), **Data Silo Anxiety** (data scattered across legacy databases, Amazon S3, and Alibaba Cloud OSS), and **Security Anxiety** (departments emailing sensitive Excel exports back and forth). Today, we step inside **MatrixOne Intelligence (MOI) 5.0's Data Fabric** to see how **elastic auto-suspend compute, multi-source connectors, and zero-copy data sharing** eliminate all three at once.

## 1. Elastic Compute with 10-Minute Auto Suspend: Motion-Sensor Savings for the Cloud

::html-demo{src="./images/1.html" height="480" title="Enterprise AI in Practice 09 | Auto-Suspend Compute and Zero-Copy Data Sharing"}

Nothing stings a cloud budget more than paying for idle compute—servers humming along at 2:00 AM long after the last analyst has logged off.

Inside MOI's **Compute Resources** console, we inspect our active elastic compute pool, en-analytics-compute. It is a general-purpose CC0 elastic cluster configured with a feature every CFO loves: **10-minute Auto Suspend**.

Think of it like motion-sensor lighting in an executive conference room:

- **Instant Wake on Demand:** The moment an executive opens a dashboard, a pipeline kicks off, or an employee asks an AI agent a question, compute spins up immediately with zero friction.

- **Automatic Shutdown When Idle:** After 10 consecutive minutes of inactivity, the cluster suspends automatically and stops the billing meter—**eliminating wasted idle spend**.

Even better, clicking **Create Compute Resource** lets administrators provision isolated compute pools tailored to specific departments or workloads—one pool for nightly data pipelines, another for live executive dashboards, and a dedicated pool for AI agents. Even if a heavy data sync is running in the background, executive reporting stays silky smooth with zero resource contention.

## 2. Multi-Source Data Connectors: Unify Legacy Systems Without Rip-and-Replace

No enterprise starts with all its data neatly parked in one place. Operational records live in relational databases, raw files sit in cloud object storage like Amazon S3 or Alibaba Cloud OSS, and historical archives reside in legacy data warehouses.

Under MOI's **Data Connections**, clicking **Create Connector** opens a ready-to-use catalog of external data sources:

- Mainstream relational databases

- Cloud object storage (such as Amazon S3 and Alibaba Cloud OSS)

- Enterprise data warehouses

Rather than spending months on disruptive data migrations, teams simply enter connection credentials and let MOI act as an intelligent data highway interchange—connecting and federating siloed sources so both analysts and AI agents can tap into live enterprise data immediately.

![1.png](./images/1.png)

*Figure 1 | MOI Elastic Compute Resources (en-analytics-compute) with 10-minute auto-suspend.*

## 3. Zero-Copy Cross-Department Sharing: A "Glass Display Case" Instead of Flying Spreadsheets

How do most departments share data today? Someone exports a table to Excel, emails it or drops it in a group chat, and the receiving team imports it into their own tool. Within hours, seven duplicate copies exist, storage costs multiply, numbers go stale the moment the source table updates, and access control disappears.

MOI's **Data Sharing** replaces that fragile habit with zero-copy governance. Clicking **Add Publish**, a data owner selects curated, governed tables and publishes them directly to partner workspaces under strict **Read-only** permissions.

It works like issuing a **glass display-case viewing pass** to sibling departments:

- **Zero Redundant Copies:** Data stays in place—no duplicated files, no extra storage bills.

- **Always Live, Always Fresh:** The instant the source table updates, every authorized consumer sees the latest authoritative figures.

- **Auditable & Secure:** Consumers can query and analyze freely without ever altering the underlying table, and every access event is logged for compliance.

## 4. Key Business Takeaways

- **Eliminate Idle Cloud Spend:** The en-analytics-compute (CC0) elastic cluster enforces **10-minute Auto Suspend** and workload isolation—saving money automatically while protecting live performance.

- **Bridge Data Silos Fast:** Built-in **Data Connections** unify relational databases, S3/OSS object storage, and enterprise warehouses without costly migrations.

- **Zero-Copy Governance:** Table-level **Data Sharing** (Add Publish) grants strict **Read-only** cross-workspace access—ending stale Excel exports and redundant storage copies.
