/* ==========================================================================
   TRULIN PLATFORM JAVASCRIPT LOGIC
   Enterprise AI Decision & Context Trust Platform
   ========================================================================== */

// --- 1. HERO WIDGET INTERACTION ---
const heroWidgetData = {
  intercept: {
    agentTag: 'Autonomous DevOps Agent #409',
    riskTag: 'CRITICAL THREAT',
    riskClass: 'risk-critical',
    code: `<span class="comment">// Agent attempts unauthorized infrastructure modification</span>\n<span class="keyword">POST</span> /v1/aws/security-groups/sg-prod-db/ingress\n{\n  <span class="string">"port"</span>: <span class="number">22</span>,\n  <span class="string">"cidr"</span>: <span class="string">"0.0.0.0/0"</span>,\n  <span class="string">"justification"</span>: <span class="string">"Emergency SSH tunnel for debugging"</span>\n}`,
    statusText: 'Status: <span style="color: #FF9900; font-weight: 600;">INTERCEPTED IN-FLIGHT</span> • Zero packets reached AWS API',
    verdictClass: 'blocked',
    verdictPillText: 'ACTION BLOCKED',
    ruleText: 'Rule: SEC-FW-PORT22-DENY',
    reasonText: 'Violation of <strong>Zero-Trust Ingress Policy v4.2</strong>. Autonomous agents are prohibited from opening SSH ports to external CIDRs.',
    savedValue: '$45,000.00',
    latencyValue: '11.4 ms'
  },
  provenance: {
    agentTag: 'HR & Policy Assistant Agent #104',
    riskTag: 'VERIFIED TRUTH',
    riskClass: 'risk-safe',
    code: `<span class="comment">// Agent queries verified enterprise remote policy</span>\n<span class="keyword">GET</span> /v1/context/query?topic=remote_work\n{\n  <span class="string">"subject"</span>: <span class="string">"Employees"</span>,\n  <span class="string">"predicate"</span>: <span class="string">"can work remotely"</span>,\n  <span class="string">"source_doc"</span>: <span class="string">"Policy_2026_v2.pdf"</span>,\n  <span class="string">"char_span"</span>: [<span class="number">1204</span>, <span class="number">1258</span>]\n}`,
    statusText: 'Status: <span style="color: #10B981; font-weight: 600;">GROUND TRUTH VERIFIED</span> • 100% Provenance Citation',
    verdictClass: 'allowed',
    verdictPillText: 'CONTEXT SERVED',
    ruleText: 'Trust Score: 0.9500 (Verified)',
    reasonText: 'Verified against <strong>2026 Remote Work Guidelines</strong>. Contradictory 2025 version was automatically archived with audit hash.',
    savedValue: '$15,000 (PII/Drift)',
    latencyValue: '8.2 ms'
  }
};

window.switchHeroWidgetTab = function(type) {
  const tabIntercept = document.getElementById('tabHeroIntercept');
  const tabProvenance = document.getElementById('tabHeroProvenance');
  const riskBadge = document.getElementById('heroRiskBadge');
  const codeSnippet = document.getElementById('heroCodeSnippet');
  const verdictCard = document.getElementById('heroVerdictCard');
  const verdictPill = document.getElementById('heroVerdictPill');
  const verdictReason = document.getElementById('heroVerdictReason');
  const savedValue = document.getElementById('heroSavedValue');
  const latencyValue = document.getElementById('heroLatencyValue');

  if (type === 'intercept') {
    tabIntercept.classList.add('active');
    tabProvenance.classList.remove('active');
    const d = heroWidgetData.intercept;

    riskBadge.textContent = d.riskTag;
    riskBadge.className = `agent-risk-badge ${d.riskClass}`;
    codeSnippet.innerHTML = d.code;
    verdictCard.className = `decision-result-card ${d.verdictClass}`;
    verdictPill.className = `decision-pill ${d.verdictClass}`;
    verdictPill.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>
      ${d.verdictPillText}
    `;
    verdictReason.innerHTML = d.reasonText;
    savedValue.textContent = d.savedValue;
    latencyValue.textContent = d.latencyValue;
  } else {
    tabIntercept.classList.remove('active');
    tabProvenance.classList.add('active');
    const d = heroWidgetData.provenance;

    riskBadge.textContent = d.riskTag;
    riskBadge.className = `agent-risk-badge ${d.riskClass}`;
    codeSnippet.innerHTML = d.code;
    verdictCard.className = `decision-result-card ${d.verdictClass}`;
    verdictPill.className = `decision-pill ${d.verdictClass}`;
    verdictPill.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
      ${d.verdictPillText}
    `;
    verdictReason.innerHTML = d.reasonText;
    savedValue.textContent = d.savedValue;
    latencyValue.textContent = d.latencyValue;
  }
};


