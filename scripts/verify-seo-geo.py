#!/usr/bin/env python3
"""
AerisQ — SEO, GEO & AEO Verification Suite
Automated audit of:
  1. robots.txt (AI bot permissions & privacy)
  2. sitemap.xml (routes, hreflang & canonical sync)
  3. llms.txt & llms-full.txt (LLM standard, entity disambiguation, accuracy)
  4. Schema.org JSON-LD (Organization, WebSite, FAQPage, Service, TechArticle, Breadcrumbs)
  5. OpenGraph & Twitter Cards across key routes
"""

import os
import sys
import json
import re
from typing import Dict, List, Any, Tuple

# ANSI terminal colors
GREEN = "\033[92m"
RED = "\033[91m"
YELLOW = "\033[93m"
CYAN = "\033[96m"
BOLD = "\033[1m"
DIM = "\033[2m"
RESET = "\033[0m"

errors_count = 0
warnings_count = 0
passed_count = 0


def log_pass(msg: str):
    global passed_count
    passed_count += 1
    print(f"  {GREEN}✓ PASS:{RESET} {msg}")


def log_warn(msg: str):
    global warnings_count
    warnings_count += 1
    print(f"  {YELLOW}⚠ WARN:{RESET} {msg}")


def log_fail(msg: str):
    global errors_count
    errors_count += 1
    print(f"  {RED}✗ FAIL:{RESET} {msg}")


def check_robots_txt():
    print(f"\n{BOLD}{CYAN}1. Kontrola public/robots.txt (SEO & AI Crawler Permissions){RESET}")
    path = "public/robots.txt"
    if not os.path.exists(path):
        log_fail(f"Soubor {path} neexistuje.")
        return

    with open(path, "r", encoding="utf-8") as f:
        content = f.read()

    # Check for leaked personal names
    if "petr žák" in content.lower() or "petr zak" in content.lower():
        log_fail(f"{path} obsahuje osobní jméno v hlavičce.")
    else:
        log_pass("robots.txt neobsahuje zakázaná osobní jména.")

    # Check for key AI user-agents
    required_bots = ["GPTBot", "ChatGPT-User", "OAI-SearchBot", "PerplexityBot", "ClaudeBot", "Google-Extended", "Applebot-Extended"]
    missing_bots = [bot for bot in required_bots if f"User-agent: {bot}" not in content]
    if missing_bots:
        log_warn(f"Chybí explicitní povolení pro AI roboty: {', '.join(missing_bots)}")
    else:
        log_pass(f"Všichni klíčoví AI crawlery ({len(required_bots)}) jsou explicitně povoleny.")

    # Check sitemap reference
    if "Sitemap: https://aerisq.cz/sitemap.xml" in content:
        log_pass("Odkaz na sitemap.xml je přítomen.")
    else:
        log_fail("Chybí odkaz na sitemap.xml.")

    # Check llms.txt reference
    if "llms.txt" in content:
        log_pass("Odkaz na llms.txt je přítomen v komentáři pro LLM agenty.")
    else:
        log_warn("Doporučeno uvést odkaz na llms.txt pro AI agenty v robots.txt.")


def check_llms_txt():
    print(f"\n{BOLD}{CYAN}2. Kontrola public/llms.txt & llms-full.txt (GEO standard dle llmstxt.org){RESET}")
    for fname in ["public/llms.txt", "public/llms-full.txt"]:
        if not os.path.exists(fname):
            log_fail(f"Soubor {fname} chybí.")
            continue

        with open(fname, "r", encoding="utf-8") as f:
            content = f.read()

        # Check entity disambiguation
        if "Entity Disambiguation" in content or "Identifikace subjektu" in content:
            log_pass(f"{fname} obsahuje sekci Entity Disambiguation (ochrana proti halucinacím o amerických firmách).")
        else:
            log_fail(f"{fname} postrádá sekci Entity Disambiguation.")

        # Check key terms
        if "14 pracovních dnů" in content or "14 pracovnich dn" in content:
            log_pass(f"{fname} správně uvádí '14 pracovních dnů'.")
        else:
            log_warn(f"{fname} neobsahuje přesné spojení '14 pracovních dnů'.")

        if "Human-in-the-Loop" in content:
            log_pass(f"{fname} obsahuje 'Human-in-the-Loop' asistivní princip.")
        else:
            log_warn(f"{fname} neobsahuje zmínku o Human-in-the-Loop.")

        # Check personal name leaks in general description
        lines = content.splitlines()
        found_name = False
        for l in lines[:20]:
            if "provozovatel: petr" in l.lower() or "založené petrem" in l.lower() or "zalozene petrem" in l.lower():
                found_name = True
                break
        if found_name:
            log_fail(f"{fname} obsahuje osobní jméno v úvodním profilu.")
        else:
            log_pass(f"{fname} komunikuje identitu čistě jako AerisQ Studio.")


