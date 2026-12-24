---
title: "Enterprise AI in Practice (19): The CISO's Green Light — How 144 Granular Permissions Deliver Per-User Data Security"
author: MatrixOrigin
description: "Part 4 of Enterprise AI in Practice: unpack MOI's enterprise RBAC governance—least-privilege custom roles with a visual Inheritance Graph, a 144-control granular permission matrix spanning seven domains, and User Tags driving dynamic row- and column-level security across both SQL queries and AI agent conversations."
tags: ["Technical Insights"]
keywords: ["MOI 5.0", "RBAC", "Granular Permissions", "User Tags", "Row-Level Security"]
date: "2026-12-25T17:00:00+08:00"
publishTime: "2026-12-25T17:00:00+08:00"
image:
  "1": "/images/blog-covers/technical.png"
  "235": "/images/blog-covers/technical.png"
lang: en
status: published
translations:
  zh: moi-5-enterprise-ai-in-practice-19
---

**Series Guide | Part 4: Industry Scenarios & End-to-End Business Loops**Scaling enterprise AI requires two pillars: undeniable business capability and airtight governance. Part 4 pairs real-world industry breakthroughs with enterprise-grade security controls so leadership can deploy with confidence.**Previously & What's New:** In Articles 17 and 18, we saw MOI drive immediate value across executive meeting accountability and precision manufacturing CAD reuse. Yet every CEO and CIO who has led digital transformation knows the moment of truth: **the deeper AI reaches into core business assets, the stricter security and compliance scrutiny becomes.** *"If we connect our billing tables, contracts, and R&D blueprints to AI, what stops a newly hired regional analyst from prompting the agent to reveal global pricing floors?"* In Article 19, we deliver the CISO's green light — unpacking MOI's **144 granular permissions**, visual **Inheritance Graph**, and **User Tags** for dynamic row- and column-level security.

## 1. Why Most Enterprise AI Pilots Stall at Security Review

When organizations pilot AI platforms, they routinely get trapped between two broken extremes:

**Too open, instant veto:** Access control is coarse — just "Admin" and "User." To make the AI useful, teams expose the entire database. Information Security reviews the architecture and shuts the project down on day one.

**Too locked down, zero adoption:** To stay safe, IT locks every core table and knowledge base. Employees ask routine business questions, get hit with "Access Denied," and abandon the tool within a week.

In financial services, manufacturing, energy, healthcare, and mid-to-large SaaS enterprises, real governance demands precision: **every user sees everything they need to do their job, not a single row beyond it — and can leverage AI productively without any risk of deleting data or altering production configurations.**

## 2. Live Walkthrough: Three Lines of Defense in MOI's Enterprise RBAC
::html-demo{src="./images/1.html" height="480" title="Enterprise AI in Practice 19 | Enterprise RBAC: 144 Permissions and Row Security"}

In our live walkthrough, we opened MOI's **Users & Permissions -> Role Permissions** workspace to show how MOI enforces least-privilege governance across the entire AI and data stack.

**Step 1: Least-Privilege Custom Roles + Visual Role Inheritance Graph**

Alongside built-in superadmin and admin roles, we configured a realistic frontline business role: **`regional_cs_analyst_en`** (Regional Customer Success Analyst).

Built strictly on the principle of least privilege, this role receives:

**Exactly `13` read-only and usage permissions:** Analysts can browse data catalogs, query semantic models, view business dashboards, and interact with designated AI agents.

**Zero destructive or administrative privileges:** All permissions to delete records, modify table schemas, or alter system settings are completely stripped away.

Even better, clicking the **Inheritance Graph** tab renders the entire role hierarchy and permission propagation tree as an interactive visual diagram. Security auditors no longer have to wade through hundreds of pages of JSON or YAML configs — one glance confirms there are no privilege leaks or unintended escalations.

![1.png](./images/1.png)

*Figure 1 | MOI Enterprise RBAC 144-permission matrix spanning seven operational domains*

**Step 2: The 144-Control Granular Permission Matrix**

Clicking **Create Role** reveals the full depth of MOI's governance engine: a unified matrix of **144 granular permission controls** spanning every layer of the platform:

**Full-stack asset coverage:** Data Catalogs, Databases, Tables, File Volumes, Knowledge Bases, Data Workflows, Dashboards, AI Agents, and SQL Execution History are all governed under one consistent framework.

**Action-level granularity:** Every asset class is cleanly divided into four distinct control levels — **View, Use, Edit, and Delete**.

Administrators can let analysts *use* dashboards without *deleting* them, let sales reps *query* knowledge bases without *exporting* raw source files, and let data engineers *run* workflows without *touching* finance schemas.

## 3. User Tags: Dynamic Row- and Column-Level Isolation for Both SQL and AI

Role permissions decide *which rooms* an employee can enter. But inside a shared *Global Customer Renewal Table*, how do you ensure the East China manager only sees East China accounts while the North America lead only sees North America accounts?

MOI solves this cleanly with **User Management & User Tags**. After inviting team members and assigning base roles, administrators attach structured attribute tags to each user profile — such as region, department, seniority level, or product line.

Those tags automatically enforce dynamic **row-level and column-level security (RLS/CLS)** policies across **both direct SQL queries and AI agent conversations**. When two regional customer success managers ask the exact same AI advisor, *"List my highest-churn-risk VIP accounts,"* MOI evaluates each user's tags at runtime and returns only the accounts they are authorized to view — delivering true **one agent, per-user secure data views** with zero code duplication.

## 4. Key Business Takeaways

**Least Privilege Without Friction:** Custom roles like regional_cs_analyst_en grant only the exact **13 read/use permissions** needed for daily work while completely blocking destructive edits or deletions.

**144 Granular Controls + Visual Audits:** Governs every table, volume, knowledge base, workflow, dashboard, and AI agent across View/Use/Edit/Delete actions, backed by a visual **Inheritance Graph** for effortless compliance sign-off.

**Tag-Driven Per-User Isolation:** **User Tags** enforce automatic row- and column-level data boundaries across both SQL and AI chat, giving heavily regulated enterprises the confidence to scale AI company-wide.