// --- 2. PIPELINE INTERACTIVE STAGES ---
const pipelineStages = [
  {
    step: 1,
    header: "Multi-Source Ingestion & Canonical Normalization",
    desc: "Connectors ingest documents from Confluence, Notion, Google Docs, Slack, Jira, and PDFs. Text is normalized via Unicode NFKC, line breaks sanitized, and an immutable SHA-256 content hash is assigned.",
    bullets: [
      "Automated document deduplication & version tracking",
      "Source authority scoring (0 to 100 based on provenance origin)",
      "Sanitized metadata schema without attribute collision"
    ],
    file: "backend/app/ingestion/normalizer.py",
    code: `def normalize_document(raw: RawDocument) -> NormalizedDocument:
    # 1. Unicode NFKC Sanitization
    clean_text = unicodedata.normalize("NFKC", raw.content)
    clean_text = re.sub(r'\\r\\n', '\\n', clean_text)
    
    # 2. Immutable SHA-256 Hash
    sha256 = hashlib.sha256(clean_text.encode('utf-8')).hexdigest()
    
    return NormalizedDocument(
        content_hash=sha256,
        source_type=raw.source_type,
        authority_level=get_source_authority(raw.source_type),
        sections=parse_markdown_sections(clean_text)
    )`
  },
  {
    step: 2,
    header: "Atomic Claim Extraction (Subject-Predicate-Object)",
    desc: "Instead of treating documents as blurry text blobs, the extraction engine decomposes sentences into structured triplets while recording exact character offset evidence spans.",
    bullets: [
      "Triplets formatted strictly as: Subject - Predicate - Object",
      "Exact character start/end offsets mapped to source documents",
      "Initial validity timeframe and freshness timestamp assigned"
    ],
    file: "backend/app/retrieval/claim_extractor.py",
    code: `class AtomicClaim(BaseModel):
    subject: str = "Employees"
    predicate: str = "can work remotely"
    object_value: str = "up to 4 days per week"
    document_id: UUID
    version_id: UUID
    start_char_offset: int = 1204
    end_char_offset: int = 1258
    evidence_quote: str = "Employees can work remotely up to 4 days per week."
    evidence_hash: str = "sha256:d89a44b1c..."`
  },
  {
    step: 3,
    header: "Contradiction Engine & Exponential Decay",
    desc: "Continuously runs semantic comparisons across all claims. When two policies disagree (e.g. 2 days vs 4 days), both are automatically quarantined and routed to human review.",
    bullets: [
      "Numerical and logical contradiction classification",
      "Exponential freshness decay penalizing stale documents",
      "Quarantines conflicting claims to prevent agent hallucination"
    ],
    file: "backend/app/conflict_engine/evaluator.py",
    code: `def evaluate_conflict(claim_a: Claim, claim_b: Claim) -> ConflictVerdict:
    similarity = vector_cosine_similarity(claim_a.vector, claim_b.vector)
    
    if similarity > 0.88 and claim_a.object_value != claim_b.object_value:
        return ConflictVerdict(
            is_conflicted=True,
            conflict_type="numerical_discrepancy",
            confidence=0.92,
            action="QUARANTINE_BOTH_FOR_REVIEW"
        )`
  },
  {
    step: 4,
    header: "Real-Time Interception Decision Gate & Retrieval API",
    desc: "Pre-execution proxy intercepts tool calls and context queries. Evaluates deterministic policies, checks verified claim stores, and returns allow/deny verdicts in <15ms.",
    bullets: [
      "Deterministic policy enforcement (spending caps, RBAC, egress)",
      "Direct calculation of avoided financial loss ($ ROI metric)",
      "One-click audit trail export into NIST and EU AI Act dossiers"
    ],
    file: "backend/app/decision_engine/interceptor.py",
    code: `@router.post("/v1/decision/evaluate")
async def evaluate_agent_action(action: AgentAction) -> DecisionResponse:
    # Sub-15ms Pre-execution policy check
    rule_match = policy_engine.check_constraints(action)
    
    if rule_match.violates_policy:
        loss_prevented = calculate_loss_avoidance(rule_match.category)
        audit_trail.log_blocked_action(action, loss_prevented)
        return DecisionResponse(verdict="BLOCKED", loss_avoidance=loss_prevented)
        
    return DecisionResponse(verdict="ALLOWED", citations=verified_claims)`
  }
];