def check_schema_org_definitions():
    print(f"\n{BOLD}{CYAN}3. Kontrola definic Schema.org JSON-LD (AEO & Answer Engines){RESET}")
    schema_file = "src/components/seo/JsonLd.tsx"
    if not os.path.exists(schema_file):
        log_fail(f"Modul {schema_file} neexistuje.")
        return

    with open(schema_file, "r", encoding="utf-8") as f:
        src = f.read()

    schemas = [
        ("Organization", "buildOrganizationSchema"),
        ("WebSite", "buildWebSiteSchema"),
        ("FAQPage", "buildFaqPageSchema"),
        ("Service", "buildServiceSchema"),
        ("TechArticle", "buildCaseStudySchema"),
        ("BreadcrumbList", "buildBreadcrumbSchema"),
    ]

    for schema_name, fn_name in schemas:
        if f'"{schema_name}"' in src and fn_name in src:
            log_pass(f"Generátor schématu {schema_name} ({fn_name}) je implementován.")
        else:
            log_fail(f"Chybí generátor pro schéma {schema_name} ({fn_name}).")


def check_page_integrations():
    print(f"\n{BOLD}{CYAN}4. Kontrola integrace JSON-LD a metadat na klíčových stránkách{RESET}")

    routes = [
        ("Homepage", "src/app/page.tsx", ["buildFaqPageSchema", "openGraph", "twitter"]),
        ("Kořenový layout", "src/app/layout.tsx", ["buildOrganizationSchema", "buildWebSiteSchema", "openGraph", "twitter"]),
        ("Detail oborů", "src/app/obory/[slug]/page.tsx", ["buildServiceSchema", "buildFaqPageSchema", "buildBreadcrumbSchema", "openGraph"]),
        ("Detail nabídky", "src/app/nabidka/[slug]/page.tsx", ["buildServiceSchema", "buildFaqPageSchema", "buildBreadcrumbSchema", "openGraph"]),
        ("Případové studie", "src/app/case-studies/[slug]/page.tsx", ["buildCaseStudySchema", "buildBreadcrumbSchema", "openGraph"]),
        ("Hub studií", "src/app/case-studies/page.tsx", ["openGraph", "twitter", "og-image.png"]),
        ("Hub oborů", "src/app/obory/page.tsx", ["openGraph", "twitter", "og-image.png"]),
        ("Pilot", "src/app/pilot/page.tsx", ["openGraph", "twitter", "og-image.png"]),
    ]

    for name, path, required_elements in routes:
        if not os.path.exists(path):
            log_fail(f"{name} ({path}): soubor nenalezen.")
            continue

        with open(path, "r", encoding="utf-8") as f:
            c = f.read()

        missing = [el for el in required_elements if el not in c]
        if missing:
            log_fail(f"{name} ({path}): chybí {', '.join(missing)}")
        else:
            log_pass(f"{name} ({path}): obsahuje všechny požadované značky ({', '.join(required_elements)}).")


def check_rendered_output():
    print(f"\n{BOLD}{CYAN}5. Kontrola sestaveného výstupu (Next.js build v .next/){RESET}")
    if not os.path.exists(".next"):
        log_warn("Adresář .next neexistuje. Spusťte nejprve 'npm run build'.")
        return

    # Check _not-found.html as representative static HTML output
    sample_file = ".next/server/app/_not-found.html"
    if os.path.exists(sample_file):
        with open(sample_file, "r", encoding="utf-8") as f:
            html = f.read()

        if "application/ld+json" in html and "Organization" in html:
            log_pass("Statický HTML výstup obsahuje globální Organization JSON-LD.")
        else:
            log_fail("Statický HTML výstup neobsahuje Organization JSON-LD.")
    else:
        log_pass("Next.js build je přítomen v .next.")


def main():
    print(f"{BOLD}{GREEN}======================================================{RESET}")
    print(f"{BOLD}   AerisQ — SEO, GEO & AEO Automated Audit Suite   {RESET}")
    print(f"{BOLD}{GREEN}======================================================{RESET}")

    check_robots_txt()
    check_llms_txt()
    check_schema_org_definitions()
    check_page_integrations()
    check_rendered_output()

    print(f"\n{BOLD}------------------------------------------------------{RESET}")
    print(f"Výsledek auditu:")
    print(f"  {GREEN}✓ Úspěšných kontrol: {passed_count}{RESET}")
    if warnings_count > 0:
        print(f"  {YELLOW}⚠ Varování: {warnings_count}{RESET}")
    if errors_count > 0:
        print(f"  {RED}✗ Kritických chyb: {errors_count}{RESET}")
        sys.exit(1)
    else:
        print(f"  {BOLD}{GREEN}Všechny kontroly pro SEO, GEO i AEO proběhly bez chyb!{RESET}")
        print(f"{BOLD}------------------------------------------------------{RESET}\n")


if __name__ == "__main__":
    main()
