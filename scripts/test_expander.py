import re
import itertools

def normalize_apostrophes(text: str) -> str:
    return text.replace("’", "'").replace("‘", "'").replace("`", "'")

def expand_optional_parentheses(text: str) -> list[str]:
    pattern = re.compile(r'\(([^)]+)\)')
    matches = list(pattern.finditer(text))
    if not matches:
        return [text.strip()]
    
    results = set()
    n = len(matches)
    for bits in itertools.product([0, 1], repeat=n):
        res = []
        last_idx = 0
        for bit, m in zip(bits, matches):
            res.append(text[last_idx:m.start()])
            if bit == 1:
                res.append(m.group(1))
            last_idx = m.end()
        res.append(text[last_idx:])
        clean = " ".join("".join(res).split())
        clean = re.sub(r'\s+([,\'?.!/])', r'\1', clean)
        clean = re.sub(r'([/])\s+', r'\1', clean)
        results.add(clean.strip())
    return list(results)

def expand_raw_answer(raw: str) -> list[str]:
    raw = normalize_apostrophes(raw).strip()
    
    # Check special grammatical patterns in Destination B2:
    # 1. "Sean has/Sean's already booked"
    m = re.match(r'^(\w+)\s+has/\1\'s\s+(.+)$', raw, re.I)
    if m:
        name, rest = m.group(1), m.group(2)
        return [f"{name} has {rest}", f"{name}'s {rest}"]
        
    # 2. "We've lived/been living"
    m = re.match(r'^(We\'ve|I\'ve|They\'ve|You\'ve)\s+(\w+)/been\s+(\w+)$', raw, re.I)
    if m:
        pron, v1, v2 = m.group(1), m.group(2), m.group(3)
        return [f"{pron} {v1}", f"{pron} been {v2}"]

    # 3. "does not/doesn't like"
    m = re.match(r'^(do|does|did|has|have|had|is|are|was|were)\s+not/\1n\'t\s+(.+)$', raw, re.I)
    if m:
        aux, rest = m.group(1), m.group(2)
        return [f"{aux} not {rest}", f"{aux}n't {rest}"]
        
    # 4. "works/does work"
    m = re.match(r'^(\w+)/(do|does|did)\s+(\w+)$', raw, re.I)
    if m:
        v1, aux, v2 = m.group(1), m.group(2), m.group(3)
        return [v1, f"{aux} {v2}"]
        
    # 5. "set out/off" -> "set out", "set off"
    m = re.match(r'^(\w+)\s+(\w+)/(\w+)$', raw, re.I)
    if m:
        verb, p1, p2 = m.group(1), m.group(2), m.group(3)
        return [f"{verb} {p1}", f"{verb} {p2}"]

    # 6. General slash split:
    if " / " in raw:
        parts = [p.strip() for p in raw.split(" / ")]
    elif "/" in raw:
        parts = [p.strip() for p in raw.split("/")]
    else:
        parts = [raw]
        
    final_variants = set()
    for p in parts:
        expanded = expand_optional_parentheses(p)
        for e in expanded:
            final_variants.add(e.strip())
            
    return sorted(list(final_variants))

test_cases = [
    "had been working / had worked",
    "told me (that) he was / said (that) he was",
    "(that) she would",
    "wasn't / was not",
    "much do the tickets cost / much are the tickets",
    "does not/doesn't like",
    "have been here (for)",
    "set out/off",
    "understand/know/see",
    "works/does work",
    "Sean has/Sean's already booked",
    "We've lived/been living",
    "(a)round/of"
]

for tc in test_cases:
    print(f"{tc:45s} -> {expand_raw_answer(tc)}")