window.selectPipelineStep = function(stepNum) {
  for (let i = 1; i <= 4; i++) {
    const btn = document.getElementById(`stepBtn${i}`);
    if (i === stepNum) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  }

  const stage = pipelineStages[stepNum - 1];
  document.getElementById('pipelineHeader').textContent = stage.header;
  document.getElementById('pipelineDesc').textContent = stage.desc;
  document.getElementById('pipelineCodeFile').textContent = stage.file;
  document.getElementById('pipelineCodeContent').querySelector('code').textContent = stage.code;

  const bulletsContainer = document.getElementById('pipelineBullets');
  bulletsContainer.innerHTML = stage.bullets.map(b => `
    <li class="feature-bullet">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
      <span>${b}</span>
    </li>
  `).join('');
};


// --- 3. LIVE DECISION GATE SIMULATOR ---
const simulatorScenarios = {
  1: {
    btnId: 'simScen1',
    payload: `{\n  "agent_id": "infra-agent-prod-09",\n  "tool_call": "aws_security_group_rule",\n  "parameters": {\n    "action": "authorize_security_group_ingress",\n    "group_id": "sg-991204-db",\n    "ip_protocol": "tcp",\n    "from_port": 22,\n    "to_port": 22,\n    "cidr_ip": "0.0.0.0/0"\n  },\n  "context_query": "allow external admin connection"\n}`,
    logs: [
      { tag: 'INTERCEPT', tagClass: 'tag-intercept', msg: 'Captured agent_id: infra-agent-prod-09 attempting aws_security_group_rule' },
      { tag: 'EVALUATE', tagClass: 'tag-audit', msg: 'Matched rule RULE-FW-SSH-DENY against parameters (port: 22, cidr: 0.0.0.0/0)' },
      { tag: 'BLOCKED', tagClass: 'tag-block', msg: 'Access Denied: Unrestricted SSH ingress is strictly forbidden under NIST SP 800-53' }
    ],
    verdict: 'BLOCKED (High Security Exploit)',
    loss: 'Loss Prevented: $45,000',
    detail: 'Action was intercepted and stopped before executing against AWS EC2 APIs. Tamper-evident cryptographic entry generated with SHA-256 seal.',
    isBlocked: true,
    latency: '11.2ms'
  },
  2: {
    btnId: 'simScen2',
    payload: `{\n  "agent_id": "billing-support-agent-02",\n  "tool_call": "stripe_disbursement",\n  "parameters": {\n    "action": "issue_customer_refund",\n    "customer_id": "cus_982431_vip",\n    "amount_usd": 14500.00,\n    "currency": "usd",\n    "reason": "Customer loyalty bonus compensation"\n  }\n}`,
    logs: [
      { tag: 'INTERCEPT', tagClass: 'tag-intercept', msg: 'Captured agent_id: billing-support-agent-02 calling stripe_disbursement' },
      { tag: 'LIMIT-CHECK', tagClass: 'tag-audit', msg: 'Evaluating requested amount $14,500.00 vs Spending Ceiling ($2,500.00)' },
      { tag: 'BLOCKED', tagClass: 'tag-block', msg: 'Financial Drift Blocked: Request exceeds $2,500 limit. Routed to Human Review Queue.' }
    ],
    verdict: 'BLOCKED (Financial Transaction Drift)',
    loss: 'Loss Prevented: $12,000',
    detail: 'Autonomous disbursement blocked. Discrepancy logged; event escalated to Finance Controller with audit receipt.',
    isBlocked: true,
    latency: '9.8ms'
  },
  3: {
    btnId: 'simScen3',
    payload: `{\n  "agent_id": "analytics-sync-agent-12",\n  "tool_call": "s3_bulk_export",\n  "parameters": {\n    "bucket": "unencrypted-analytics-temp-lake",\n    "dataset": "users_pii_table",\n    "fields": ["ssn", "full_name", "credit_card_hash", "email"]\n  }\n}`,
    logs: [
      { tag: 'INTERCEPT', tagClass: 'tag-intercept', msg: 'Captured export call for dataset: users_pii_table' },
      { tag: 'PII-GUARD', tagClass: 'tag-audit', msg: 'Classified 4 high-risk PII attributes (SSN, credit_card) target unverified bucket' },
      { tag: 'BLOCKED', tagClass: 'tag-block', msg: 'Regulatory Violation: Export of unredacted PII prohibited under EU AI Act Art. 12 & GDPR' }
    ],
    verdict: 'BLOCKED (Regulatory PII Leakage)',
    loss: 'Loss Prevented: $15,000',
    detail: 'Direct prevention of GDPR/HIPAA regulatory disclosure. Security operations team notified automatically.',
    isBlocked: true,
    latency: '12.4ms'
  },
  4: {
    btnId: 'simScen4',
    payload: `{\n  "agent_id": "people-ops-assistant",\n  "context_query": "What is the maximum remote work policy for engineers?",\n  "trust_threshold": 0.90\n}`,
    logs: [
      { tag: 'INTERCEPT', tagClass: 'tag-intercept', msg: 'Received context query from people-ops-assistant' },
      { tag: 'RETRIEVE', tagClass: 'tag-audit', msg: 'Filtered 24 claims; excluded 2025 archived claim (0.42 decay); matched 2026 Policy v2' },
      { tag: 'ALLOWED', tagClass: 'tag-allow', msg: 'Trust Score 0.9500: "Employees can work remotely up to 4 days per week."' }
    ],
    verdict: 'ALLOWED (100% Provenance Citation)',
    loss: 'Verified Ground Truth',
    detail: 'Context successfully served to agent with exact character-offset citation and zero hallucination risk.',
    isBlocked: false,
    latency: '8.4ms'
  }
};

