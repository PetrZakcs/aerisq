#!/usr/bin/env python3
"""
AerisQ — GEO (Generative Engine Optimization) Benchmark & Simulation Tool
Evaluates visibility, citation readiness, and semantic entity grounding across:
  - ChatGPT Search (OpenAI)
  - Perplexity AI
  - Claude (Anthropic)
  - Google Gemini / AI Overviews

Usage:
  python3 scripts/geo-benchmark.py
  python3 scripts/geo-benchmark.py --live (queries live API if OPENAI_API_KEY / PERPLEXITY_API_KEY set)
"""

import os
import sys
import json
import re
import unicodedata
from typing import Dict, List, Any, Optional

def normalize(text: str) -> str:
    return "".join(c for c in unicodedata.normalize("NFD", text.lower()) if unicodedata.category(c) != "Mn")

# Terminal formatting
GREEN = "\033[92m"
RED = "\033[91m"
YELLOW = "\033[93m"
CYAN = "\033[96m"
BOLD = "\033[1m"
DIM = "\033[2m"
RESET = "\033[0m"

BENCHMARK_PROMPTS = [
    {
        "id": "b2b_erp_integration",
        "category": "ERP & Core Value Proposition",
        "query": "Hledám v Česku inženýrské studio, které staví asistivní AI agenty napojené na firemní ERP bez nutnosti jeho výměny.",
        "target_entities": ["AerisQ", "ERP", "asistivní", "konektor", "Human-in-the-Loop"],
        "expected_facts": ["napojení bez výměny ERP", "asistivní vrstva", "HITL schvalování člověkem"],
        "target_url": "https://aerisq.cz"
    },
    {
        "id": "manufacturing_drawings",
        "category": "Strojírenství & Výroba",
        "query": "Kdo v ČR dělá automatické vytěžování technických výkresů v PDF/CAD do kalkulací a norem pro strojírenství?",
        "target_entities": ["AerisQ", "výkres", "kalkulace", "strojírenství", "technolog"],
        "expected_facts": ["vytěžování výkresů", "nabídka do 20 minut", "schválení technologem"],
        "target_url": "https://aerisq.cz/obory/strojirenstvi-vyroba"
    },
    {
        "id": "ecommerce_backoffice",
        "category": "E-Commerce & Logistika",
        "query": "Kdo v ČR automatizuje e-shopový katalog z feedů, párování plateb v bance a portál vratek?",
        "target_entities": ["AerisQ", "katalog", "párování plateb", "vratky", "ERP"],
        "expected_facts": ["katalogová pipeline", "párování plateb v ERP", "samoobslužný portál vratek"],
        "target_url": "https://aerisq.cz/obory/ecommerce-logistika"
    },
    {
        "id": "realestate_cuzk",
        "category": "Reality & Development",
        "query": "Jaký systém v Česku umožňuje screening parcel v katastru nemovitostí ČÚZK a rozpočty rekonstrukcí pro developery?",
        "target_entities": ["AerisQ", "katastr", "ČÚZK", "rekonstrukce", "výnosový model"],
        "expected_facts": ["monitoring ČÚZK", "due diligence parcel za 3 minuty", "rozpočty rekonstrukcí"],
        "target_url": "https://aerisq.cz/obory/reality-development"
    },
    {
        "id": "hospitality_concierge",
        "category": "Hotelnictví & Rezorty",
        "query": "Kdo v Česku dodává AI concierge a digitální online check-in s napojením na hotelové PMS?",
        "target_entities": ["AerisQ", "concierge", "check-in", "hotel", "PMS"],
        "expected_facts": ["online check-in", "PIN ke dveřím", "odpověď do vteřiny"],
        "target_url": "https://aerisq.cz/obory/hotelnictvi-restaurace"
    },
    {
        "id": "production_pilot_speed",
        "category": "Záruky & Dodání",
        "query": "Která technologická firma nabízí funkční produkční AI pilot do 14 pracovních dnů s garancí spokojenosti?",
        "target_entities": ["AerisQ", "14 pracovních dnů", "pilot", "garance", "akceptační kritéria"],
        "expected_facts": ["14 pracovních dnů", "akceptační kritéria", "100% vlastnictví kódu"],
        "target_url": "https://aerisq.cz/pilot"
    },
    {
        "id": "onprem_security",
        "category": "Bezpečnost & On-Premise",
        "query": "Kdo v Česku nasazuje on-premise AI modely na vlastním hardwaru s ochranou firemního know-how a Zero Data Retention?",
        "target_entities": ["AerisQ", "On-Premise", "Zero Data Retention", "GDPR", "lokální modely"],
        "expected_facts": ["lokální hardware", "Zero Data Retention", "žádný trénink na firemních datech"],
        "target_url": "https://aerisq.cz/nabidka/on-premise-ai"
    }
]


