---
title: "Claude oder ChatGPT zu Movetrics fragen"
description: "Verbinden Sie Ihren KI-Assistenten mit dieser Support-Seite, damit er Fragen zu Movetrics aus unseren Artikeln beantwortet, in Ihrer Sprache und mit Link zur Quelle."
sidebar:
  order: 10
---

Ihr KI-Assistent kann jeden Artikel dieser Seite lesen. Verbinden Sie ihn einmal und fragen Sie dann in Ihren eigenen Worten und in jeder Sprache: „Wie kopple ich ein zweites Tablet?“, „How do I charge the FDT?“, „Come esporto i dati in CSV?“. Der Assistent durchsucht unsere Artikel, antwortet daraus und verlinkt den verwendeten Artikel.

Die Verbindung ist schreibgeschützt und erreicht nur diese öffentlichen Hilfeartikel. Sie braucht keine Anmeldung, hat keinen Zugriff auf Ihre Aufnahmen, und es werden keine Daten über Sie an uns gesendet.

**Adresse des Connectors:** `https://support.movetrics.com/mcp`

## Claude

1. Öffnen Sie in Claude **Customize > Connectors**.
2. Wählen Sie **+ Add** und dann **Add custom connector**.
3. Fügen Sie `https://support.movetrics.com/mcp` als URL ein und wählen Sie **Continue**.
4. Behalten Sie den Namen (oder geben Sie „Movetrics Support“ ein). Wählen Sie unter **Sign-in method** die Option **No sign-in**.
5. Wählen Sie **Add**.
6. Wählen Sie in einem Chat unten links **+**, dann **Connectors**, und schalten Sie **Movetrics Support** ein.

Eigene Connectors funktionieren in jedem Claude-Tarif; im Free-Tarif können Sie einen hinzufügen. In einem Team- oder Enterprise-Tarif fügt zuerst ein Owner Ihrer Organisation den Connector unter **Organization settings > Connectors** hinzu; danach wählen Sie unter **Customize > Connectors** die Option **Connect**.

## ChatGPT

1. Öffnen Sie in ChatGPT im Browser **Plugins**.
2. Wählen Sie **+** und dann **Add custom MCP server**.
3. Nennen Sie ihn „Movetrics Support“ und geben Sie `https://support.movetrics.com/mcp` als **Server URL** ein.
4. Wählen Sie **No authentication**, bestätigen Sie den Hinweis und wählen Sie **Create as a plugin**.
5. Installieren Sie das Plugin. Tippen Sie in einem Chat **@** und wählen Sie **Movetrics Support**.

Ob Sie einen eigenen Server hinzufügen können, hängt von Ihrem ChatGPT-Tarif und, bei der Arbeit, von den Einstellungen Ihres Workspace ab.

:::tip[Die Menüs sehen anders aus?]
Beide Produkte benennen ihre Menüs ab und zu um. Passt ein Schritt nicht, suchen Sie in deren Hilfe nach „custom connector“ (Claude) oder „custom MCP server“ (ChatGPT). Die Adresse bleibt gleich.
:::

## Ohne Connector

Fügen Sie diesen Link in einen beliebigen KI-Assistenten ein und stellen Sie Ihre Frage dazu: `https://support.movetrics.com/de/llms.txt`. Er listet jeden Artikel mit einem direkten Link zu einer reinen Textfassung. Englisch: `https://support.movetrics.com/llms.txt`.

## Gut zu wissen

- Der Assistent antwortet aus unseren Artikeln, kann sich aber trotzdem irren. Öffnen Sie bei allem, was wichtig ist, den verlinkten Artikel.
- Er interpretiert Ihre Ergebnisse nicht medizinisch. Movetrics-Systeme messen Kräfte und Momente, berechnen Kennwerte und zeigen sie an, für Sport, Forschung, Lehre sowie fachlich angeleitetes Training und Rehabilitation. Sie sind keine Medizinprodukte. Sie diagnostizieren, behandeln, überwachen oder prognostizieren keine Krankheiten oder Zustände, und ihre Ergebnisse ersetzen nicht das fachliche Urteil.
- Für Garantie und Bedingungen sind die [Rechtstexte auf movetrics.com](https://movetrics.com/terms/#de) verbindlich.
- Beantworten die Artikel Ihre Frage nicht, [kontaktieren Sie uns](/de/contact/). Ein Mensch antwortet innerhalb eines Arbeitstags.