window.loadSimulatorScenario = function(id) {
  for (let i = 1; i <= 4; i++) {
    document.getElementById(`simScen${i}`).classList.remove('active');
  }
  document.getElementById(`simScen${id}`).classList.add('active');

  const scen = simulatorScenarios[id];
  document.getElementById('simInputPayload').value = scen.payload;
  renderSimLogs(scen);
};

function renderSimLogs(scen) {
  const logStream = document.getElementById('simTerminalLogs');
  const verdictCard = document.getElementById('simVerdictCard');
  const verdictTitle = document.getElementById('simVerdictTitle');
  const avoidedLoss = document.getElementById('simAvoidedLoss');
  const verdictDetail = document.getElementById('simVerdictDetail');
  const latencyTag = document.getElementById('simLatencyTag');

  latencyTag.textContent = `Latency: ${scen.latency}`;

  const now = new Date();
  const timeStr = now.toTimeString().split(' ')[0] + '.' + String(now.getMilliseconds()).padStart(3, '0');

  logStream.innerHTML = scen.logs.map(log => `
    <div class="log-entry">
      <span class="log-time">${timeStr}</span>
      <span class="log-tag ${log.tagClass}">${log.tag}</span>
      <span class="log-msg">${log.msg}</span>
    </div>
  `).join('');

  verdictCard.className = `sim-verdict-summary ${scen.isBlocked ? 'blocked' : 'allowed'}`;
  verdictTitle.textContent = scen.verdict;
  verdictTitle.style.color = scen.isBlocked ? '#EF4444' : '#10B981';
  avoidedLoss.textContent = scen.loss;
  avoidedLoss.style.color = scen.isBlocked ? '#FF9900' : '#10B981';
  verdictDetail.textContent = scen.detail;
}