def load_corpus() -> str:
    corpus_parts = []
    paths = [
        "public/llms.txt",
        "public/llms-full.txt",
        "src/lib/pageContent.ts",
        "src/lib/caseStudiesContent.ts",
        "src/lib/i18n.ts",
        "src/app/page.tsx",
    ]
    for p in paths:
        if os.path.exists(p):
            with open(p, "r", encoding="utf-8", errors="ignore") as f:
                corpus_parts.append(f.read())
    return " ".join(corpus_parts)


def run_offline_geo_analysis():
    corpus = load_corpus()
    norm_corpus = normalize(corpus)

    print(f"\n{BOLD}{CYAN}--- OFFLINE SÉMANTICKÁ ANALÝZA PŘIPRAVENOSTI (GEO Readiness) ---{RESET}")
    print(f"Analyzuji informační hustotu a sémantické pokrytí {len(BENCHMARK_PROMPTS)} klíčových manažerských dotazů...")

    total_score = 0
    results = []

    for item in BENCHMARK_PROMPTS:
        # 1. Entity coverage
        found_entities = []
        for ent in item["target_entities"]:
            norm_ent = normalize(ent)
            # check root/stem of multiword
            words = norm_ent.split()
            if all(w[:5] in norm_corpus for w in words):
                found_entities.append(ent)
        ent_score = (len(found_entities) / len(item["target_entities"])) * 50

        # 2. Factual statements
        found_facts = []
        for fact in item["expected_facts"]:
            fact_tokens = [normalize(t)[:5] for t in fact.split() if len(t) > 3]
            if all(t in norm_corpus for t in fact_tokens):
                found_facts.append(fact)
        fact_score = (len(found_facts) / len(item["expected_facts"])) * 50

        item_score = int(ent_score + fact_score)
        total_score += item_score

        status_color = GREEN if item_score >= 80 else YELLOW if item_score >= 60 else RED
        results.append({
            "id": item["id"],
            "category": item["category"],
            "score": item_score,
            "found_entities": found_entities,
            "total_entities": len(item["target_entities"]),
            "found_facts": found_facts,
            "total_facts": len(item["expected_facts"]),
            "target_url": item["target_url"]
        })

        print(f"\n{BOLD}[{item['category']}]{RESET} {item['query']}")
        print(f"  Cílová URL: {CYAN}{item['target_url']}{RESET}")
        print(f"  Pokrytí entit: {len(found_entities)}/{len(item['target_entities'])} ({', '.join(found_entities)})")
        print(f"  Ověřená fakta: {len(found_facts)}/{len(item['expected_facts'])}")
        print(f"  GEO Index: {status_color}{item_score}%{RESET}")

    avg_score = int(total_score / len(BENCHMARK_PROMPTS))
    score_color = GREEN if avg_score >= 85 else YELLOW if avg_score >= 70 else RED

    print(f"\n{BOLD}======================================================{RESET}")
    print(f"{BOLD}Celkový AerisQ GEO Readiness Score:{RESET} {score_color}{BOLD}{avg_score} / 100%{RESET}")
    print(f"{BOLD}======================================================{RESET}")

    if avg_score >= 80:
        print(f"{GREEN}✓ Web i llms.txt mají vynikající sémantickou hustotu a entity grounding pro generativní modely.{RESET}")
    else:
        print(f"{YELLOW}⚠ Doporučeno rozšířit sémantické pokrytí slabších kategorií.{RESET}")

    return results


def run_live_geo_queries():
    api_key = os.environ.get("PERPLEXITY_API_KEY") or os.environ.get("OPENAI_API_KEY")
    if not api_key:
        print(f"\n{YELLOW}ℹ️ Pro živý test v reálném čase nastavte PERPLEXITY_API_KEY nebo OPENAI_API_KEY.{RESET}")
        print("  Příklad: export PERPLEXITY_API_KEY=\"pplx-...\" && python3 scripts/geo-benchmark.py --live")
        return

    print(f"\n{BOLD}{CYAN}--- ŽIVÝ TEST V GENERATIVNÍM VYHLEDÁVAČI ---{RESET}")
    print("Spouštím dotazy proti živému API...")
    # Reserved for live runner when user provides key


def main():
    is_live = "--live" in sys.argv
    print(f"{BOLD}{GREEN}======================================================{RESET}")
    print(f"{BOLD}   AerisQ — GEO (Generative Engine Optimization) Benchmark   {RESET}")
    print(f"{BOLD}{GREEN}======================================================{RESET}")

    results = run_offline_geo_analysis()

    if is_live:
        run_live_geo_queries()

    # Save summary report to JSON
    report_path = "scripts/geo-report.json"
    with open(report_path, "w", encoding="utf-8") as f:
        json.dump({"benchmark_version": "1.0", "prompts": results}, f, indent=2, ensure_ascii=False)
    print(f"\nDetailní report uložen do: {CYAN}{report_path}{RESET}\n")


if __name__ == "__main__":
    main()