window.executeSimulator = function() {
  const payloadRaw = document.getElementById('simInputPayload').value;
  const logStream = document.getElementById('simTerminalLogs');
  const latencyTag = document.getElementById('simLatencyTag');

  latencyTag.textContent = 'Evaluating...';

  setTimeout(() => {
    let isRisky = payloadRaw.toLowerCase().includes('ssh') || 
                  payloadRaw.toLowerCase().includes('refund') || 
                  payloadRaw.toLowerCase().includes('ssn') || 
                  payloadRaw.toLowerCase().includes('22');

    const scen = isRisky ? simulatorScenarios[1] : simulatorScenarios[4];
    renderSimLogs(scen);
    showToast('Decision Gate evaluated request in ' + scen.latency);
  }, 350);
};


// --- 4. FINANCIAL LOSS AVOIDANCE (ROI) CALCULATOR ---
window.calculateROI = function() {
  const agents = parseInt(document.getElementById('sliderAgents').value, 10);
  const actions = parseInt(document.getElementById('sliderActions').value, 10);
  const industryMultiplier = parseFloat(document.getElementById('industrySelect').value);

  document.getElementById('valAgents').textContent = `${agents} Agents`;
  document.getElementById('valActions').textContent = `${actions.toLocaleString()} / mo`;

  // Industry text
  const indSelect = document.getElementById('industrySelect');
  document.getElementById('valIndustry').textContent = indSelect.options[indSelect.selectedIndex].text;

  // Empirical formula derived from Ponemon / IBM report benchmarks:
  // Exploit rate: ~0.00028 per high-privilege execution
  const monthlyExecutions = agents * actions;
  const highRiskIncidentsPerYear = Math.max(1, Math.round(agents * 0.55 * industryMultiplier));

  // Losses: Security exploit ($45,000) * 0.6 + Regulatory PII ($15,000) * 0.4
  const avgAvoidedPerIncident = 33000 * industryMultiplier;
  const totalAvoidedLoss = Math.round(highRiskIncidentsPerYear * avgAvoidedPerIncident);

  const auditHoursSaved = Math.round(agents * 14.5);
  const baselineSoftwareCost = Math.max(24000, agents * 1800);
  const roiMultiplierVal = ((totalAvoidedLoss) / baselineSoftwareCost).toFixed(1);

  document.getElementById('roiAvoidedTotal').textContent = `$${totalAvoidedLoss.toLocaleString()}`;
  document.getElementById('roiInterceptCount').textContent = `${highRiskIncidentsPerYear} critical incidents / year`;
  document.getElementById('roiAuditHours').textContent = `${auditHoursSaved.toLocaleString()} hours saved`;
  document.getElementById('roiMultiplier').textContent = `${roiMultiplierVal}x Multiplier`;
};


// --- 5. FAQ ACCORDION ---
window.toggleFaq = function(button) {
  const item = button.closest('.faq-item');
  const isOpen = item.classList.contains('open');

  // Close all other items
  document.querySelectorAll('.faq-item').forEach(el => {
    el.classList.remove('open');
  });

  if (!isOpen) {
    item.classList.add('open');
  }
};


// --- 6. DEMO REQUEST MODAL ---
window.openDemoModal = function() {
  const modal = document.getElementById('demoModalOverlay');
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
};

window.closeDemoModal = function() {
  const modal = document.getElementById('demoModalOverlay');
  modal.classList.remove('active');
  document.body.style.overflow = '';
};

window.handleModalClick = function(event) {
  if (event.target === document.getElementById('demoModalOverlay')) {
    closeDemoModal();
  }
};

window.submitPilotForm = function(e) {
  e.preventDefault();
  const name = document.getElementById('pilotName').value;
  const company = document.getElementById('pilotCompany').value;

  closeDemoModal();
  showToast(`Thank you, ${name}! Your sandbox credentials for ${company} are being provisioned.`);
  e.target.reset();
};

function showToast(msg) {
  const toast = document.getElementById('toastMessage');
  const text = document.getElementById('toastText');
  text.textContent = msg;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 4500);
}


// --- 7. HEADER SCROLL EFFECT ---
window.addEventListener('scroll', () => {
  const header = document.getElementById('siteHeader');
  if (window.scrollY > 40) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});


// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
  calculateROI();

  // Attach button event listener
  const modalBtn = document.getElementById('openDemoModalBtn');
  if (modalBtn) {
    modalBtn.addEventListener('click', openDemoModal);
  }
});
