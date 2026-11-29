import type { PhilosophySuite } from '../../types/philosophy.ts';

const buddhavacanaNikayasSuite: PhilosophySuite = {
  id: 'buddhavacana-nikayas',
  code: '02',
  title: 'Buddhavacana & Nikāya–Āgama Core',
  subtitle: 'Four Noble Truths, Anattā, Three Marks, Skandhas & Dependent Co-Arising',
  group: 'Pre-Buddhism & Buddhavacana',
  guideWords: 'DUKKHA — ANATTĀ',
  summary:
    'The Nikāya–Āgama corpus preserves the earliest recoverable philosophical architecture of Buddhism: an empirically grounded, anti-essentialist soteriology forged through oral transmission across the four main Pāli Nikāyas and their Sanskrit/Chinese Āgama parallels. Rather than offering a rival metaphysical ontology of an eternal cosmic self (ātman) or materialist annihilation (uccheda), Gotama Buddha reframes existence around diagnostic pragmatism and conditional process. The Four Noble Truths operate as a fourfold therapeutic regimen diagnosing dukkha, its origination in craving (taṇhā), its cessation (nirodha), and the path; the Five Aggregates (pañcakkhandha) and Twelve/Six Sense Spheres (āyatana/dhātu) exhaustively map lived experience without leaving room for an inner proprietor; the Three Marks (tilakkhaṇa) link impermanence and unsatisfactoriness to non-self while asymmetrically reserving "non-self" for all dhammas including the unconditioned; Dependent Co-Arising (paṭiccasamuppāda) replaces first-cause creationism and fatalism with mutual conditionality (idappaccayatā); and the Unanswered Questions (avyākata) mark the limits of conceptual predication so liberation is enacted rather than speculated.',
  primarySources: [
    'Dīgha Nikāya (DN) 1: Brahmajāla Sutta (The All-Embracing Net of Views)',
    'Dīgha Nikāya (DN) 15: Mahānidāna Sutta (Great Discourse on Causation)',
    'Dīgha Nikāya (DN) 16: Mahāparinibbāna Sutta (Four Mahāpadesas & Final Counsels)',
    'Majjhima Nikāya (MN) 18: Madhupiṇḍika Sutta (The Honeyball: Papañca & Perceptual Genesis)',
    'Majjhima Nikāya (MN) 63: Cūḷamāluṅkya Sutta (The Poisoned Arrow & Avyākata)',
    'Majjhima Nikāya (MN) 72: Aggivacchagotta Sutta (The Extinguished Fire)',
    'Saṃyutta Nikāya (SN) 12.2: Paṭiccasamuppāda-vibhaṅga Sutta (Analysis of Twelve Links)',
    'Saṃyutta Nikāya (SN) 12.15: Kaccānagotta Sutta (Middle Way Beyond Atthitā & Natthitā)',
    'Saṃyutta Nikāya (SN) 22.59: Anattalakkhaṇa Sutta (Discourse on the Characteristic of Non-Self)',
    'Saṃyutta Nikāya (SN) 35.23: Sabba Sutta (The All as Six Sense Bases and Objects)',
    'Saṃyutta Nikāya (SN) 56.11: Dhammacakkappavattana Sutta (Setting in Motion the Wheel of Dhamma)',
    'Aṅguttara Nikāya (AN) 3.136: Uppādā Sutta (The Three Marks & Dhammaniyāmatā)',
  ],
  etymologyLexicon: [
    {
      term: 'Buddhavacana',
      transliteration: 'बुद्धवचन (Pāli/Skt)',
      tradition: 'Early Nikāya–Āgama Canonics',
      meaning:
        'Literally "the word of the Buddha"; not restricted to ipsissima verba spoken solely by Gotama’s lips, but authenticated teachings concordant with Sutta and Vinaya (Mahāpadesa criterion, DN 16) and spoken by awakened disciples in harmony with Dhamma.',
      source: 'DN 16 (Mahāparinibbāna Sutta); AN 4.180',
      contrastTerm: 'Kavi-kata / Bāhiraka (poetic fabrication / external speculation)',
      teachingCue:
        'In early Buddhism, textual authority rests on doctrinal coherence with dependent cessation and ethical discipline, not on mystical authorship.',
    },
    {
      term: 'Dukkha',
      transliteration: 'दुक्ख / दुःख (Pāli/Skt)',
      tradition: 'First Noble Truth',
      meaning:
        'Often flattened to "suffering," yet semantically spanning acute pain (dukkha-dukkhatā), instability of pleasant states (vipariṇāma-dukkhatā), and structural vulnerability inherent in all conditioned formations (saṅkhāra-dukkhatā).',
      source: 'SN 56.11; SN 38.14; SN 45.165',
      contrastTerm: 'Sukha (pleasure/ease) — yet worldly sukha remains conditioned and thus subject to vipariṇāma-dukkhatā',
      teachingCue:
        'Think of a chariot wheel whose axle sits slightly off-center (duḥ + kha): even smooth roads produce persistent friction.',
    },
    {
      term: 'Taṇhā',
      transliteration: 'तण्हा / तृष्णा (Pāli/Skt)',
      tradition: 'Second Noble Truth',
      meaning:
        'Literally "thirst" — the compulsive affective craving for sense-pleasures (kāma), continued becoming (bhava), or non-existence/annihilation (vibhava) that drives clinging (upādāna) and re-becoming.',
      source: 'SN 56.11; SN 12.2',
      contrastTerm: 'Chanda / Dhammacchanda (wholesome aspiration toward liberation, SN 51.15)',
      teachingCue:
        'Never translate taṇhā as "all desire"; the path itself requires wholesome chanda to abandon unwholesome taṇhā.',
    },
    {
      term: 'Khandha',
      transliteration: 'खन्ध / स्कन्ध (Pāli/Skt)',
      tradition: 'Aggregate Analysis',
      meaning:
        'Literally "heap," "trunk," or "grouping" — the five exhaustive functional categories of psychophysical experience: rūpa (material form), vedanā (hedonic feeling-tone), saññā (perception/recognition), saṅkhārā (volitional formations), and viññāṇa (sensory-discriminative consciousness).',
      source: 'SN 22.48; SN 22.59',
      contrastTerm: 'Upādānakkhandha (aggregates insofar as they are appropriated by clinging and taints)',
      teachingCue:
        'Khandhas are processes sorted into five analytical heaps, not five little substances or organs inside a soul.',
    },
    {
      term: 'Anattā',
      transliteration: 'अनत्ता / अनात्मन् (Pāli/Skt)',
      tradition: 'Three Marks & Non-Self Doctrine',
      meaning:
        'Literally "not-self" or "lacking an independent, permanent, self-governing essence (attā)." Crucially framed in the Nikāyas as an analytical negation ("netaṃ mama, neso ham asmi, na meso attā") rather than a dogmatic annihilationist thesis.',
      source: 'SN 22.59; SN 44.10; AN 3.136',
      contrastTerm: 'Attā / Ātman (autonomous, immutable, sovereign subject)',
      teachingCue:
        'Anattā denies a fixed controller inside experience; it does not deny functional moral agency or conventional personhood.',
    },
    {
      term: 'Paṭiccasamuppāda',
      transliteration: 'पटिच्चसमुप्पाद / प्रतीत्यसमुत्पाद (Pāli/Skt)',
      tradition: 'Causation & Middle Way',
      meaning:
        '"Dependent co-arising" — phenomena arise solely in dependence upon specific, shifting conditions ("this being, that comes to be"), refuting eternalism, self-causation, external creation, and sheer randomness.',
      source: 'SN 12.1; SN 12.2; SN 12.20',
      contrastTerm: 'Adhiccasamuppanna (fortuitous arising without conditions) & Issaranimmāna (theistic creation)',
      teachingCue:
        'Paṭiccasamuppāda is neither linear billiard-ball determinism nor mystic cosmic oneness; it is conditional dependence.',
    },
    {
      term: 'Āyatana',
      transliteration: 'आयतन (Pāli/Skt)',
      tradition: 'Phenomenological Epistemology',
      meaning:
        'Literally "sphere," "base," or "meeting-place" — the six internal sense faculties (eye, ear, nose, tongue, body, mind-organ) and six corresponding external object fields, constituting the entirety of knowable experience ("The All").',
      source: 'SN 35.23 (Sabba Sutta); MN 115',
      contrastTerm: 'Bāhira-atthitā beyond cognition (metaphysical posits beyond the six sense doors)',
      teachingCue:
        'Where khandhas dissect a person diachronically into processes, āyatanas map experience relationally at the point of contact.',
    },
    {
      term: 'Avyākata',
      transliteration: 'अव्याकत / अव्याकृत (Pāli/Skt)',
      tradition: 'Limits of Predication',
      meaning:
        '"Undeclared" or "left unanswered" — the set of ten (later fourteen) speculative metaphysical questions about cosmic eternity, spatial finitude, soul-body identity, and post-mortem status of a Tathāgata that the Buddha refuses to endorse.',
      source: 'MN 63; MN 72; SN 44.1–10',
      contrastTerm: 'Ekaṃsa-vyākaraṇīya (questions warranting a categorical yes/no answer, e.g., the Four Noble Truths)',
      teachingCue:
        'The avyākata are not agnosticism from ignorance; they are category rejections exposing ill-formed premises.',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Canonical Foundations & Core Lists',
      competency:
        'Accurately identify the Four Noble Truths, the Five Aggregates, the Three Marks, the Twelve Links, the Twelve Sense Spheres, and the Ten Unanswered Questions with their primary Pāli terms and core suttas.',
      diagnosticCheck:
        'Can state the exact Pali definitions of dukkha, taṇhā, khandha, and avyākata without confusing Buddhist anattā with nihilism or Upaniṣadic ātman.',
    },
    {
      tier: 'Intermediate',
      focus: 'Inferential Architecture & Cross-Sutta Mechanics',
      competency:
        'Trace how anicca grounds dukkha and anattā in SN 22.59, distinguish pañcakkhandha from pañcupādānakkhandha, map the three turning / twelve modes of SN 56.11, and apply the Mahāpadesas of DN 16.',
      diagnosticCheck:
        'Can explain why the Sabba Sutta (SN 35.23) rejects transcendent metaphysics without denying liberating insight, and why taṇhā differs from wholesome chanda.',
    },
    {
      tier: 'Advanced',
      focus: 'Textual Nuance, Perceptual Proliferation & Ontological Middle Way',
      competency:
        'Analyze the asymmetry of AN 3.136 (saṅkhārā vs. dhammā), trace the perceptual shift into papañca in MN 18, compare DN 15’s mutual viññāṇa–nāmarūpa loop with SN 12.2’s twelvefold formula, and decode SN 12.15’s Middle Way.',
      diagnosticCheck:
        'Can reconstruct why the Buddha stayed silent to Vacchagotta in SN 44.10 and why nibbāna is anattā yet neither anicca nor dukkha.',
    },
    {
      tier: 'Expert',
      focus: 'Comparative Nikāya–Āgama Philology & Hermeneutical Defense',
      competency:
        'Synthesize Pāli Nikāya and Chinese Āgama parallels to evaluate doctrinal stratigraphy, refute eternalist/annihilationist misreadings across SN 22.85 and MN 38, and distinguish subtle "I am" conceit (asmīti māna) from identity view (sakkāyadiṭṭhi).',
      diagnosticCheck:
        'Can defend early Buddhist non-self against both the charge of moral unaccountability (MN 109) and the charge of covert absolutism (SN 44.1 / Ud 8.3).',
    },
  ],
  coreConcepts: [
    {
      id: 'buddhavacana-mahapadesa',
      name: 'Four Great References (Mahāpadesa) & Buddhavacana Criteria',
      tier: 'Basic',
      subfield: 'buddhavacana-mahapadesa',
      definition:
        'The canonical hermeneutical protocol articulated in DN 16 (Mahāparinibbāna Sutta) and AN 4.180 for authenticating any teaching claimed to be the word of the Buddha (buddhavacana). Regardless of whether a claimant invokes the Buddha directly, a senior saṅgha, learned elders, or a single learned elder, the words must neither be blindly accepted nor summarily rejected; they must be carefully learned and cross-checked against the extant Sutta and Vinaya corpus ("sutte otāretabbāni, vinaye sandassetabbāni").',
      intuitiveAnalogy:
        'Like a peer-reviewed scientific protocol: even a Nobel laureate’s handwritten claim is never accepted on personal prestige alone, nor dismissed by rumor; it must replicate against the established experimental baseline and lab safety code.',
      mechanism:
        'The four Mahāpadesas shift authority from charismatic lineage or secret oral pedigree to intersubjective textual and practical verification. A claim passes only if it harmonizes with core doctrinal principles (Sutta, e.g., dependent co-arising, non-self, Four Noble Truths) and monastic/ethical discipline (Vinaya, e.g., restraint of greed, hatred, and delusion). In comparative Nikāya–Āgama scholarship, this explains why early Buddhism developed an astonishingly stable shared core across the Pāli Nikāyas and Chinese Āgamas despite geographic dispersion.',
      nuanceAndEdgeCases:
        'Note the crucial distinction between the four Mahāpadesas in DN 16 (doctrinal authentication of teachings) and the later Vinaya Mahāpadesas (criteria for permitting unmentioned monastic requisites based on what accords with the allowable). Moreover, AN 8.53 (Gotamī Sutta) complements textual concordance with a soteriological test: whatever leads to dispassion rather than passion, detachment rather than bondage, and frugality rather than accumulation may be recognized as Dhamma and Vinaya.',
      argueAndTeachPlaybook:
        'When challenged with "How can we know anything about the historical Buddha without original manuscripts?", demonstrate that the early saṅgha anticipated textual corruption by embedding self-auditing criteria directly inside the oral canon, which we can triangulate today via independent Pāli Nikāya and Chinese Āgama parallels.',
      linkedConceptIds: ['nikaya-agama-stratigraphy', 'sanditthika-ehipassika', 'atta-dipa-dhamma-dipa'],
      linkedSuiteIds: ['councils-and-canonization', 'early-sectarianism'],
      primarySource: 'DN 16 (Mahāparinibbāna Sutta); AN 4.180; AN 8.53 (Gotamī Sutta); Dīrgha Āgama (T 1) parallel',
      recallAnchor: 'Four Authorities Checked Against Two Anchors: Sutta (Doctrine) + Vinaya (Practice)',
    },
    {
      id: 'cattari-ariyasaccani',
      name: 'The Four Noble Truths (Cattāri Ariyasaccāni)',
      tier: 'Basic',
      subfield: 'four-noble-truths',
      definition:
        'The foundational diagnostic framework first proclaimed in the Dhammacakkappavattana Sutta (SN 56.11): (1) dukkha (unsatisfactoriness/suffering), (2) dukkha-samudaya (its origination in craving, taṇhā), (3) dukkha-nirodha (its cessation through the fading away and relinquishment of craving), and (4) dukkha-nirodhagāminī paṭipadā (the Noble Eightfold Path leading to cessation). Rather than four abstract metaphysical propositions, they are four realities discovered by the Noble Ones, each carrying a distinct practical imperative.',
      intuitiveAnalogy:
        'A classical medical diagnostic schema: identifying the symptom/condition (dukkha), isolating the pathogen (taṇhā), establishing the prognosis of complete cure (nirodha), and prescribing the curative regimen (magga).',
      mechanism:
        'Each truth stands in a precise logical and practical relation to the others: dukkha is to be thoroughly understood (pariññeyya); craving is to be abandoned (pahātabba); cessation is to be directly realized (sacchikātabba); and the Eightfold Path is to be cultivated (bhāvetabba). Notice the causal asymmetry: one does not "abandon" suffering directly (which breeds aversion), nor "understand away" the path; misassigning the task breaks the therapy.',
      nuanceAndEdgeCases:
        'The phrase "ariyasaccāni" means "truths of the Noble Ones" (those awakened), not merely "noble propositions" in a moralistic sense; in SN 56.27 they are called tathāni, avitathāni, anaññathāni ("actual, unerring, not otherwise"). Furthermore, comparative Āgama research (e.g., SĀ 379) confirms the centrality of the diagnostic and task-oriented structure even where minor wording variations exist across sectarian recensions.',
      argueAndTeachPlaybook:
        'To dispel the cliché that Buddhism is "pessimistic," emphasize that Truth 1 is only one-quarter of the framework, Truth 3 guarantees complete liberation from suffering in this very life, and Truth 4 provides a concrete empirical method to achieve it.',
      linkedConceptIds: ['dukkha-threefold', 'tiparivatta-dvadasakara', 'tanha-triad', 'nirodha-asankhata'],
      linkedSuiteIds: ['early-buddhist-praxis', 'buddhist-modernism-reform'],
      primarySource: 'SN 56.11 (Dhammacakkappavattana Sutta); MN 141 (Saccavibhaṅga Sutta); DN 22',
      recallAnchor: 'Four Truths, Four Tasks: Understand Dukkha, Abandon Craving, Realize Cessation, Cultivate Path',
    },
    {
      id: 'dukkha-threefold',
      name: 'The Threefold Typology of Dukkha (Tisso Dukkhatā)',
      tier: 'Intermediate',
      subfield: 'four-noble-truths',
      definition:
        'The canonical differentiation of dukkha into three progressive levels (SN 45.165; SN 38.14): (1) dukkha-dukkhatā (ordinary physical and mental pain), (2) vipariṇāma-dukkhatā (the suffering inherent in pleasant states because they inevitably change and decay), and (3) saṅkhāra-dukkhatā (the subtle, pervasive unsatisfactoriness of all conditioned formations simply by being dependent, constructed, and non-autonomous).',
      intuitiveAnalogy:
        'Level 1 is a toothache; Level 2 is the anxiety and heartbreak when a wonderful vacation or beloved relationship ends; Level 3 is the background seismic instability of building any house on a fault line, even on a calm afternoon.',
      mechanism:
        'This three-tier taxonomy explains why sensory pleasure (kāmasukha) and even exalted meditative states (jhānas) fail to deliver final security. While bodily pain belongs to dukkha-dukkhatā, mundane happiness belongs to vipariṇāma-dukkhatā because clinging to transient ease guarantees distress upon its reversal. Most subtly, neutral feeling (adukkhamasukhā vedanā) and refined meditative states still fall under saṅkhāra-dukkhatā because they remain constructed, conditioned, and subject to cessation.',
      nuanceAndEdgeCases:
        'A critical scholarly error is translating dukkha uniformly as "pain" or "misery," which renders statements like "all conditioned formations are dukkha" nonsensical when applied to pleasant or equanimous states. The Nikāyas explicitly distinguish physical pain (dukkhā vedanā) from existential vulnerability (dukkhatā); an arahant still experiences bodily pain if injured (SN 36.6) without suffering mental distress or saṅkhāra-dukkhatā grounded in craving.',
      argueAndTeachPlaybook:
        'When a student objects, "I feel joyful right now, so the First Noble Truth is false!", concede immediately that they are not experiencing dukkha-dukkhatā, then ask whether that joy can guarantee its own permanence—unlocking vipariṇāma-dukkhatā and saṅkhāra-dukkhatā.',
      linkedConceptIds: ['cattari-ariyasaccani', 'sallatha-two-arrows', 'tilakkhana-asymmetry'],
      linkedSuiteIds: ['early-buddhist-praxis', 'theravada-abhidhamma'],
      primarySource: 'SN 45.165 (Dukkhatā Sutta); SN 38.14 (Jambukhādaka Saṃyutta); DN 33',
      recallAnchor: 'Pain (Dukkha-dukkhatā), Decay of Pleasure (Vipariṇāma), Conditioned Fragility (Saṅkhāra)',
    },
    {
      id: 'pancakkhandha',
      name: 'Five Aggregates (Pañcakkhandha) vs. Clinging Aggregates',
      tier: 'Basic',
      subfield: 'five-aggregates',
      definition:
        'The Buddha’s functional deconstruction of the empirical person into five exhaustively classified processes: form/materiality (rūpa), feeling-tone (vedanā), perception/labeling (saññā), volitional formations (saṅkhārā), and consciousness (viññāṇa). In SN 22.48 (Khandha Sutta), the canon sharply distinguishes the five aggregates as such (pañcakkhandha) from the five aggregates subject to clinging (pañcupādānakkhandha)—the latter defined as aggregates that are "with taints and open to appropriation" (sāsavā upādāniyā).',
      intuitiveAnalogy:
        'Think of five weather systems—pressure, temperature, wind direction, humidity, and atmospheric sensors—constituting a storm. The khandhas are the raw atmospheric processes; the upādānakkhandhas are those same processes weaponized when a householder insists "I am the storm and it owes me sunshine."',
      mechanism:
        'The First Noble Truth identifies not the bare five aggregates, but specifically the *pañcupādānakkhandha* as dukkha ("saṅkhittena pañcupādānakkhandhā dukkhā"). Why? Because a living arahant continues to operate with rūpa, vedanā, saññā, saṅkhārā, and viññāṇa until parinibbāna, yet without taints (anāsava) or appropriative clinging (upādāna). Experience itself is not the problem; appropriation of experience as "mine" or "me" is.',
      nuanceAndEdgeCases:
        'Do not treat the five aggregates as five sequential stages of perception or five separate entities. Rather, they are concurrent analytical dimensions of any conscious episode: material support/sense organ (rūpa), bare hedonic valence pleasant/painful/neutral (vedanā), conceptual recognition of marks/signs (saññā), intentional/constructive impulses (saṅkhārā), and bare cognizance of objects (viññāṇa). Note also that MN 109 clarifies how rūpa consists of the four great elements and form derived from them, while the four mental aggregates are collectively called nāma in many contexts (though DN 15 defines nāma differently).',
      argueAndTeachPlaybook:
        'Always emphasize the SN 22.48 distinction between khandha and upādānakkhandha: without it, one cannot explain how an awakened Buddha still walks, feels pain, perceives names, and teaches for forty-five years while free of dukkha.',
      linkedConceptIds: ['anattalakkhana-argument', 'phenapindupama-similes', 'bhara-sutta-puggala', 'sakkayaditthi-twenty'],
      linkedSuiteIds: ['theravada-abhidhamma', 'sarvastivada-vaibhasika', 'analytic-buddhist-philosophy'],
      primarySource: 'SN 22.48 (Khandha Sutta); SN 22.59; MN 109 (Mahāpuṇṇama Sutta)',
      recallAnchor: 'Arahant Has Khandhas Without Upādāna; Only Appropriated Aggregates Are Dukkha',
    },
    {
      id: 'anattalakkhana-argument',
      name: 'The Non-Self Inference from Impermanence & Non-Mastery (SN 22.59)',
      tier: 'Intermediate',
      subfield: 'five-aggregates',
      definition:
        'The canonical deductive-experiential argument delivered to the five ascetics in the Anattalakkhaṇa Sutta (SN 22.59). It establishes non-self (anattā) through two interlocking steps: (1) the sovereignty test—if any aggregate were a true self, it would not lead to affliction and one could command it ("let my form be thus, let it not be thus"); and (2) the empirical transience test—whatever is impermanent (anicca) is unsatisfactory (dukkha), and what is impermanent, unsatisfactory, and subject to change cannot rightly be regarded as "this is mine, I am this, this is my self."',
      intuitiveAnalogy:
        'Imagine claiming you own a rented hotel room and command the weather outside its window: the moment the ceiling leaks and management evicts you on checkout day, your claim of sovereign ownership collapses.',
      mechanism:
        'Notice that the argument specifically targets the Vedic-Upaniṣadic conception of ātman as autonomous controller (vasavattana), blissful, and immutable. Instead of asserting a sweeping negative metaphysical dogma ("no self exists anywhere in reality"), the Buddha guides direct inspection of each aggregate across all eleven modes (past/present/future, internal/external, gross/subtle, inferior/superior, far/near), concluding with the triple de-appropriation formula: *netaṃ mama* (this is not mine — counteracting craving/taṇhā), *neso ham asmi* (I am not this — counteracting conceit/māna), *na meso attā* (this is not my self — counteracting speculative views/diṭṭhi).',
      nuanceAndEdgeCases:
        'Crucially, *netaṃ mama* targets craving, *neso ham asmi* targets the affective "I am" conceit, and *na meso attā* targets ontological self-views (as analyzed in post-canonical exegesis and grounded in MN 22 / SN 22.59). Furthermore, the argument does NOT claim "because you cannot control your body, a hidden transcendental self must exist outside the body"; rather, SN 35.23 and MN 22 close off any "outside-the-aggregates" hiding place for an immutable self.',
      argueAndTeachPlaybook:
        'In seminar debate, show that SN 22.59 is an immanent phenomenological refutation, not a dogmatic negative theology: it challenges the listener to produce a single experiential datum that passes the twin tests of absolute permanence and sovereign mastery.',
      linkedConceptIds: ['pancakkhandha', 'tilakkhana-asymmetry', 'asmi-mana-conceit', 'sakkayaditthi-twenty'],
      linkedSuiteIds: ['pre-buddhist-matrix', 'analytic-buddhist-philosophy'],
      primarySource: 'SN 22.59 (Anattalakkhaṇa Sutta); MN 22 (Alagaddūpama Sutta); MN 109',
      recallAnchor: 'No Sovereign Control + Impermanence → Netaṃ Mama (Craving), Neso Ham Asmi (Conceit), Na Meso Attā (View)',
    },
    {
      id: 'tilakkhana-asymmetry',
      name: 'The Saṅkhārā vs. Dhammā Asymmetry in the Three Marks',
      tier: 'Advanced',
      subfield: 'three-marks',
      definition:
        'The decisive scope distinction embedded in the canonical formulation of the Three Marks (Tilakkhaṇa) in AN 3.136 (Uppādā Sutta) and Dhammapada 277–279: "All conditioned formations are impermanent" (sabbe saṅkhārā aniccā), "All conditioned formations are unsatisfactory" (sabbe saṅkhārā dukkhā), yet "All phenomena are non-self" (sabbe dhammā anattā). By switching from *saṅkhārā* in the first two clauses to *dhammā* in the third, the canon deliberately includes the unconditioned (asaṅkhata, i.e., nibbāna) under non-self while excluding it from impermanence and suffering.',
      intuitiveAnalogy:
        'Every manufactured vehicle on the road rusts and breaks down (all saṅkhārā are anicca and dukkha), whereas the open sky has no engine to rust—yet neither vehicles nor the sky belong to a cosmic proprietor called "Self" (all dhammā are anattā).',
      mechanism:
        'In early Buddhist ontology, *saṅkhārā* (in the broad sense of conditioned things, *saṅkhata-dhammā*) arise from conditions, persist briefly with alteration, and cease; hence they are necessarily *anicca* and *dukkha*. By contrast, *dhamma* covers both the conditioned (*saṅkhata*) and the unconditioned (*asaṅkhata* / nibbāna). Had the third mark read "sabbe saṅkhārā anattā," a practitioner could infer that unconditioned nibbāna IS an eternal *ātman* (a Vedāntic/essentialist relapse). Writing "sabbe dhammā anattā" decisively bars treating nibbāna as a hidden Supreme Self.',
      nuanceAndEdgeCases:
        'In some popular summaries people carelessly chant "all dhammas are impermanent," which would contradict Ud 8.1–8.3 where nibbāna is explicitly unborn, unmade, and unconditioned (hence not subject to arising and passing away). At the same time, calling nibbāna *anattā* does NOT make nibbāna a nihilistic nothingness; it means even ultimate liberation is devoid of egoic essence or ownership.',
      argueAndTeachPlaybook:
        'This single lexical shift (*saṅkhārā* → *dhammā*) is one of the sharpest diagnostic tests in Buddhist philosophy: use it to refute both Hindu-syncretic claims that "Nirvāṇa = Ātman" and sloppy summaries claiming "everything in Buddhism, including Nirvāṇa, is impermanent."',
      linkedConceptIds: ['anattalakkhana-argument', 'nirodha-asankhata', 'sat-cit-ananda-contrast', 'anatta-not-annihilation'],
      linkedSuiteIds: ['pre-buddhist-matrix', 'tathagatagarbha-synthesis', 'nagarjuna-madhyamaka'],
      primarySource: 'AN 3.136 (Uppādā Sutta); Dhammapada 277–279; Ud 8.1–8.3',
      recallAnchor: 'Saṅkhārā = Anicca & Dukkha; Dhammā (Including Nibbāna) = Anattā',
    },
    {
      id: 'paticcasamuppada-nidanas',
      name: 'Twelve-Link Dependent Co-Arising (Paṭiccasamuppāda)',
      tier: 'Basic',
      subfield: 'dependent-co-arising',
      definition:
        'The twelvefold conditional sequence analyzing how suffering arises and ceases without a creator deity or permanent soul (SN 12.1–2): ignorance (avijjā) → volitional formations (saṅkhārā) → consciousness (viññāṇa) → name-and-form (nāmarūpa) → six sense bases (saḷāyatana) → contact (phassa) → feeling (vedanā) → craving (taṇhā) → clinging (upādāna) → becoming (bhava) → birth (jāti) → aging-and-death (jarāmaraṇa, sorrow, lamentation, pain, grief, despair).',
      intuitiveAnalogy:
        'Rather than a single falling domino line knocked over once at the start of time, think of an interlocking ecological feedback cycle—soil moisture, seeds, roots, sunlight, and rain sustaining an ongoing wildfire of reactivity that collapses whenever fuel (ignorance and craving) is starved.',
      mechanism:
        'In SN 12.2 (Vibhaṅga Sutta), each link is given an explicit canonical definition: avijjā is specifically ignorance of the Four Noble Truths; nāmarūpa combines feeling, perception, intention, contact, and attention (nāma) with the four great elements and derived form (rūpa); and the crucial pivot between passive kammic conditioning and active suffering occurs between *vedanā* and *taṇhā*. One cannot prevent pleasant or painful feeling from occurring once sense contact happens, yet mindfulness can intercept the transition from *vedanā* to *taṇhā*, halting *upādāna*, *bhava*, and future *jāti*.',
      nuanceAndEdgeCases:
        'Two major hermeneutical traps surround the 12 links: (1) reading them strictly as a single-moment psychological chain versus strictly as a mechanical three-lifetime Abhidhamma template. While later exegetes (e.g., Buddhaghosa) systematized the three-life model (past: 1–2; present: 3–10; future: 11–12), the Nikāyas themselves display multiple flexible sequences—such as DN 15’s 9-link mutual loop between viññāṇa and nāmarūpa—showing that the 12-link list is a paradigmatic diagnostic pattern rather than an inflexible clockwork mechanism.',
      argueAndTeachPlaybook:
        'Highlight the *vedanā → taṇhā* hinge when teaching: liberation does not require becoming a numb stone devoid of *phassa* or *vedanā*; it occurs at the precise juncture where feeling ceases to trigger craving.',
      linkedConceptIds: ['idappaccayata-formula', 'anuloma-patiloma-symmetry', 'mahanidana-mutual-loop', 'kaccanagotta-middle-way'],
      linkedSuiteIds: ['early-buddhist-praxis', 'theravada-abhidhamma', 'nagarjuna-madhyamaka'],
      primarySource: 'SN 12.1 (Paṭiccasamuppāda Sutta); SN 12.2 (Vibhaṅga Sutta); MN 38',
      recallAnchor: 'Avijjā → ... → Vedanā [INTERVENE HERE] → Taṇhā → Upādāna → Bhava → Jāti → Jarāmaraṇa',
    },
    {
      id: 'sabba-sutta-empiricism',
      name: 'Sabba Sutta (SN 35.23) & Sense-Sphere Empiricism',
      tier: 'Intermediate',
      subfield: 'ayatanas-dhatus',
      definition:
        'The radical epistemological boundary drawn in the Sabba Sutta (SN 35.23): when asked "What is the All (sabba)?", the Buddha replies exclusively with the six internal sense bases and six external sense objects—eye and visible forms, ear and sounds, nose and odors, tongue and flavors, body and tangibles, mind (mano) and mental phenomena (dhammā). Anyone claiming to reject this "All" and proclaim another "All" outside these twelve spheres makes a merely verbal assertion (*vācāvatthukam ev’ assa*) that exceeds their cognitive domain (*avisayasmiṃ*).',
      intuitiveAnalogy:
        'Imagine an astronomer claiming to observe a color "outside the entire electromagnetic and sensory spectrum" while refusing to specify any instrument or perceptual channel by which it could ever be registered: the claim reduces to empty grammar.',
      mechanism:
        'By including *mano* (mind-organ) and *dhammā* (thoughts, concepts, mental objects) as the sixth sense sphere, early Buddhism avoids crude physicalist empiricism (which limits knowledge to the five bodily senses) while simultaneously blocking speculative metaphysics (unverifiable absolutes like cosmic Ātman or transcendent First Causes). What cannot appear within the six sense spheres—or cannot be known through direct experiential cessation—cannot be meaningfully affirmed as an entity.',
      nuanceAndEdgeCases:
        'Does SN 35.23 imply nibbāna does not exist because it is not a conditioned sense object? Careful textual analysis resolves the apparent tension: in later Abhidhamma and canonical cross-references (e.g., Ud 8.1, MN 64, SN 35.117), *nibbāna* is known directly through the cessation of the six sense spheres (*saḷāyatananirodha*) or realized as a *dhamma* (unconditioned *dhammāyatana* in Abhidhamma, or the cessation-dimension in the Nikāyas), never as a speculative entity posited *beyond* cognitive verification.',
      argueAndTeachPlaybook:
        'Compare SN 35.23 to Kant’s critique of transcendent metaphysics or radical empiricism, while noting the Buddhist twist: the Buddha includes introspective mind (*mano*) and meditative realization within empirical *dhamma*-experience rather than restricting knowledge to sensory physics.',
      linkedConceptIds: ['eighteen-dhatus-taxonomy', 'adittapariyaya-fire', 'bahiya-bare-cognition', 'loka-phenomenological-world'],
      linkedSuiteIds: ['pramana-epistemology', 'neuroscience-secular-ai-now'],
      primarySource: 'SN 35.23 (Sabba Sutta); Saṃyukta Āgama (T 99) parallel; SN 35.82',
      recallAnchor: 'The All = 6 Internal Bases + 6 Object Fields; Anything Else Is Merely Verbal (Vācāvatthuka)',
    },
    {
      id: 'avyakata-pragmatism',
      name: 'The Unanswered Questions (Avyākata) & Soteriological Pragmatism',
      tier: 'Intermediate',
      subfield: 'avyakata-middle-way',
      definition:
        'The canonical set of ten metaphysical propositions (expanded to fourteen in some Sanskrit/Mahāyāna lists via fourfold alternatives on finitude and eternity) left undeclared (*avyākata*) by the Buddha in MN 63, MN 72, and SN 44: (1–2) the world is eternal / not eternal; (3–4) the world is finite / infinite; (5–6) soul/life-principle (jīva) and body (sarīra) are identical / distinct; and (7–10) after death a Tathāgata exists / does not exist / both / neither. In MN 63 (Cūḷamāluṅkya Sutta), the Buddha explains through the Parable of the Poisoned Arrow that demanding answers to these speculative puzzles before practicing is fatal irrelevance.',
      intuitiveAnalogy:
        'A soldier struck by a poisoned arrow who refuses to let the surgeon pull it out until he learns the archer’s clan, height, bow wood, and feather species will die before getting his answers.',
      mechanism:
        'MN 63 provides the *pragmatic* rationale: these ten questions are not connected with the goal (*na atthasaṃhitaṃ*), not fundamental to the holy life (*na ādibrahmacariyakaṃ*), and do not lead to disenchantment, dispassion, cessation, peace, direct knowledge, awakening, and nibbāna. By contrast, what the Buddha *has* declared categorically (*ekaṃsena*) are the Four Noble Truths, because they directly extract the arrow of craving and ignorance.',
      nuanceAndEdgeCases:
        'A superficial reading stops at MN 63 and reduces the Buddha’s silence to mere pragmatism ("these facts might be true, just unhelpful"). MN 72 (Aggivacchagotta Sutta) and SN 44 prove that pragmatism is only half the story: at the deeper philosophical level, the questions themselves rest on false presuppositions (reifying "self," "world," or "Tathāgata" as persisting entities), so none of the four logical alternatives *applies* (*na upeti*).',
      argueAndTeachPlaybook:
        'Always pair MN 63 (the pragmatic Arrow simile) with MN 72 (the semantic/ontological Extinguished Fire simile): MN 63 explains *why* the Buddha refuses speculative distraction; MN 72 explains *why* every affirmative or negative answer would itself be conceptually false.',
      linkedConceptIds: ['middle-way-ontology', 'aggivacchagotta-fire-simile', 'khema-immeasurable-ocean', 'ananda-silence-hermeneutics'],
      linkedSuiteIds: ['early-buddhist-praxis', 'nagarjuna-madhyamaka', 'analytic-buddhist-philosophy'],
      primarySource: 'MN 63 (Cūḷamāluṅkya Sutta); MN 72 (Aggivacchagotta Sutta); DN 9 (Poṭṭhapāda Sutta)',
      recallAnchor: 'MN 63 = Pragmatic Urgency (Arrow); MN 72 = Category Error (Extinguished Fire)',
    },
    {
      id: 'middle-way-ontology',
      name: 'The Ontological Middle Way Beyond Sassata & Uccheda',
      tier: 'Advanced',
      subfield: 'avyakata-middle-way',
      definition:
        'The Nikāya-Āgama philosophical position steering clear of the two classical Indian metaphysical extremes: eternalism (*sassatavāda* / *atthitā* — positing an immutable, independently existing soul or substance surviving identically) and annihilationism (*ucchedavāda* / *natthitā* — claiming a real entity exists briefly and is utterly destroyed at death or upon awakening). Dependent co-arising (*paṭiccasamuppāda*) establishes causal continuity without substance identity, dissolving both extremes.',
      intuitiveAnalogy:
        'A candle flame passed from an old candle to a new wick at midnight: the new flame is neither the exact same substance transferred intact (eternalism) nor totally unrelated to the prior flame (annihilationism), yet "neither same nor different" arises through continuous dependent combustion.',
      mechanism:
        'In SN 12.15 (Kaccānagotta Sutta), the Buddha explains that worldly thought oscillates between *atthitā* ("everything exists [intrinsically]") and *natthitā* ("nothing exists"). Seeing the arising of the world with right wisdom eliminates the notion of non-existence; seeing the cessation of the world eliminates the notion of intrinsic existence. Similarly, in SN 12.17 (Acelakassapa Sutta), claiming "the same one acts and experiences" leads to eternalism, while claiming "one acts and another experiences" leads to annihilationism; teaching Dhamma "in the middle" (*majjhena*) simply means teaching *paṭiccasamuppāda*.',
      nuanceAndEdgeCases:
        'Notice that the term "Middle Way" (*majjhimā paṭipadā*) operates in two distinct but complementary registers in the Nikāyas: (1) ethically/practically in SN 56.11 as the Noble Eightfold Path between sensual indulgence (*kāmasukhallikānuyoga*) and self-mortification (*attakilamathānuyoga*), and (2) philosophically/ontologically in SN 12.15 and SN 12.17 as dependent co-arising between eternalism and annihilationism. Later Nāgārjuna explicitly cites SN 12.15 (Kātyāyanāvavāda) in *Mūlamadhyamakakārikā* 15.7 as the canonical bedrock of Madhyamaka.',
      argueAndTeachPlaybook:
        'Whenever someone asks "If there is no soul, what gets reborn, or isn’t death just annihilation?", invoke SN 12.15 and SN 12.17: rebirth requires *causal continuity* driven by craving, not a *substantial passenger*; and nibbāna ceases craving’s fuel, not a pre-existing soul.',
      linkedConceptIds: ['kaccanagotta-middle-way', 'anatta-not-annihilation', 'avyakata-pragmatism', 'brahmajala-ditthigata'],
      linkedSuiteIds: ['pre-buddhist-matrix', 'nagarjuna-madhyamaka', 'sautrantika-critique'],
      primarySource: 'SN 12.15 (Kaccānagotta Sutta); SN 12.17 (Acelakassapa Sutta); SN 44.10; SĀ 301',
      recallAnchor: 'Practical Middle Way = Eightfold Path (SN 56.11); Ontological Middle Way = Dependent Co-Arising (SN 12.15)',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-sn2259-non-self-spine',
      title: 'From Impermanence to De-Appropriation: The SN 22.59 Inferential Spine',
      subfield: 'five-aggregates',
      arcSummary:
        'Traces how the Anattalakkhaṇa Sutta transforms an observational premise (impermanence) and an autonomy test (non-mastery) into liberating dispassion across all five aggregates.',
      synthesisTakeaway:
        'Non-self in the Nikāyas is not a cold metaphysical postulate; it is the experiential conclusion of testing impermanent, uncontrollable processes against the criteria of true ownership.',
      linkedConceptIds: ['pancakkhandha', 'anattalakkhana-argument', 'tilakkhana-asymmetry'],
      steps: [
        {
          stepNumber: 1,
          label: 'Non-Mastery Test',
          thinkerOrText: 'SN 22.59 (Anattalakkhaṇa Sutta)',
          claim: 'If any aggregate (rūpa through viññāṇa) were a true self (attā), it would not tend toward affliction (ābādhāya) and would obey absolute volitional command.',
          transitionWhy: 'Exposing lack of sovereign control undermines the intuitive feeling that "I" own and govern my body and mind.',
        },
        {
          stepNumber: 2,
          label: 'Anicca → Dukkha Link',
          thinkerOrText: 'SN 22.59; SN 22.15',
          claim: 'Empirical inspection confirms every aggregate is impermanent (anicca); whatever is impermanent and subject to change is inherently unsatisfactory (dukkha) as an ultimate refuge.',
          transitionWhy: 'Shifts focus from wishing things stayed pleasant to recognizing structural instability.',
        },
        {
          stepNumber: 3,
          label: 'Dukkha → Anattā Inference',
          thinkerOrText: 'SN 22.59; MN 22',
          claim: 'Whatever is impermanent, unsatisfactory, and subject to alteration is unfit to be regarded as "this is mine, I am this, this is my self."',
          transitionWhy: 'Eliminates the three clinging anchors: craving (mine), conceit (I am), and speculative view (my self).',
        },
        {
          stepNumber: 4,
          label: 'Disenchantment & Liberation',
          thinkerOrText: 'SN 22.59 (Closing Formula)',
          claim: 'Seeing thus across all eleven spatiotemporal modes, the noble disciple grows disenchanted (nibbindati), dispassionate (virajjati), and liberated (vimuccati).',
          transitionWhy: 'Completes the transition from philosophical analysis to soteriological release.',
        },
      ],
    },
    {
      id: 'chain-diagnostic-therapeutic-arc',
      title: 'The Four Noble Truths as Diagnostic-Curative Architecture',
      subfield: 'four-noble-truths',
      arcSummary:
        'Maps how the Four Noble Truths operate as an integrated medical-soteriological sequence rather than a pessimistic dogma.',
      synthesisTakeaway:
        'Each truth carries a distinct cognitive-behavioral task; confusing the tasks sabotages practice.',
      linkedConceptIds: ['cattari-ariyasaccani', 'dukkha-threefold', 'tiparivatta-dvadasakara'],
      steps: [
        {
          stepNumber: 1,
          label: 'Diagnosis (Dukkha)',
          thinkerOrText: 'SN 56.11; SN 22.48',
          claim: 'The five clinging aggregates (pañcupādānakkhandha) are diagnosed as dukkha across acute pain, change, and conditioned fragility.',
          transitionWhy: 'Calls for thorough comprehension (pariññeyya), not flight or repression.',
        },
        {
          stepNumber: 2,
          label: 'Etiology (Samudaya)',
          thinkerOrText: 'SN 56.11; SN 12.2',
          claim: 'Craving (taṇhā)—for sense-pleasures, becoming, and non-becoming—paired with delight and greed produces renewed suffering.',
          transitionWhy: 'Identifying a contingent cause (not fate or original sin) makes cure possible through abandonment (pahātabba).',
        },
        {
          stepNumber: 3,
          label: 'Prognosis (Nirodha)',
          thinkerOrText: 'SN 56.11; Ud 8.1',
          claim: 'The remainderless fading away and cessation of that very craving brings the cessation of dukkha.',
          transitionWhy: 'Establishes liberation as an experiential reality to be directly realized (sacchikātabba).',
        },
        {
          stepNumber: 4,
          label: 'Therapy (Magga)',
          thinkerOrText: 'SN 56.11; MN 141',
          claim: 'The Noble Eightfold Path integrates wisdom, ethics, and concentration as the middle way between indulgence and self-mortification.',
          transitionWhy: 'Transforms cessation from wishful thinking into systematic cultivation (bhāvetabba).',
        },
      ],
    },
    {
      id: 'chain-conditional-middle-way',
      title: 'Dependent Co-Arising as Refutation of Eternalism & Annihilationism',
      subfield: 'dependent-co-arising',
      arcSummary:
        'Shows how paṭiccasamuppāda navigates between rigid substance-identity and radical discontinuity across SN 12.15, SN 12.17, and MN 38.',
      synthesisTakeaway:
        'Causation without substance preserves moral responsibility while dissolving the illusion of an enduring self.',
      linkedConceptIds: ['paticcasamuppada-nidanas', 'middle-way-ontology', 'kaccanagotta-middle-way'],
      steps: [
        {
          stepNumber: 1,
          label: 'Rejection of Extreme Views',
          thinkerOrText: 'SN 12.15; SN 12.17',
          claim: 'The world clings to "intrinsic existence" (atthitā / eternalism) or "utter non-existence" (natthitā / annihilationism) and debates whether suffering is self-caused or other-caused.',
          transitionWhy: 'Exposes how both extremes presuppose a reified entity that either persists forever or pops out of/into nothing.',
        },
        {
          stepNumber: 2,
          label: 'Abstract Conditionality',
          thinkerOrText: 'SN 12.20; MN 79',
          claim: 'Reality exhibits idappaccayatā: "When this is, that comes to be; with the arising of this, that arises; when this is not, that does not come to be."',
          transitionWhy: 'Replaces substantial identity with invariant functional dependence.',
        },
        {
          stepNumber: 3,
          label: 'Fuel-Dependent Consciousness',
          thinkerOrText: 'MN 38 (Mahātaṇhāsaṅkhaya Sutta)',
          claim: 'Just as fire is named after its fuel (wood-fire, grass-fire), consciousness is designated by the sense-condition through which it arises, never as a static transmigrating entity.',
          transitionWhy: 'Refutes Sāti’s eternalist misreading while explaining continuous mental streaming.',
        },
        {
          stepNumber: 4,
          label: 'Unfathomable Cessation',
          thinkerOrText: 'MN 72; SN 44.1',
          claim: 'When fuel (clinging/ignorance) is exhausted, asking whether the Tathāgata "exists" or "is annihilated" commits a category mistake.',
          transitionWhy: 'Closes both extreme views simultaneously.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-sn2259-non-self',
      title: 'The Anattalakkhaṇa Dual-Track Argument Against Aggregate Selfhood',
      subfield: 'five-aggregates',
      proponent: 'Gotama Buddha',
      sourceWork: 'SN 22.59 (Anattalakkhaṇa Sutta)',
      premises: [
        'P1 (Normative Criterion of Self): If any aggregate X were genuinely "self" (attā), X would not be subject to affliction (ābādha) and the subject would hold sovereign command over X ("let X be thus, let X not be thus").',
        'P2 (Empirical Instability): Each of the five aggregates (rūpa, vedanā, saññā, saṅkhārā, viññāṇa) resists absolute volitional mastery and undergoes continuous change.',
        'P3 (Axiological Bridge): Whatever is impermanent (anicca) and subject to involuntary alteration is unsatisfactory (dukkha) as a ground for ultimate security.',
        'P4 (Exhaustiveness — SN 35.23 / MN 22): No sixth experiential factor exists outside the five aggregates or six sense spheres to serve as a hidden sovereign self.',
      ],
      bridgeRule:
        'Modus Tollens on Sovereign Essentialism + Exhaustive Empirical Partition: If X fails both immutability and autonomous mastery, X cannot satisfy the definition of attā; since all experience falls within the five aggregates, no attā is empirically findable.',
      conclusion:
        'None of the five aggregates can rightly be appropriated as "this is mine, I am this, this is my self"; seeing this directly produces disenchantment and liberation.',
      steelmanVersion:
        'Even if an opponent defines self not as the gross body but as pure witness-consciousness (viññāṇa), MN 38 and SN 22.59 demonstrate that consciousness itself arises dependently moment by moment upon sense contact and varies incessantly (SN 12.61), failing the criteria of permanence and self-sufficiency.',
      classicObjection:
        'The Moral-Agent Objection (MN 109): "If form, feeling, perception, formations, and consciousness are all non-self, then what self do deeds performed by non-self touch?" Without an enduring self, moral responsibility and karmic continuity collapse.',
      counterReply:
        'The Buddha in MN 109 immediately diagnoses that objection as rooted in craving-driven misreading (*mānasa*) and repeats the empirical inspection of impermanence: moral continuity operates through conditioned volition (*cetanā*) and causal inheritance (*paṭiccasamuppāda*), requiring functional process continuity rather than an unchanging metaphysical owner.',
      seminarDebateMove:
        'Ask the eternalist critic: "Give me one moment of awareness that neither arises from conditions nor changes at the next instant; if you cannot, you are defending a linguistic postulate rather than an experienced reality."',
      teachingAnalogy:
        'A river has persistent currents, eddies, and downstream consequences (flooding a village, turning a waterwheel) without containing an unchanging "river-ghost" sitting inside the water.',
    },
    {
      id: 'arg-sn3523-sabba-empiricism',
      title: 'The Sabba Sutta Epistemic Closure Argument',
      subfield: 'ayatanas-dhatus',
      proponent: 'Gotama Buddha',
      sourceWork: 'SN 35.23 (Sabba Sutta)',
      premises: [
        'P1 (Exhaustive Inventory): All human cognition occurs strictly through the six internal sense bases (eye, ear, nose, tongue, body, mind-organ) encountering their six corresponding object fields (forms, sounds, odors, tastes, tangibles, mental phenomena).',
        'P2 (Criterion of Meaningful Claim): Any ontological assertion purporting to describe an item entirely detached from all six sense spheres falls outside the domain of experiential verification (*avisayasmiṃ*).',
      ],
      bridgeRule:
        'Epistemic Verification Principle (Broadened to Include Introspective Mano): Claims that transcend all six sense faculties lack cognitive content and reduce to mere vocalization (*vācāvatthuka*).',
      conclusion:
        'Positing a transcendent Cosmic Self, First Cause, or hidden substrate utterly divorced from the twelve āyatanas cannot constitute knowledge and only breeds perplexity (*vighāta*).',
      steelmanVersion:
        'Unlike crude positivism that dismisses introspective or meditative phenomena, SN 35.23 explicitly incorporates *mano* and *dhammā* as the sixth sense sphere, thereby honoring mental, ethical, and meditative experience while excluding unverifiable metaphysical entities.',
      classicObjection:
        'The Nibbāna Self-Refutation Objection: If "the All" is exhaustively the twelve āyatanas, wouldn’t unconditioned nibbāna either be excluded from existence or collapsed into ordinary conditioned sense experience?',
      counterReply:
        'The Nikāyas treat nibbāna not as a speculative thirteenth sense-object or hidden metaphysical substance, but as the direct cessation of greed, hatred, and delusion (SN 38.1) and the unconditioned realization occurring when grasping across the six sense bases ceases (SN 35.117).',
      seminarDebateMove:
        'Challenge any mystic essentialist to explain *through which faculty* their purported trans-cognitive Absolute is supposedly known; if they say "mind," it falls inside the sixth āyatana; if they say "no faculty at all," SN 35.23 calls it *vācāvatthuka*.',
      teachingAnalogy:
        'Saying you discovered a "seventh primary sense-dimension" without any organ or registerable phenomenon is like claiming to measure a soundless, invisible, untouchable, un-thinkable object—nothing distinguishes it from grammar without referent.',
    },
    {
      id: 'arg-mn72-avyakata-category',
      title: 'The Extinguished-Fire Argument Against Post-Mortem Tathāgata Predication',
      subfield: 'avyakata-middle-way',
      proponent: 'Gotama Buddha (to Vacchagotta)',
      sourceWork: 'MN 72 (Aggivacchagotta Sutta); SN 44.1',
      premises: [
        'P1 (Conditioned Designation): Every conventional claim that a being "is reborn" or "is annihilated" presupposes fuel-dependent grasping across the five aggregates.',
        'P2 (Exhaustion of Fuel): In an awakened Tathāgata, the aggregates through which such predication operates are severed at the root like a palm-tree stump, unable to arise again.',
        'P3 (Category Failure): Asking "Where does a fire go (north, south, east, west) once its grass-and-wood fuel is exhausted?" embeds a false premise (treating extinguishment as spatial relocation or destruction of a hidden fire-thing).',
      ],
      bridgeRule:
        'Presupposition Failure Principle: When a question’s grammatical subject-predicate frame presupposes a false ontology (*upādāna*-based persistence), neither "yes," "no," "both," nor "neither" validly applies (*na upeti*).',
      conclusion:
        'All four tetralemma propositions regarding a liberated Tathāgata’s post-mortem status ("reborn," "not reborn," "both," "neither") must be rejected as conceptually inapplicable.',
      steelmanVersion:
        'In SN 44.8 and SN 22.85 (Yamaka Sutta), this isn’t merely about death: even *while alive*, the Tathāgata cannot be pinned down as an intrinsic essence inside or apart from the aggregates (*diṭṭheva dhamme saccato thetato anupalabbhiyamāno*), so death cannot annihilate what never existed as a fixed substance.',
      classicObjection:
        'The Crypto-Annihilationist / Crypto-Absolutist Objection: Vacchagotta complains that refusing to say the Tathāgata is reborn sounds like covert annihilationism, while saying "deep, immeasurable like the ocean" (MN 72 / SN 44.1) sounds like covert Upaniṣadic survival in a cosmic ocean.',
      counterReply:
        'Both readings misread the simile: the fire doesn’t travel to a "fire heaven," nor is an immortal fire-soul murdered; combustion simply ceases when fuel ends. Likewise, "immeasurable like the ocean" means every conceptual yardstick (measurable by form, feeling, etc.) has lost its object.',
      seminarDebateMove:
        'Always expose *presupposition traps* in binary questions ("Have you stopped beating your drum?" / "Where did the extinguished flame migrate?") before answering yes or no.',
      teachingAnalogy:
        'Ask where your fist goes when you open your fingers flat: it didn’t fly north or get murdered into a metaphysical void; "fist" was only a conditional arrangement of fingers.',
    },
  ],
  operationalAnalysis: {
    id: 'protocol-buddhavacana-audit',
    title: 'Four-Step Nikāya–Āgama Diagnostic Audit for Any Metaphysical or Ethical Claim',
    subfield: 'buddhavacana-mahapadesa',
    purpose:
      'A canonical procedure combining DN 16 (Mahāpadesa), MN 63/72 (Avyākata), SN 35.23 (Sabba), and SN 22.59 (Anattalakkhaṇa) to classify whether a philosophical thesis is authentic Buddhavacana, empirical analysis, or speculative proliferation (papañca).',
    steps: [
      {
        phase: '1. Epistemic Scope Check (Sabba Audit — SN 35.23)',
        operation:
          'Test whether the claim refers to phenomena accessible within the six internal/external sense spheres (āyatana) or the direct cessation of grasping therein.',
        edgeCaseFailure:
          'Accepting speculative posits ("a hidden cosmic substrate entirely beyond sensory and mental experience") as empirical facts.',
      },
      {
        phase: '2. Canonical Concordance Check (Mahāpadesa Audit — DN 16)',
        operation:
          'Cross-check the claim against foundational Sutta principles (Four Noble Truths, Three Marks, Dependent Co-Arising) and Vinaya ethics (diminution of greed, hatred, delusion).',
        edgeCaseFailure:
          'Treating charismatic authority, late commentarial prestige, or isolated out-of-context quotes as overriding core Nikāya–Āgama teachings.',
      },
      {
        phase: '3. Presupposition & Extreme-View Filter (Avyākata & Middle Way — MN 72 / SN 12.15)',
        operation:
          'Inspect whether the proposition smuggles in an eternal substance (sassata / atthitā) or nihilistic rupture (uccheda / natthitā). If so, apply *na upeti* (does not apply).',
        edgeCaseFailure:
          'Answering "yes" or "no" to ill-formed questions like "Does an arahant exist after death?" or "Does a self exist?" (SN 44.10).',
      },
      {
        phase: '4. De-Appropriation & Soteriological Payoff (AN 8.53 / SN 22.59)',
        operation:
          'Verify whether holding the view fosters dispassion, non-clinging (*netaṃ mama*), and ethical responsibility rather than pride, dogmatism (*idaṃ eva saccaṃ*), or complacency.',
        edgeCaseFailure:
          'Using *anattā* as an intellectual excuse to evade moral accountability (MN 109) or turning "non-self" into a tribal badge of superiority (Sn 4.8).',
      },
    ],
    workedCase: {
      scenario:
        'A student cites a respected meditation teacher who claims: "Because consciousness (viññāṇa) travels intact from lifetime to lifetime and merges into an eternal blissful Cosmic Self upon enlightenment, there really is a true Ātman behind the aggregates."',
      diagnosis:
        'Fails Step 2 (directly contradicts MN 38’s refutation of Sāti’s transmigrating consciousness and AN 3.136’s *sabbe dhammā anattā*), fails Step 3 (collapses into *sassatavāda* eternalism rejected in DN 1 and SN 12.15), and fails Step 4 (re-establishes *attavāda-upādāna* rather than relinquishing *netaṃ mama*).',
    },
    applyInDebateOrTeaching:
      'Run claims sequentially through Scope → Concordance → Extreme-View Filter → Soteriological Fruit; most confusions fail explicitly at Step 2 or Step 3.',
  },
  wisdomOutline: [
    'The Four Noble Truths are not four gloomy dogmas; they are four clinical tasks—understand suffering, drop its fuel, realize the cure, walk the path.',
    'The Nikāyas do not say "all is suffering" in general; they diagnose the *upādānakkhandha*—appropriated experience—as dukkha.',
    'Remember the asymmetry of AN 3.136: conditioned *saṅkhārā* are impermanent and unsatisfactory, while all *dhammā*—including unconditioned *nibbāna*—are non-self.',
    'Do not translate *taṇhā* as "all desire": the path uses wholesome aspiration (*chanda*) to dismantle compulsive thirst (*taṇhā*).',
    'Dependent co-arising (*paṭiccasamuppāda*) is the Buddha’s razor cutting both cosmic eternalism and fatalistic annihilationism in a single stroke.',
    'The Sabba Sutta (SN 35.23) shuts the door on speculative metaphysics while keeping the sixth sense door (*mano*) open to meditative insight.',
    'In the Poisoned Arrow (MN 63), urgency halts metaphysical trivia; in the Extinguished Fire (MN 72), logic exposes that the question itself misfired.',
    'In the Khemaka Sutta (SN 22.89), even after philosophical identity-view drops, the subtle scent of "I am" (*asmīti māna*) lingers like detergent in washed linen until awakening.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Epistemic & Pragmatic Reduction of Metaphysics to Experience',
        subfield: 'ayatanas-dhatus',
        mechanics:
          'Whenever interlocutors ask about trans-experiential entities ("the All beyond senses," "the world’s eternity," "the soul after death"), the Buddha redirects inquiry back to immediate conditioned processes (khandhas, āyatanas, phassa, vedanā).',
        canonicalExamples: ['SN 35.23 (Sabba Sutta)', 'MN 63 (Cūḷamāluṅkya)', 'AN 4.45 (Rohitassa)'],
        recognitionCue: 'Look for phrases like "in this fathom-long body" (*byāmamatte kaḷevare*) or "merely verbal assertion" (*vācāvatthuka*).',
        teachingHook: 'Buddhism shifts philosophy from "What stands behind experience?" to "How is experience constructed and clung to?"',
        linkedConceptIds: ['sabba-sutta-empiricism', 'loka-phenomenological-world', 'avyakata-pragmatism'],
      },
      {
        name: 'Triadic De-Identification Formula (Netaṃ Mama)',
        subfield: 'five-aggregates',
        mechanics:
          'Across aggregates, elements, and sense spheres, analytical contemplation applies the exact triad *netaṃ mama* (not mine), *neso ham asmi* (not what I am), *na meso attā* (not my self) to dismantle craving, conceit, and ontological view respectively.',
        canonicalExamples: ['SN 22.59 (Anattalakkhaṇa)', 'MN 140 (Dhātuvibhaṅga)', 'MN 22 (Alagaddūpama)'],
        recognitionCue: 'Threefold negation pairing possessive ("mine"), identificatory ("I am"), and essentialist ("my self") predicates.',
        teachingHook: 'Notice how three grammatical pronouns map neatly onto three psychological fetters: taṇhā, māna, and diṭṭhi.',
        linkedConceptIds: ['anattalakkhana-argument', 'asmi-mana-conceit', 'sakkayaditthi-twenty'],
      },
      {
        name: 'The Conditional Middle Way Between Binary Extremes',
        subfield: 'avyakata-middle-way',
        mechanics:
          'Faced with false dichotomies—indulgence vs. asceticism, eternalism vs. annihilationism, self-causation vs. other-causation, "everything exists" vs. "nothing exists"—the Buddha rejects both poles and supplies *paṭiccasamuppāda* or the Eightfold Path.',
        canonicalExamples: ['SN 56.11 (Dhammacakkappavattana)', 'SN 12.15 (Kaccānagotta)', 'SN 12.17 (Acelakassapa)'],
        recognitionCue: 'Explicit structural marker: "ubho ante anupagamma majjhena... deseti" ("without veering to either extreme, teaching by the middle").',
        teachingHook: 'The Buddhist Middle Way is never a lukewarm 50/50 compromise; it steps completely off a broken axis.',
        linkedConceptIds: ['middle-way-ontology', 'kaccanagotta-middle-way', 'cattari-ariyasaccani'],
      },
      {
        name: 'Process Over Substance Metaphors (Fire, River, Foam, Reed)',
        subfield: 'dependent-co-arising',
        mechanics:
          'To block listeners from reifying consciousness or personhood into a noun-like soul, the Nikāyas deploy dynamic, fuel-dependent, or hollow-core metaphors that preserve causal coherence without an inner essence.',
        canonicalExamples: ['MN 38 (Fuel-named fires)', 'MN 72 (Extinguished fire)', 'SN 22.95 (Foam/bubble/mirage/plantain/illusion)', 'SN 12.67 (Two leaning reed-sheaves)'],
        recognitionCue: 'Similes emphasizing conditional sustainment, absence of solid core (*asāraka*), and cessation without spatial departure.',
        teachingHook: 'If a concept feels like a solid noun in English, ask which dynamic verb or fire-simile the Pāli Nikāyas use for it.',
        linkedConceptIds: ['phenapindupama-similes', 'mahanidana-mutual-loop', 'aggivacchagotta-fire-simile'],
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'pre-buddhist-matrix',
        targetSuiteTitle: 'Pre-Buddhist Śramaṇa & Vedic Matrix',
        bridgeConcept: 'Anattā & Paṭiccasamuppāda vs. Upaniṣadic Ātman & Śramaṇa Determinism',
        structuralParallel:
          'Early Buddhist discourses directly presuppose and engage both Bṛhadāraṇyaka–Chāndogya ātman theology (targeted in MN 22 and SN 22.59) and the six rival śramaṇa doctrines (Ajita’s annihilationism, Makkhali’s fatalism, Pakudha’s eternal elements).',
        keyContrast:
          'Whereas Upaniṣads seek immutable bliss by discovering an inner sovereign ātman, SN 22.59 uses those exact criteria (permanence, bliss, mastery) to demonstrate no aggregate qualifies as ātman; and whereas Ājīvikas deny causal effort, SN 12.2 ties liberation directly to conditional intervention.',
        teachingBridge:
          'Show students that without knowing the Vedic *ātman* and Makkhali’s *niyati* from Suite 01, half the polemical edge of SN 22.59 and DN 1 disappears.',
      },
      {
        targetSuiteId: 'nagarjuna-madhyamaka',
        targetSuiteTitle: 'Nāgārjuna & The Madhyamaka Dialectic',
        bridgeConcept: 'Kaccānagotta Sutta (SN 12.15) & Avyākata Tetralemma',
        structuralParallel:
          'Nāgārjuna’s *Mūlamadhyamakakārikā* directly cites *Kātyāyanāvavāda* (parallel to SN 12.15) in MMK 15.7 and adapts the *avyākata* fourfold negation (*catuṣkoṭi*) of MN 72 / SN 44 into a universal critique of *svabhāva* (intrinsic essence).',
        keyContrast:
          'The Nikāyas deploy conditional middle-way reasoning primarily against personal *attā* and speculative world-theories while treating *dhammas* functionally; Nāgārjuna later generalizes this anti-essentialism against Abhidharma *svabhāva* itself.',
        teachingBridge:
          'Madhyamaka is not an alien graft onto early Buddhism; its logical DNA sits squarely inside SN 12.15 and MN 72.',
      },
      {
        targetSuiteId: 'theravada-abhidhamma',
        targetSuiteTitle: 'Theravāda Abhidhamma & Vibhajjavāda',
        bridgeConcept: 'Khandha–Āyatana–Dhātu Taxonomies & Conditionality',
        structuralParallel:
          'The Abhidhamma Piṭaka (especially *Vibhaṅga*, *Dhātukathā*, and *Paṭṭhāna*) takes the Nikāya lists—5 aggregates, 12 sense bases, 18 elements, 12 links—and formalizes them into exhaustive moment-by-moment analytical matrices.',
        keyContrast:
          'Nikāya discourses remain pedagogical, contextual, and dialogical (varying the number of links in DN 15 vs. SN 12.2), whereas Abhidhamma seeks an exhaustive, context-neutral taxonomy of ultimate dhammas (*paramattha*) and 24 conditional relations.',
        teachingBridge:
          'Use Suite 02 as the living dialogical root before students encounter the crystalline scholastic blueprints of Suite 06.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-anatta-means-no-conventional-person',
      trapName: 'Anattā = Radical Eliminativism (No Conventional Person or Moral Agency)',
      subfield: 'five-aggregates',
      severity: 'Classic',
      confusedPair: 'Denial of an immutable metaphysical self (attā) vs. denial of conventional personhood (puggala / vohāra) and moral responsibility',
      whySmartLearnersFallForIt:
        'Reading "there is no self" in English easily triggers crude eliminativism: if there is no self, nobody acts, nobody suffers, and karma makes no sense.',
      exactDistinction:
        'The Nikāyas deny an unchanging, autonomous *attā* inside or behind the aggregates, while explicitly affirming conventional linguistic designation (*loka-sāmaññā*, DN 9), the conventional "burden-carrier" (*puggala*, SN 22.22), and causal-moral accountability (*cetanā* / *kamma*, MN 109).',
      primarySourceDisproof: 'SN 22.22 (Bhāra Sutta); DN 9 (Poṭṭhapāda Sutta); MN 109 (Mahāpuṇṇama Sutta); SN 44.10',
      quickDiagnosticTest:
        'Does the statement claim "no one performs kamma or attains nibbāna"? If yes, it violates SN 22.22 and MN 109.',
      argueToExposeIt:
        'Cite SN 44.10 directly: when Vacchagotta asked "Is there no self?", the Buddha explicitly refused to say "there is no self" so as not to push him into annihilationism.',
    },
    {
      id: 'dist-all-desire-is-tanha',
      trapName: 'Equating All Desire with Taṇhā ("Buddhism Eliminates All Motivation")',
      subfield: 'four-noble-truths',
      severity: 'Classic',
      confusedPair: 'Taṇhā (compulsive, ignorance-rooted craving) vs. Chanda (wholesome, goal-directed aspiration)',
      whySmartLearnersFallForIt:
        'English translations of the Second Noble Truth as "the cause of suffering is desire" lead readers to claim that desiring enlightenment is itself a self-defeating trap.',
      exactDistinction:
        'The Second Noble Truth targets *taṇhā* (thirst rooted in delusion and clinging), whereas the path explicitly cultivates *chanda* (wholesome intention/zeal, part of the Four Bases of Power *iddhipāda* and Right Effort) to abandon *taṇhā*.',
      primarySourceDisproof: 'SN 51.15 (Brāhmaṇa Sutta — Ānanda explains using *chanda* to abandon *chanda*, just like walking to the park ends the desire to reach the park); SN 56.11',
      quickDiagnosticTest:
        'Check whether the Pali term in the text is *taṇhā* / *rāga* (unwholesome thirst) or *kusalachanda* / *dhammacchanda* (wholesome resolve).',
      argueToExposeIt:
        'Use Ānanda’s Park Analogy in SN 51.15: once you walk to the park because of your desire to get there, that desire naturally subsides upon arrival without paradox.',
    },
    {
      id: 'dist-all-dhammas-impermanent',
      trapName: 'Conflating Saṅkhārā and Dhammā in the Three Marks',
      subfield: 'three-marks',
      severity: 'Lethal',
      confusedPair: 'Sabbe saṅkhārā aniccā/dukkhā vs. Sabbe dhammā anattā',
      whySmartLearnersFallForIt:
        'People routinely paraphrase the Three Marks as "everything in Buddhism is impermanent, suffering, and non-self," smoothing over the deliberate lexical shift in AN 3.136 and Dhp 277–279.',
      exactDistinction:
        'Only *saṅkhārā* (conditioned things) are *anicca* and *dukkha*; *sabbe dhammā* (both conditioned phenomena and unconditioned *nibbāna*) are *anattā*. Making *nibbāna* impermanent contradicts Ud 8.1–8.3; making *nibbāna* an *ātman* violates *sabbe dhammā anattā*.',
      primarySourceDisproof: 'AN 3.136 (Uppādā Sutta); Dhammapada 277–279; Ud 8.1–8.3',
      quickDiagnosticTest:
        'Ask: "Does the third mark say *sabbe saṅkhārā anattā* or *sabbe dhammā anattā*, and why?"',
      argueToExposeIt:
        'Point directly to Dhp 277–279: verses 277 and 278 say *saṅkhārā*, while verse 279 switches word deliberately to *dhammā*.',
    },
    {
      id: 'dist-paticcasamuppada-three-lives-only',
      trapName: 'Treating the 12 Links Solely as a Rigid Three-Lifetime Clockwork',
      subfield: 'dependent-co-arising',
      severity: 'Subtle',
      confusedPair: 'Commentarial three-lifetime pedagogical schema vs. canonical flexibility of Nikāya conditioning formulas',
      whySmartLearnersFallForIt:
        'Because Buddhaghosa’s *Visuddhimagga* and Sarvāstivāda Abhidharma famously divide the 12 links across past (1–2), present (3–10), and future (11–12), students assume the Nikāyas know only that rigid timeline.',
      exactDistinction:
        'While the Nikāyas clearly affirm rebirth and inter-life conditioning, they also present the links occurring within a single perceptual/kammic arc (e.g., MN 18, SN 12.66) and vary the link count (DN 15 has 9 links with *viññāṇa* ↔ *nāmarūpa* looping mutually).',
      primarySourceDisproof: 'DN 15 (Mahānidāna Sutta); SN 12.67 (Naḷakalāpī Sutta); MN 18 (Madhupiṇḍika Sutta)',
      quickDiagnosticTest:
        'Check whether *viññāṇa* and *nāmarūpa* are treated strictly as one-way past-to-present arrows or mutually leaning reeds (SN 12.67).',
      argueToExposeIt:
        'Ask how a strictly one-way three-lifetime ladder explains DN 15’s explicit statement that *viññāṇa* conditions *nāmarūpa* AND *nāmarūpa* conditions *viññāṇa*.',
    },
    {
      id: 'dist-avyakata-mere-agnosticism',
      trapName: 'Reducing the Avyākata to Simple Agnosticism ("The Buddha Didn’t Know")',
      subfield: 'avyakata-middle-way',
      severity: 'Subtle',
      confusedPair: 'Skeptical ignorance / empirical uncertainty vs. presupposition-failure rejection (*na upeti*)',
      whySmartLearnersFallForIt:
        'Modern secular readers admire humility and assume the Buddha stayed silent on the 10 questions because he humbly lacked cosmic data about astronomy or the afterlife.',
      exactDistinction:
        'In MN 72 and SN 44.1–8, the Buddha knows *exactly* why the four alternatives fail: all four options presuppose a reified entity ("world" as a finite/infinite substance, "Tathāgata" as an aggregate-bound or transcendent self). Refusing to answer is logical precision, not ignorance.',
      primarySourceDisproof: 'MN 72 (Aggivacchagotta Sutta); SN 44.1 (Khemā Sutta); SN 44.8 (Vacchagotta Sutta)',
      quickDiagnosticTest:
        'Does the sutta say "I have not figured out where the extinguished fire went" or "where did it go *does not apply* (na upeti)"?',
      argueToExposeIt:
        'In MN 72, when asked "Does he not know?", the Buddha explicitly replies that he *does* see how form, feeling, etc., arise and cease—that very insight frees him from views.',
    },
    {
      id: 'dist-khandha-equals-upadanakkhandha',
      trapName: 'Treating "Existence Itself" (Pañcakkhandha) as Identical to Dukkha',
      subfield: 'five-aggregates',
      severity: 'Subtle',
      confusedPair: 'The five bare aggregates (*pañcakkhandha*) vs. the five aggregates of clinging (*pañcupādānakkhandha*)',
      whySmartLearnersFallForIt:
        'Casual summaries say "the First Noble Truth says the five aggregates are suffering," erasing the critical qualifier *upādāna* (clinging) in SN 56.11 and SN 22.48.',
      exactDistinction:
        'SN 56.11 specifies *saṅkhittena pañcupādānakkhandhā dukkhā*, and SN 22.48 explicitly distinguishes bare *khandhas* (possessed even by an arahant without clinging) from *upādānakkhandhas* (aggregates contaminated by taints and appropriation).',
      primarySourceDisproof: 'SN 22.48 (Khandha Sutta); SN 56.11 (Dhammacakkappavattana Sutta)',
      quickDiagnosticTest:
        'If bare *khandhas* were intrinsically suffering, could a living Buddha or arahant be liberated before physical death?',
      argueToExposeIt:
        'Quote SN 22.48 side-by-side: the two sets share the same five functional categories, differing precisely by *sāsavā upādāniyā* ("subject to taints and clinging").',
    },
  ],
  questions: [
    {
      id: 'bn-q001',
      number: 1,
      tier: 'Basic',
      subfield: 'buddhavacana-mahapadesa',
      topic: 'Four Great References (Mahāpadesa)',
      sourceAnchor: 'DN 16 (Mahāparinibbāna Sutta)',
      stem: 'According to the Four Great References (Mahāpadesa) in the Mahāparinibbāna Sutta (DN 16), how must monks evaluate a statement attributed to the Buddha, a senior saṅgha, or learned elders?',
      options: [
        'Accept it immediately if the speaker belongs to an unbroken lineage from the Buddha’s personal attendants',
        'Neither praise nor reject it hastily; memorize its phrasing and check whether it accords with Sutta and Vinaya',
        'Submit it exclusively to a royal council for epigraphic inscription before permitting recitation',
        'Reject any teaching not uttered in the presence of at least five hundred arahants',
      ],
      correctIndex: 1,
      correctExplanation:
        'In DN 16, the Buddha instructs that claims from any of the four authorities (direct hearing from the Buddha, a saṅgha with elders, multiple learned elders, or a single learned elder) must neither be hailed nor dismissed without testing; they must be carefully learned and compared against Sutta and Vinaya (*sutte otāretabbāni, vinaye sandassetabbāni*).',
      teachingTakeaway:
        'Early Buddhist authenticity rests on doctrinal and ethical coherence (*Sutta* + *Vinaya*), not charismatic pedigree.',
      distractorAnalysis: {
        0: {
          trapName: 'Charismatic Lineage Fallacy',
          whyTempting: 'Many later traditions privilege direct personal lineage from famous disciples like Ānanda or Mahākassapa.',
          refutation: 'DN 16 explicitly names even "direct hearing from the Lord" or "elders" as subject to verification rather than automatic acceptance.',
        },
        2: {
          trapName: 'Anachronistic State-Canon Trap',
          whyTempting: 'Students often confuse the later Aśokan edicts or councils with the internal canonical rule of DN 16.',
          refutation: 'DN 16 assigns verification to the monastic community using extant Sutta and Vinaya, not royal decrees.',
        },
        3: {
          trapName: 'First-Council Conflation',
          whyTempting: 'Five hundred arahants gathered at the First Council (Rājagaha) in Cullavagga XI.',
          refutation: 'That quorum pertains to the Rājagaha rehearsal narrative, not the everyday Mahāpadesa hermeneutical test in DN 16.',
        },
      },
    },
    {
      id: 'bn-q002',
      number: 2,
      tier: 'Basic',
      subfield: 'four-noble-truths',
      topic: 'Diagnostic Tasks of the Four Noble Truths',
      sourceAnchor: 'SN 56.11 (Dhammacakkappavattana Sutta)',
      stem: 'In the Dhammacakkappavattana Sutta (SN 56.11), which specific practical task is assigned to the Second Noble Truth (dukkha-samudaya, craving)?',
      options: [
        'It is to be thoroughly understood (pariññeyya)',
        'It is to be abandoned (pahātabba)',
        'It is to be directly realized (sacchikātabba)',
        'It is to be systematically cultivated (bhāvetabba)',
      ],
      correctIndex: 1,
      correctExplanation:
        'SN 56.11 assigns one exact task to each truth in the second turning (*kicca-ñāṇa*): dukkha is to be thoroughly understood (*pariññeyya*), its origin craving (*samudaya*) is to be abandoned (*pahātabba*), cessation (*nirodha*) is to be realized (*sacchikātabba*), and the path (*magga*) is to be developed (*bhāvetabba*).',
      teachingTakeaway:
        'Never try to "abandon" dukkha or "understand away" craving without dropping it; each Noble Truth has its distinct therapeutic function.',
      distractorAnalysis: {
        0: {
          trapName: 'First-Truth Task Swap',
          whyTempting: '*Pariññeyya* (to be fully understood) is one of the four official *kicca-ñāṇa* terms.',
          refutation: 'Thorough understanding applies to Truth 1 (*dukkha*), not Truth 2 (*samudaya*).',
        },
        2: {
          trapName: 'Third-Truth Task Swap',
          whyTempting: '*Sacchikātabba* (to be directly experienced/realized) sounds fitting for insight into causation.',
          refutation: 'Direct realization is specifically the task for Truth 3, *dukkha-nirodha* (cessation/nibbāna).',
        },
        3: {
          trapName: 'Fourth-Truth Task Swap',
          whyTempting: '*Bhāvetabba* (to be cultivated) is a core Pali praxis verb.',
          refutation: 'Cultivation applies exclusively to Truth 4, the Noble Eightfold Path (*magga*).',
        },
      },
    },
    {
      id: 'bn-q003',
      number: 3,
      tier: 'Basic',
      subfield: 'five-aggregates',
      topic: 'Inventory of the Five Aggregates',
      sourceAnchor: 'SN 22.59 (Anattalakkhaṇa Sutta)',
      stem: 'Which list correctly enumerates the five aggregates (pañcakkhandha) in standard Nikāya order?',
      options: [
        'Rūpa, vedanā, saññā, saṅkhārā, viññāṇa',
        'Rūpa, phassa, taṇhā, saṅkhārā, nibbāna',
        'Paṭhavī, āpo, tejo, vāyo, viññāṇa',
        'Mano, dhammā, cetanā, bhava, jāti',
      ],
      correctIndex: 0,
      correctExplanation:
        'Across SN 22.59, SN 22.48, and MN 109, the five aggregates are consistently listed as material form (*rūpa*), feeling-tone (*vedanā*), perception (*saññā*), volitional formations (*saṅkhārā*), and consciousness (*viññāṇa*).',
      teachingTakeaway:
        'Master the exact order *rūpa–vedanā–saññā–saṅkhārā–viññāṇa*; nearly every non-self dialogue steps through them verbatim.',
      distractorAnalysis: {
        1: {
          trapName: 'Nidāna Hybrid Confusion',
          whyTempting: '*Phassa* and *taṇhā* are famous psychological terms from dependent co-arising.',
          refutation: 'Contact and craving belong to the 12 *nidānas*, and *nibbāna* is unconditioned rather than an aggregate.',
        },
        2: {
          trapName: 'Element-Analysis Substitution',
          whyTempting: 'Those are real canonical categories—five of the six elements (*dhātu*) in MN 140 (missing *ākāsa*).',
          refutation: 'The four great elements constitute *rūpa*, not the five psychophysical aggregates.',
        },
        3: {
          trapName: 'Cross-Category Scramble',
          whyTempting: 'Every listed word is authentic Pali terminology from Nikāya psychology.',
          refutation: '*Mano* and *dhammā* belong to the 12 *āyatanas*, *cetanā* is part of *saṅkhārā*, and *bhava/jāti* are *nidānas*.',
        },
      },
    },
    {
      id: 'bn-q004',
      number: 4,
      tier: 'Basic',
      subfield: 'three-marks',
      topic: 'Three Marks Canonical Scope',
      sourceAnchor: 'AN 3.136 (Uppādā Sutta); Dhp 277–279',
      stem: 'In the classical formulation of the Three Marks (Tilakkhaṇa) in AN 3.136 and Dhammapada 277–279, how are the terms saṅkhārā and dhammā distributed across the three statements?',
      options: [
        'All three statements apply strictly to sabbe dhammā',
        'All three statements apply strictly to sabbe saṅkhārā',
        'The first two (anicca, dukkha) apply to sabbe saṅkhārā, while the third (anattā) applies to sabbe dhammā',
        'Anicca applies to rūpa, dukkha to vedanā, and anattā to viññāṇa',
      ],
      correctIndex: 2,
      correctExplanation:
        'Both AN 3.136 and Dhammapada 277–279 state *sabbe saṅkhārā aniccā*, *sabbe saṅkhārā dukkhā*, and *sabbe dhammā anattā*. The shift to *dhammā* ensures that unconditioned *nibbāna*—which is a *dhamma* but not a conditioned *saṅkhāra*—is included under non-self (*anattā*) without being called impermanent or suffering.',
      teachingTakeaway:
        'Conditioned things (*saṅkhārā*) are impermanent and unsatisfactory; *all* realities (*dhammā*), conditioned or unconditioned, lack self.',
      distractorAnalysis: {
        0: {
          trapName: 'Over-Extension of Impermanence',
          whyTempting: 'Symmetrical phrasing ("all dhammas are anicca, dukkha, anattā") is easier to memorize.',
          refutation: 'Calling all *dhammā* impermanent and unsatisfactory would wrongly include unconditioned *nibbāna* (Ud 8.1–8.3).',
        },
        1: {
          trapName: 'Vedic-Escape Loophole',
          whyTempting: 'Restricting all three marks to conditioned formations sounds tidy.',
          refutation: 'If only *saṅkhārā* were *anattā*, an eternalist could claim the unconditioned is an eternal *ātman*.',
        },
        3: {
          trapName: 'Aggregate-Partition Misread',
          whyTempting: 'People know each aggregate is impermanent, dukkha, and non-self.',
          refutation: 'Each mark characterizes all conditioned aggregates together (not one mark per aggregate), and *dhammā* extends beyond aggregates.',
        },
      },
    },
    {
      id: 'bn-q005',
      number: 5,
      tier: 'Basic',
      subfield: 'dependent-co-arising',
      topic: 'Sequence of the Twelve Links',
      sourceAnchor: 'SN 12.1 (Paṭiccasamuppāda Sutta)',
      stem: 'In the standard twelve-link sequence of Paṭiccasamuppāda (SN 12.1–2), which three links immediately follow feeling (vedanā) in forward order (anuloma)?',
      options: [
        'Phassa → saññā → cetanā',
        'Taṇhā → upādāna → bhava',
        'Saṅkhārā → viññāṇa → nāmarūpa',
        'Upādāna → jāti → jarāmaraṇa',
      ],
      correctIndex: 1,
      correctExplanation:
        'Following *saḷāyatana → phassa → vedanā*, the forward twelve-link chain proceeds directly through *taṇhā* (craving) → *upādāna* (clinging) → *bhava* (becoming) → *jāti* (birth) → *jarāmaraṇa* (aging and death).',
      teachingTakeaway:
        'The causal chain pivots from sensory reception (*vedanā*) into affective attachment (*taṇhā → upādāna → bhava*).',
      distractorAnalysis: {
        0: {
          trapName: 'MN 18 / Nāma-Definition Intrusion',
          whyTempting: '*Phassa*, *saññā*, and *cetanā* appear in MN 18 and SN 12.2’s definition of *nāma*.',
          refutation: '*Phassa* precedes *vedanā* in the 12 links, and *saññā/cetanā* are not separate links after *vedanā*.',
        },
        2: {
          trapName: 'Early-Link Reversal',
          whyTempting: 'Those three form a genuine consecutive triad in the 12-link list.',
          refutation: 'They follow *avijjā* at links 2–4, well before *vedanā* (link 7).',
        },
        3: {
          trapName: 'Skipped-Link Compression',
          whyTempting: 'Clinging clearly leads toward rebirth and aging-death.',
          refutation: 'It skips *taṇhā* immediately after *vedanā* and *bhava* between *upādāna* and *jāti*.',
        },
      },
    },
    {
      id: 'bn-q006',
      number: 6,
      tier: 'Basic',
      subfield: 'ayatanas-dhatus',
      topic: 'Definition of "The All" (Sabba)',
      sourceAnchor: 'SN 35.23 (Sabba Sutta)',
      stem: 'In the Sabba Sutta (SN 35.23), what does the Buddha declare to be "the All" (sabba), beyond which any purported assertion is merely empty talk?',
      options: [
        'The six internal sense bases and their six corresponding external object fields',
        'The five material elements plus a sixth cosmic brahman-consciousness',
        'The thirty-one planes of cosmological existence taught in Buddhist cosmology',
        'The ten unanswered metaphysical propositions once rightly resolved by jhāna',
      ],
      correctIndex: 0,
      correctExplanation:
        'In SN 35.23, "the All" (*sabba*) is defined exhaustively as eye and forms, ear and sounds, nose and odors, tongue and tastes, body and tangibles, and mind (*mano*) and mental phenomena (*dhammā*). Claiming another "All" outside these twelve *āyatanas* is dismissed as *vācāvatthuka* (merely verbal).',
      teachingTakeaway:
        'Early Buddhist empiricism bounds meaningful discourse within the six sense spheres—including *mano* and *dhammā*.',
      distractorAnalysis: {
        1: {
          trapName: 'Upaniṣadic Brahman Contamination',
          whyTempting: 'Early Buddhism does have a six-element (*dhātu*) teaching in MN 140.',
          refutation: 'MN 140’s sixth element is ordinary conditioned *viññāṇa*, never cosmic *brahman*, and SN 35.23 specifically enumerates the 12 *āyatanas*.',
        },
        2: {
          trapName: 'Cosmological Literalism',
          whyTempting: 'Traditional cosmology catalogues 31 realms of rebirth.',
          refutation: 'SN 35.23 defines "the All" epistemologically via sense bases and objects, not via cosmological geography.',
        },
        3: {
          trapName: 'Avyākata Inversion',
          whyTempting: 'Deep meditation does silence discursive perplexity.',
          refutation: 'The *avyākata* questions are explicitly rejected as inapplicable rather than resolved into a new metaphysical "All."',
        },
      },
    },
    {
      id: 'bn-q007',
      number: 7,
      tier: 'Basic',
      subfield: 'avyakata-middle-way',
      topic: 'The Parable of the Poisoned Arrow',
      sourceAnchor: 'MN 63 (Cūḷamāluṅkya Sutta)',
      stem: 'In the Cūḷamāluṅkya Sutta (MN 63), what philosophical point does the Parable of the Poisoned Arrow primarily illustrate?',
      options: [
        'Speculative questions about the world’s eternity and post-mortem Tathāgata existence must be deferred until one completes four jhānas, when the answers become clear',
        'Demanding metaphysical answers unrelated to removing craving and suffering mimics a wounded man dying while investigating the archer’s clan and bow-wood',
        'Physical pain is illusory and vanishes immediately once one masters conceptual dialectics',
        'All philosophical inquiry—including analysis of causation and non-self—should be abandoned in favor of blind faith',
      ],
      correctIndex: 1,
      correctExplanation:
        'Māluṅkyaputta threatens to leave the order unless the Buddha resolves the ten speculative views. The Buddha compares him to a man pierced by a poisoned arrow refusing treatment until he discovers irrelevant forensic details about the shooter, explaining that the ten views do not conduce to dispassion, cessation, and nibbāna.',
      teachingTakeaway:
        'MN 63 prioritizes therapeutic urgency over metaphysical curiosity—while MN 72 adds the logical diagnosis that the questions also rest on false premises.',
      distractorAnalysis: {
        0: {
          trapName: 'Deferred-Revelation Misread',
          whyTempting: 'Some traditions suggest secret doctrines are revealed only to advanced adepts.',
          refutation: 'The Buddha explicitly states in DN 16 he has no "closed fist of a teacher," and MN 72 shows the questions are fundamentally ill-posed, not merely postponed.',
        },
        2: {
          trapName: 'Illusionist Over-Reading',
          whyTempting: 'Conflates early Nikāya pragmatism with later hyper-illusionist rhetoric.',
          refutation: 'The arrow causes real pain; the point is pulling it out via the Four Noble Truths rather than denying its painfulness.',
        },
        3: {
          trapName: 'Anti-Intellectual Misreading',
          whyTempting: 'Modern readers sometimes caricature the Arrow parable as opposing all Buddhist philosophy.',
          refutation: 'The Buddha immediately distinguishes the *avyākata* from what he *has* declared—the rigorous analytical framework of the Four Noble Truths.',
        },
      },
    },
    {
      id: 'bn-q008',
      number: 8,
      tier: 'Intermediate',
      subfield: 'buddhavacana-mahapadesa',
      topic: 'Qualities of Realized Dhamma',
      sourceAnchor: 'MN 38; SN 11.3; AN 6.47',
      stem: 'Which quality in the standard canonical formula for the Dhamma signifies that it invites personal empirical inspection ("come and see") rather than blind credulity?',
      options: [
        'Akāliko',
        'Ehipassiko',
        'Sandiṭṭhiko',
        'Opaneyyiko',
      ],
      correctIndex: 1,
      correctExplanation:
        'In the six-epithet formula (*svākkhāto, sandiṭṭhiko, akāliko, ehipassiko, opaneyyiko, paccattaṃ veditabbo viññūhi*), *ehipassiko* derives from *ehi* ("come!") + *passa* ("see!"), explicitly inviting experiential testing.',
      teachingTakeaway:
        'Each of the six Dhamma epithets encodes an epistemic norm: well-expounded, visible here-and-now, timeless/immediate, inviting inspection, leading inward/onward, and personally verified by the wise.',
      distractorAnalysis: {
        0: {
          trapName: 'Immediate-Fruit Conflation',
          whyTempting: '*Akāliko* (timeless / yielding immediate fruit without temporal delay) is part of the same six-word formula.',
          refutation: '*Akāliko* denotes immediacy of results across time, not the specific invitation "come and see."',
        },
        2: {
          trapName: 'Visible-Here-and-Now Overlap',
          whyTempting: '*Sandiṭṭhiko* ("visible in this very life") is closely related to empirical verification.',
          refutation: '*Sandiṭṭhiko* means directly visible here and now, whereas *ehipassiko* literally translates to "come-and-see-worthy."',
        },
        3: {
          trapName: 'Leading-Onward Substitution',
          whyTempting: '*Opaneyyiko* is the adjacent epithet in the exact chanting sequence.',
          refutation: '*Opaneyyiko* means "leading onward / worthy of being brought inward to one’s own mind," not "come and see."',
        },
      },
    },
    {
      id: 'bn-q009',
      number: 9,
      tier: 'Intermediate',
      subfield: 'four-noble-truths',
      topic: 'Taṇhā vs. Wholesome Chanda',
      sourceAnchor: 'SN 51.15 (Brāhmaṇa Sutta); SN 56.11',
      stem: 'A critic objects: "If craving (taṇhā) causes all suffering, then desiring liberation is itself self-contradictory and produces suffering." How does the Nikāya corpus resolve this objection?',
      options: [
        'By conceding that one must practice completely without intention or effort from day one',
        'By distinguishing unwholesome craving (taṇhā) from wholesome goal-directed aspiration (chanda), which subsides naturally once the goal is reached',
        'By declaring that craving for nibbāna creates temporary suffering in hell before liberation occurs',
        'By reassigning nibbāna-desire to an eternal ātmans outside the five aggregates',
      ],
      correctIndex: 1,
      correctExplanation:
        'In SN 51.15, Ānanda answers the Brahmin Uṇṇābha’s exact paradox by pointing to *chanda* (wholesome desire/aspiration, one of the four *iddhipādas*): just as desire to reach a park drives your footsteps and naturally subsides once you stand inside the park, wholesome *chanda* dismantles unwholesome *taṇhā* and falls away upon arahantship.',
      teachingTakeaway:
        'Using *chanda* to end *taṇhā* is like using a raft to cross a river (MN 22) or walking to reach a park (SN 51.15).',
      distractorAnalysis: {
        0: {
          trapName: 'Quietist Paralysis Trap',
          whyTempting: 'Sounds superficially "non-dual" or Zen-like to popular audiences.',
          refutation: 'Contradicts Right Effort (*sammā-vāyāma*) and the *iddhipādas* throughout the Nikāyas.',
        },
        2: {
          trapName: 'Karmic-Debt Fabrication',
          whyTempting: 'Plays on fear of karmic retribution.',
          refutation: 'Completely absent from the canon; wholesome aspiration for nibbāna produces bright kamma ending kamma (AN 4.235).',
        },
        3: {
          trapName: 'Ātman-Substratum Projection',
          whyTempting: 'A standard Vedāntic move to preserve a "pure desirer."',
          refutation: 'Incompatible with *anattā* and *sabbe dhammā anattā*.',
        },
      },
    },
    {
      id: 'bn-q010',
      number: 10,
      tier: 'Intermediate',
      subfield: 'four-noble-truths',
      topic: 'Threefold Dukkhatā',
      sourceAnchor: 'SN 45.165 (Dukkhatā Sutta); SN 38.14',
      stem: 'Why does the Nikāya typology of three dukkhatās classify even sublime sensory pleasure and equanimous meditative states (jhānas) as dukkha?',
      options: [
        'Because the Buddha taught that physical pain and pleasant feeling are ontologically identical illusions',
        'Because pleasant states suffer from instability/reversal (vipariṇāma-dukkhatā) and all conditioned formations possess dependent fragility (saṅkhāra-dukkhatā)',
        'Because experiencing pleasure automatically generates demeritorious rebirth in lower realms',
        'Because all joy is caused by malevolent devas tempting practitioners off the path',
      ],
      correctIndex: 1,
      correctExplanation:
        'SN 45.165 and SN 38.14 distinguish *dukkha-dukkhatā* (explicit pain), *vipariṇāma-dukkhatā* (pleasant feelings turning painful when they alter and fade), and *saṅkhāra-dukkhatā* (the subtle vulnerability of all conditioned constructions—even neutral equanimity and jhāna—by being dependent and impermanent).',
      teachingTakeaway:
        'Pleasure is real (*assāda*), not an illusion—yet its dependence and decay make it unreliable as ultimate refuge (*ādīnava*).',
      distractorAnalysis: {
        0: {
          trapName: 'Hedonic Monism Confusion',
          whyTempting: 'Pop summaries claim "Buddhism says everything is pain."',
          refutation: 'MN 13 and SN 36 explicitly affirm the genuine gratification (*assāda*) of pleasant feelings alongside their danger (*ādīnava*).',
        },
        2: {
          trapName: 'Ascetic Moralism Trap',
          whyTempting: 'Extreme śramaṇas (like Jains/self-mortifiers in MN 14) feared all pleasant states as karmic traps.',
          refutation: 'The Buddha explicitly praises blameless meditative *jhāna-sukha* (*nekkhammasukha*) in MN 139 as an aid to liberation.',
        },
        3: {
          trapName: 'Mythological Externalization',
          whyTempting: 'Māra occasionally tries to distract meditators in narrative suttas.',
          refutation: '*Saṅkhāra-dukkhatā* is a structural feature of conditioned phenomena, not demonic sabotage.',
        },
      },
    },
    {
      id: 'bn-q011',
      number: 11,
      tier: 'Intermediate',
      subfield: 'five-aggregates',
      topic: 'Khandha vs. Upādānakkhandha',
      sourceAnchor: 'SN 22.48 (Khandha Sutta)',
      stem: 'In SN 22.48 (Khandha Sutta), what distinguishes the five bare aggregates (pañcakkhandha) from the five aggregates of clinging (pañcupādānakkhandha)?',
      options: [
        'The bare aggregates exist only after death, whereas the clinging aggregates exist only before meditation',
        'The clinging aggregates are those aggregates accompanied by taints and liable to appropriation (sāsavā upādāniyā)',
        'The bare aggregates contain only rūpa and vedanā, while clinging adds saññā, saṅkhārā, and viññāṇa',
        'There is no difference; the two terms are purely redundant synonyms used for metrical rhythm',
      ],
      correctIndex: 1,
      correctExplanation:
        'SN 22.48 defines the *pañcakkhandha* as every instance of form, feeling, perception, formations, and consciousness, and then defines *pañcupādānakkhandha* as those same five insofar as they are *sāsavā upādāniyā* (subject to taints and fuel for clinging). Thus an arahant lives with *khandhas* free of *upādāna*.',
      teachingTakeaway:
        'Truth 1 targets *pañcupādānakkhandha*, explaining how a living Buddha walks, feels, and speaks without suffering.',
      distractorAnalysis: {
        0: {
          trapName: 'Temporal Inversion',
          whyTempting: 'Students mix up *sa-upādisesa* (with residue) and *anupādisesa* (without residue) nibbāna.',
          refutation: 'Bare aggregates operate right now in an awakened arahant’s life (*sa-upādisesa nibbāna*).',
        },
        2: {
          trapName: 'Subset Partition Error',
          whyTempting: 'Trying to force a split between bodily and cognitive items.',
          refutation: 'Both sets include all five aggregates (*rūpa* through *viññāṇa*).',
        },
        3: {
          trapName: 'Synonymy Erasure',
          whyTempting: 'Prose suttas frequently abbreviate discussions.',
          refutation: 'SN 22.48 exists specifically to articulate the analytical difference between the two sets.',
        },
      },
    },
    {
      id: 'bn-q012',
      number: 12,
      tier: 'Intermediate',
      subfield: 'five-aggregates',
      topic: 'Similes of the Pheṇapiṇḍūpama Sutta',
      sourceAnchor: 'SN 22.95 (Pheṇapiṇḍūpama Sutta)',
      stem: 'In the Pheṇapiṇḍūpama Sutta (SN 22.95), which simile illustrates the aggregate of volitional formations (saṅkhārā) as lacking any solid core?',
      options: [
        'A lump of foam carried down the Ganges (rūpa)',
        'A plantain (banana) trunk peeled layer by layer revealing no heartwood',
        'A shimmering mirage at midday in the desert (saññā)',
        'A water bubble popping in monsoon rain (vedanā)',
      ],
      correctIndex: 1,
      correctExplanation:
        'SN 22.95 pairs the five aggregates with five vivid images of insubstantiality (*asāraka*): form (*rūpa*) = lump of foam; feeling (*vedanā*) = water bubble; perception (*saññā*) = mirage; volitional formations (*saṅkhārā*) = plantain trunk lacking heartwood; consciousness (*viññāṇa*) = a magician’s illusion (*māyā*).',
      teachingTakeaway:
        'When you peel away layered volitional habits looking for a solid "doer," you find no core timber—just leaves wrapped around leaves.',
      distractorAnalysis: {
        0: {
          trapName: 'Form-Simile Swap',
          whyTempting: 'Foam appears first in the sutta.',
          refutation: 'The lump of foam (*pheṇapiṇḍa*) illustrates *rūpa* (material form), not *saṅkhārā*.',
        },
        2: {
          trapName: 'Perception-Simile Swap',
          whyTempting: 'A mirage naturally suggests false cognition.',
          refutation: 'The mirage (*marīcikā*) corresponds to *saññā* (perception), not *saṅkhārā*.',
        },
        3: {
          trapName: 'Feeling-Simile Swap',
          whyTempting: 'A water bubble’s fleeting flash captures ephemeral sensation.',
          refutation: 'The water bubble (*bubbuḷa*) stands for *vedanā* (feeling), not *saṅkhārā*.',
        },
      },
    },
    {
      id: 'bn-q013',
      number: 13,
      tier: 'Advanced',
      subfield: 'five-aggregates',
      topic: 'Burden and Burden-Bearer (Bhāra Sutta)',
      sourceAnchor: 'SN 22.22 (Bhāra Sutta)',
      stem: 'Why did the Pudgalavādins cite the Bhāra Sutta (SN 22.22), and how does standard Nikāya exegesis read its distinction between "the burden" and "the carrier of the burden"?',
      options: [
        'The sutta calls the five clinging aggregates the burden and defines the carrier (bhārahāra) as "the person" (puggala) in conventional worldly usage, not as an irreducible sixth substance',
        'The sutta explicitly declares the puggala to be an eternal, unconditioned soul distinct from all five aggregates',
        'The sutta identifies craving as the carrier and nibbāna as the burden left behind at death',
        'The sutta equates the burden-carrier with the eternal breath-soul (prāṇa) of the early Upaniṣads',
      ],
      correctIndex: 0,
      correctExplanation:
        'SN 22.22 lists four items: the burden (*bhāra* = 5 *upādānakkhandha*), the carrier (*bhārahāra* = the person, glossed immediately with conventional name and clan, e.g., "the venerable one of such a name and clan"), taking up the burden (*bhārādāna* = *taṇhā*), and laying it down (*bhāranikkhepana* = cessation of *taṇhā*). Pudgalavādins took *puggala* as neither identical with nor different from the aggregates, while Nikāya/Theravāda exegesis highlights the sutta’s own conventional gloss ("such a name and clan").',
      teachingTakeaway:
        'The *Bhāra Sutta* shows early Buddhism affirming conventional person-talk (*vohāra*) without turning "the person" into a metaphysical substance.',
      distractorAnalysis: {
        1: {
          trapName: 'Eternal-Soul Over-Reading',
          whyTempting: 'Separating "carrier" from "burden" sounds dualistic.',
          refutation: 'SN 22.22 immediately defines the carrier via conventional name and lineage, never as an eternal unconditioned soul.',
        },
        2: {
          trapName: 'Reversed-Label Confusion',
          whyTempting: 'Mixes up the four technical *bhāra* terms in the sutta.',
          refutation: 'Craving is *taking up* the burden (*bhārādāna*), and cessation of craving is *laying it down* (*bhāranikkhepana*).',
        },
        3: {
          trapName: 'Vedic Prāṇa Substitution',
          whyTempting: 'Upaniṣadic texts identify *prāṇa* as inner supporter of bodily faculties.',
          refutation: '*Prāṇa* plays no role in SN 22.22.',
        },
      },
    },
    {
      id: 'bn-q014',
      number: 14,
      tier: 'Intermediate',
      subfield: 'three-marks',
      topic: 'Perceptual Distortions (Vipallāsa)',
      sourceAnchor: 'AN 4.49 (Vipallāsa Sutta)',
      stem: 'In the Vipallāsa Sutta (AN 4.49), which set constitutes the four cognitive perversions across perception (saññā), thought (citta), and view (diṭṭhi)?',
      options: [
        'Taking the impermanent as permanent, suffering as happiness, non-self as self, and the unattractive as attractive',
        'Taking earth as water, fire as air, space as consciousness, and nibbāna as saṃsāra',
        'Believing the world is eternal, finite, created by Brahmā, and ultimately annihilated',
        'Confusing sensory contact with feeling, feeling with craving, craving with clinging, and clinging with birth',
      ],
      correctIndex: 0,
      correctExplanation:
        'AN 4.49 diagnoses four *vipallāsas* (distortions/inversions) operating at three escalating depths—perception (*saññā*), thought (*citta*), and fixed view (*diṭṭhi*): taking *anicca* as *nicca*, *dukkha* as *sukha*, *anattā* as *attā*, and *asubha* (unattractive/repulsive) as *subha* (attractive/pure).',
      teachingTakeaway:
        'Notice that the first three *vipallāsas* directly invert the Three Marks (*tilakkhaṇa*), adding *asubha/subha* for sensory infatuation.',
      distractorAnalysis: {
        1: {
          trapName: 'Element-Meditation Scramble',
          whyTempting: 'Those are real *dhātu* terms from MN 140.',
          refutation: 'AN 4.49 specifically addresses affective/existential misreadings (*nicca, sukha, attā, subha*), not elemental physics.',
        },
        2: {
          trapName: 'Avyākata Substitution',
          whyTempting: 'Speculative world-views are certainly cognitive errors.',
          refutation: 'Those belong to the 10 *avyākata* / DN 1 *Brahmajāla* list rather than the four *vipallāsas* of AN 4.49.',
        },
        3: {
          trapName: 'Nidāna Collapse Error',
          whyTempting: 'Conflating conditional links is a real theoretical error.',
          refutation: 'That describes analytical confusion over *paṭiccasamuppāda*, not the classical fourfold *vipallāsa*.',
        },
      },
    },
    {
      id: 'bn-q015',
      number: 15,
      tier: 'Advanced',
      subfield: 'three-marks',
      topic: 'Mental Flux Exceeding Bodily Stability',
      sourceAnchor: 'SN 12.61 (Assutavā Sutta)',
      stem: 'Why does the Assutavā Sutta (SN 12.61) remark that an uninstructed worldling would be better off taking the physical body as self rather than the mind (citta / mano / viññāṇa)?',
      options: [
        'Because the physical body is actually eternal, whereas only thoughts perish',
        'Because the body endures visibly for years, whereas the mind arises as one thing and ceases as another incessantly like a monkey swinging from branch to branch',
        'Because the Buddha accepted materialism (ucchedavāda) as closer to Dhamma than mentalism',
        'Because the physical body survives cremation while consciousness evaporates during sleep',
      ],
      correctIndex: 1,
      correctExplanation:
        'In SN 12.61, the Buddha observes that an uninstructed person might cling to the body for one, ten, or a hundred years before it dissolves, whereas what is called *citta*, *mano*, or *viññāṇa* arises and ceases every day and night in rapid succession like a monkey grasping one branch, letting go, and seizing another.',
      teachingTakeaway:
        'When seekers abandon identifying with the body, they almost instinctively retreat into identifying with "awareness" or "mind"—SN 12.61 blocks that retreat.',
      distractorAnalysis: {
        0: {
          trapName: 'Somatic Eternalism',
          whyTempting: 'Takes the rhetorical contrast literally.',
          refutation: 'The sutta explicitly states the body lasts a year, ten, or up to a hundred years and then breaks up—merely relatively longer than a thought-moment.',
        },
        2: {
          trapName: 'Cārvāka Alignment Myth',
          whyTempting: 'Sounds like privileging matter over mind.',
          refutation: 'Both body-as-self and mind-as-self are rejected; SN 12.61 teaches *paṭiccasamuppāda* to uproot *both*.',
        },
        3: {
          trapName: 'Physical Survival Fabrication',
          whyTempting: 'Reverses normal empirical intuition.',
          refutation: 'Totally uncanonical; the sutta appeals strictly to observable everyday duration.',
        },
      },
    },
    {
      id: 'bn-q016',
      number: 16,
      tier: 'Intermediate',
      subfield: 'dependent-co-arising',
      topic: 'Abstract Formula of Conditionality (Idappaccayatā)',
      sourceAnchor: 'SN 12.20 (Paccaya Sutta); MN 79',
      stem: 'Which canonical four-line formula expresses the abstract invariant principle of conditionality (idappaccayatā) underlying all specific causal sequences?',
      options: [
        '"Whatever arises from Brahmā returns to Brahmā; whatever is uncreated endures forever"',
        '"When this exists, that comes to be; with the arising of this, that arises. When this does not exist, that does not come to be; with the cessation of this, that ceases."',
        '"Every effect pre-exists latently within its material cause prior to manifestation"',
        '"All things arise instantaneously without cause and dissolve without trace"',
      ],
      correctIndex: 1,
      correctExplanation:
        'Across MN 79, SN 12.20, and SN 12.61, *idappaccayatā* ("specific conditionality") is formulated as: *imasmiṃ sati idaṃ hoti, imassuppādā idaṃ uppajjati; imasmiṃ asati idaṃ na hoti, imassa nirodhā idaṃ nirujjhati*.',
      teachingTakeaway:
        'This four-line invariant is the structural skeleton behind every 9-, 10-, or 12-link formulation of *paṭiccasamuppāda*.',
      distractorAnalysis: {
        0: {
          trapName: 'Theistic Emanationism',
          whyTempting: 'Resembles Upaniṣadic or brahmanical creation-absorption formulas.',
          refutation: 'Directly rejected in DN 1 and SN 12.17.',
        },
        2: {
          trapName: 'Sāṅkhya Satkāryavāda Intrusion',
          whyTempting: 'Sounds philosophical and systematic.',
          refutation: '*Satkāryavāda* is the classical Sāṅkhya doctrine of pre-existent effect, fundamentally opposed to Buddhist dependent arising of novel conditioned events.',
        },
        3: {
          trapName: 'Adhiccasamuppanna (Fortuitous Origination)',
          whyTempting: 'Sounds like radical impermanence.',
          refutation: '"Without cause" (*ahetu-appaccaya* / *adhiccasamuppanna*) is the exact extreme refuted in DN 1 and SN 12.17.',
        },
      },
    },
    {
      id: 'bn-q017',
      number: 17,
      tier: 'Advanced',
      subfield: 'dependent-co-arising',
      topic: 'Mutual Conditioning in DN 15 & SN 12.67',
      sourceAnchor: 'DN 15 (Mahānidāna Sutta); SN 12.67 (Naḷakalāpī Sutta)',
      stem: 'How does the Mahānidāna Sutta (DN 15) modify the standard twelve-link chain when tracing conditionality back from aging-and-death?',
      options: [
        'It stops at craving (taṇhā) and treats craving as an uncaused primary substance',
        'It omits avijjā, saṅkhārā, and saḷāyatana, establishing a reciprocal causal loop between consciousness (viññāṇa) and name-and-form (nāmarūpa)',
        'It replaces all twelve links with four material elements plus space',
        'It reverses the entire chain so that aging-and-death causes birth in a timeless circle',
      ],
      correctIndex: 1,
      correctExplanation:
        'DN 15 traces aging-and-death back through birth, becoming, clinging, craving, feeling, contact, and name-and-form to consciousness (*viññāṇa*), and then explicitly turns *viññāṇa* back onto *nāmarūpa*: consciousness depends on name-and-form just as name-and-form depends on consciousness (illustrated by Sāriputta in SN 12.67 with two sheaves of reeds leaning against each other).',
      teachingTakeaway:
        'DN 15 proves *paṭiccasamuppāda* is not a single-file linear chain anchored in a cosmic "first link" of ignorance, but a self-reinforcing feedback loop.',
      distractorAnalysis: {
        0: {
          trapName: 'Craving-as-First-Cause Error',
          whyTempting: 'The Four Noble Truths highlight *taṇhā* as *samudaya*.',
          refutation: 'DN 15 traces *taṇhā* further back through *vedanā* and *phassa* to *nāmarūpa ↔ viññāṇa*.',
        },
        2: {
          trapName: 'Material-Reduction Confabulation',
          whyTempting: 'Draws on MN 140’s elements.',
          refutation: 'DN 15 famously analyzes mental and linguistic contact (*adhivacana-samphassa* and *paṭigha-samphassa*), not element reduction.',
        },
        3: {
          trapName: 'Paradoxical Causation Caricature',
          whyTempting: 'Mutual dependence sounds circular.',
          refutation: 'The mutual loop is specifically between *viññāṇa* and *nāmarūpa*, not reversing birth and death.',
        },
      },
    },
    {
      id: 'bn-q018',
      number: 18,
      tier: 'Advanced',
      subfield: 'dependent-co-arising',
      topic: 'Perceptual Proliferation (Papañca) in MN 18',
      sourceAnchor: 'MN 18 (Madhupiṇḍika Sutta)',
      stem: 'In the Madhupiṇḍika Sutta (MN 18), at what exact cognitive shift does ordinary sense contact turn into conceptual proliferation (papañca-saññā-saṅkhā) that overwhelms the subject?',
      options: [
        'Immediately at eye-and-form contact, making sight itself intrinsically defiled',
        'After sense-contact, feeling, and perception, when deliberate thinking (vitakka) proliferates into papañca, turning the person into an object beset by categories of "I" and "mine"',
        'Only during deep dreamless sleep when sensory organs shut down completely',
        'Prior to birth when past-life kamma imprints the five sense organs',
      ],
      correctIndex: 1,
      correctExplanation:
        'Mahākaccāna’s famous exposition in MN 18 traces perceptual genesis: eye + form → eye-consciousness → meeting of the three is contact (*phassa*) → feeling (*vedanā*) → perception (*saññā*) → thinking (*vitakka*) → conceptual proliferation (*papañca*) → perceptions and notions tinged by proliferation (*papañca-saññā-saṅkhā*) assail the thinker across past, present, and future.',
      teachingTakeaway:
        'Notice the grammatical shift in MN 18: early steps are impersonal ("in dependence on eye and form..."), until *vitakka/papañca* reverses the agency so proliferated concepts dominate the subject.',
      distractorAnalysis: {
        0: {
          trapName: 'Sensory-Evil Fallacy',
          whyTempting: 'Some ascetic paths blame the eye itself for desire.',
          refutation: 'In SN 35.232 (*Koṭṭhita Sutta*), Sāriputta clarifies the fetter is neither the eye nor forms, but desire-and-lust (*chandarāga*) arising in dependence on both.',
        },
        2: {
          trapName: 'Sleep-Cognition Fabrication',
          whyTempting: 'Dreams are conceptually wild.',
          refutation: 'MN 18 explicitly models waking six-sense contact (*cakkhuñca paṭicca rūpe ca...*).',
        },
        3: {
          trapName: 'Pre-Natal Fatalism',
          whyTempting: 'Echoes *pubbekatahetu* (past-deed determinism).',
          refutation: 'MN 18 is a real-time phenomenology of waking sensory-cognitive escalation.',
        },
      },
    },
    {
      id: 'bn-q019',
      number: 19,
      tier: 'Intermediate',
      subfield: 'ayatanas-dhatus',
      topic: 'Two Arrows (Sallatha Sutta)',
      sourceAnchor: 'SN 36.6 (Sallatha Sutta)',
      stem: 'In the Sallatha Sutta (SN 36.6), what distinction separates an untaught worldling from a noble disciple when struck by painful bodily feeling?',
      options: [
        'The noble disciple uses jhānic willpower to feel zero bodily pain when wounded',
        'Both feel the first arrow (bodily pain), but the worldling shoots a second arrow by resisting it with grief, aversion, and underlying passion for pleasure',
        'The noble disciple welcomes physical pain as karmic purification that burns away past evil',
        'The worldling feels mental pain first, which then magically induces bodily illness',
      ],
      correctIndex: 1,
      correctExplanation:
        'SN 36.6 teaches that the instructed noble disciple experiences physical painful feeling (*kāyikā dukkhā vedanā* — the first arrow) without sorrow, lamentation, or mental grief (*cetasikā dukkhā vedanā* — the second arrow), because resistance (*paṭigha*) does not trigger underlying aversion (*paṭighānusaya*) or compensatory chasing after sensory pleasure.',
      teachingTakeaway:
        'Awakening does not anesthetize nerves; it unhooks physical *vedanā* from mental *domanassa* and reactive craving.',
      distractorAnalysis: {
        0: {
          trapName: 'Superhuman-Anesthesia Myth',
          whyTempting: 'Popular hagiography imagines saints never feel bodily pain.',
          refutation: 'The sutta explicitly confirms the noble disciple *does* feel the painful bodily feeling (*so taṃ vedanaṃ vediyati ekaṃ — kāyikaṃ*).',
        },
        2: {
          trapName: 'Jain Tapas Confusion',
          whyTempting: 'In MN 14 and MN 101, Nigaṇṭhas held that voluntary physical pain burns up past kamma.',
          refutation: 'The Buddha explicitly rejects self-mortification and karmic pain-purgation in MN 101.',
        },
        3: {
          trapName: 'Psychosomatic Reversal',
          whyTempting: 'Modern psychosomatics links stress to bodily symptoms.',
          refutation: 'SN 36.6 analyzes the exact reverse order: bodily injury (*kāyika*) followed by reactive mental grief (*cetasika*).',
        },
      },
    },
    {
      id: 'bn-q020',
      number: 20,
      tier: 'Expert',
      subfield: 'avyakata-middle-way',
      topic: 'Silence to Vacchagotta (SN 44.10)',
      sourceAnchor: 'SN 44.10 (Ānanda Sutta / Atthattā Sutta)',
      stem: 'In SN 44.10, why did the Buddha remain silent when Vacchagotta asked sequentially "Is there a self?" and "Is there no self?"—even though the Buddha teaches anattā?',
      options: [
        'Because he had not yet formulated the Anattalakkhaṇa Sutta at that stage of his ministry',
        'Because answering "there is a self" would side with eternalists and contradict "all dhammas are non-self," while answering "there is no self" would mislead Vacchagotta into annihilationism ("my prior self no longer exists")',
        'Because Vacchagotta had not paid the traditional brahmanical pupil fee',
        'Because the Buddha secretly affirmed a higher transcendent Self that cannot be spoken aloud to non-monastics',
      ],
      correctIndex: 1,
      correctExplanation:
        'After Vacchagotta leaves, the Buddha explains to Ānanda both prongs of his silence: saying *atth’ attā* would align with eternalists (*sassatavādā*) and conflict with the insight that *sabbe dhammā anattā*; saying *natth’ attā* would align with annihilationists (*ucchedavādā*) and plunge the bewildered Vacchagotta into thinking "so the self I used to have no longer exists!"',
      teachingTakeaway:
        'SN 44.10 is the canonical proof that *anattā* is neither a dogmatic negative ontology ("nothing exists") nor covert eternalism.',
      distractorAnalysis: {
        0: {
          trapName: 'Chronological-Invention Speculation',
          whyTempting: 'Scholars sometimes trace textual strata chronologically.',
          refutation: 'The Buddha explicitly invokes *sabbe dhammā anattā* in his very explanation to Ānanda inside SN 44.10 itself.',
        },
        2: {
          trapName: 'Cultural Non-Sequitur',
          whyTempting: 'Vedic teachers occasionally withheld secret lore for fees.',
          refutation: 'The Buddha rejected closed-fist secrecy and never charged fees.',
        },
        3: {
          trapName: 'Crypto-Ātman Misreading',
          whyTempting: 'A famous 20th-century perennialist misreading of SN 44.10.',
          refutation: 'The Buddha explicitly says affirming "there is a self" is *not* consonant with his knowledge that "all dhammas are non-self."',
        },
      },
    },
    {
      id: 'bn-q021',
      number: 21,
      tier: 'Basic',
      subfield: 'buddhavacana-mahapadesa',
      topic: 'Refuge in Self and Dhamma',
      sourceAnchor: 'DN 16 (Mahāparinibbāna Sutta); SN 22.43',
      stem: 'What does the Buddha mean in DN 16 when he urges Ānanda and the monks to dwell as "attadīpā, attasaraṇā, dhammadīpā, dhammasaraṇā"?',
      options: [
        'Each monk should invent an idiosyncratic private philosophy independent of the Dhamma',
        'Make yourselves your own island/lamp and refuge, with the Dhamma as your island/lamp and refuge—enacted concretely through the four foundations of mindfulness (satipaṭṭhāna)',
        'Meditate exclusively on an eternal inner soul (ātman) as the true light of the cosmos',
        'Abandon communal Vinaya and live as solitary wanderers without a saṅgha',
      ],
      correctIndex: 1,
      correctExplanation:
        'Immediately after urging the monks to take themselves and the Dhamma as their island/lamp (*dīpa*) and refuge (*saraṇa*) with no other refuge, DN 16 defines how a monk does so: by practicing the four *satipaṭṭhānas* (contemplating body, feelings, mind, and dhammas diligently and mindfully).',
      teachingTakeaway:
        '*Attadīpa* in DN 16 means self-reliance through *satipaṭṭhāna* grounded in Dhamma—never subjective whim nor Upaniṣadic *ātman*-worship.',
      distractorAnalysis: {
        0: {
          trapName: 'Modern Individualist Drift',
          whyTempting: 'Western readers isolate "be a lamp unto yourself" from the second half of the sentence.',
          refutation: 'The sentence pairs *attadīpā* inseparably with *dhammadīpā* ("with Dhamma as your island") and defines it via *satipaṭṭhāna*.',
        },
        2: {
          trapName: 'Vedāntic Attā Projection',
          whyTempting: 'Plays on the ambiguity of the word *atta* (reflexive pronoun "yourself" vs. metaphysical *ātman*).',
          refutation: 'Contextually in DN 16 and SN 22.43, *atta* is a reflexive pronoun coupled with *satipaṭṭhāna*, not an immutable soul.',
        },
        3: {
          trapName: 'Anti-Saṅgha Reading',
          whyTempting: 'Self-reliance sounds solitary.',
          refutation: 'In the very same chapter of DN 16, the Buddha teaches the seven conditions of communal *saṅgha* welfare and concord.',
        },
      },
    },
    {
      id: 'bn-q022',
      number: 22,
      tier: 'Intermediate',
      subfield: 'buddhavacana-mahapadesa',
      topic: 'Closed Fist of a Teacher',
      sourceAnchor: 'DN 16 (Mahāparinibbāna Sutta)',
      stem: 'When Ānanda hopes the Buddha will leave final instructions before passing away in DN 16, why does the Buddha reply that he has no "closed fist of a teacher" (ācariyamuṭṭhi)?',
      options: [
        'To indicate he kept esoteric tantric teachings solely for Mahākassapa',
        'To affirm that he taught the Dhamma openly without an inner/outer divide or secret doctrine held back for an elite',
        'To rebuke Ānanda for practicing unmindful hand postures during meditation',
        'To declare that writing scriptures down on palm leaves is superior to oral memory',
      ],
      correctIndex: 1,
      correctExplanation:
        'In DN 16, the Buddha declares: "I have taught the Dhamma without making any distinction of esoteric and exoteric (*anantaraṃ abāhiraṃ*); the Tathāgata has no closed fist of a teacher (*ācariyamuṭṭhi*) holding things back."',
      teachingTakeaway:
        'The Nikāya core presents itself as completely public and non-esoteric; depth lies in meditative realization, not withheld secrets.',
      distractorAnalysis: {
        0: {
          trapName: 'Retrospective Esotericism',
          whyTempting: 'Later traditions sometimes retroject secret transmissions onto Mahākassapa.',
          refutation: 'DN 16 explicitly denies any esoteric vs. exoteric split in the Buddha’s teaching.',
        },
        2: {
          trapName: 'Literalist Wordplay',
          whyTempting: '*Muṭṭhi* means fist.',
          refutation: '*Ācariyamuṭṭhi* is an idiom for a guru keeping secret trade formulas concealed in a closed hand.',
        },
        3: {
          trapName: 'Manuscript Anachronism',
          whyTempting: 'Written texts preserve exact wording.',
          refutation: 'Written canonization (Āluvihāra, 1st c. BCE) occurred centuries after the oral Nikāya period.',
        },
      },
    },
    {
      id: 'bn-q023',
      number: 23,
      tier: 'Advanced',
      subfield: 'four-noble-truths',
      topic: 'Three Turnings & Twelve Modes (Tiparivaṭṭa Dvādasākāra)',
      sourceAnchor: 'SN 56.11 (Dhammacakkappavattana Sutta)',
      stem: 'How does the "three turnings and twelve modes" (tiparivaṭṭa dvādasākāra) in SN 56.11 structure the Buddha’s claim to unsurpassed awakening?',
      options: [
        'Three meditative postures applied across twelve hours of the night of awakening',
        'Applying three distinct insights—knowledge of the truth (sacca-ñāṇa), knowledge of its task (kicca-ñāṇa), and knowledge of task completion (kata-ñāṇa)—across each of the Four Noble Truths (3 × 4 = 12)',
        'Three rebirths experienced before realizing the twelve links of dependent co-arising',
        'Three recitations of the Dharma wheel across twelve planetary constellations',
      ],
      correctIndex: 1,
      correctExplanation:
        'In SN 56.11, the Buddha states he did not claim unsurpassed awakening until his knowledge and vision was purified across three turnings (*tiparivaṭṭa*) for each of the four truths: (1) recognizing what the truth is (*idaṃ dukkhaṃ*, etc.), (2) recognizing what must be done (*pariññeyya / pahātabba / sacchikātabba / bhāvetabba*), and (3) recognizing that the task has been completed (*pariññāta / pahīna / sacchikata / bhāvita*). 3 × 4 = 12 modes.',
      teachingTakeaway:
        'Awakening is certified not merely by grasping a theory (*sacca-ñāṇa*), nor even knowing what to do (*kicca-ñāṇa*), but by completing all four tasks (*kata-ñāṇa*).',
      distractorAnalysis: {
        0: {
          trapName: 'Vigil-Watch Confusion',
          whyTempting: 'The Buddha attained three knowledges (*tevijjā*) across three watches of the night in MN 4/MN 36.',
          refutation: 'Those are the *tevijjā* in three night watches, distinct from the 3 × 4 = 12 *tiparivaṭṭa* of SN 56.11.',
        },
        2: {
          trapName: 'Nidāna Conflation',
          whyTempting: 'Twelve immediately triggers the 12 *nidānas*.',
          refutation: 'SN 56.11 explicitly computes 12 as 3 turnings across the 4 Noble Truths.',
        },
        3: {
          trapName: 'Astrological Mythologizing',
          whyTempting: 'Twelve zodiac signs or cosmological cycles.',
          refutation: 'Absent from SN 56.11’s crisp epistemological structure.',
        },
      },
    },
    {
      id: 'bn-q024',
      number: 24,
      tier: 'Basic',
      subfield: 'four-noble-truths',
      topic: 'Threefold Taṇhā',
      sourceAnchor: 'SN 56.11; DN 22',
      stem: 'Which triad accurately names the three forms of craving (taṇhā) identified in the Second Noble Truth?',
      options: [
        'Lobha-taṇhā, dosa-taṇhā, moha-taṇhā',
        'Kāma-taṇhā, bhava-taṇhā, vibhava-taṇhā',
        'Rūpa-taṇhā, arūpa-taṇhā, nirodha-taṇhā',
        'Diṭṭhi-taṇhā, sīlabbata-taṇhā, attavāda-taṇhā',
      ],
      correctIndex: 1,
      correctExplanation:
        'SN 56.11 defines craving as threefold: *kāma-taṇhā* (craving for sense-pleasures), *bhava-taṇhā* (craving for continued existence/becoming, often tied to eternalist views), and *vibhava-taṇhā* (craving for non-existence/annihilation, tied to annihilationist views or escape into nothingness).',
      teachingTakeaway:
        'Even the wish "let me be completely annihilated at death to escape pain" is diagnosed as *vibhava-taṇhā*, not liberation.',
      distractorAnalysis: {
        0: {
          trapName: 'Three Roots Substitution',
          whyTempting: 'Greed, hatred, and delusion (*lobha, dosa, moha*) are the three unwholesome roots.',
          refutation: 'The Second Noble Truth specifically lists *kāma*, *bhava*, and *vibhava* craving.',
        },
        2: {
          trapName: 'Three-Realms Hybrid',
          whyTempting: 'Later Abhidhamma mentions *kāma-, rūpa-, arūpa-taṇhā* in cosmological contexts.',
          refutation: 'The canonical SN 56.11 formula is *kāma, bhava, vibhava*.',
        },
        3: {
          trapName: 'Upādāna-List Swap',
          whyTempting: 'Those belong to the fourfold clinging (*upādāna*) list in SN 12.2.',
          refutation: 'The four *upādānas* are *kāma, diṭṭhi, sīlabbata, attavāda*, whereas *taṇhā* in SN 56.11 is *kāma, bhava, vibhava*.',
        },
      },
    },
    {
      id: 'bn-q025',
      number: 25,
      tier: 'Expert',
      subfield: 'five-aggregates',
      topic: 'Subtle "I Am" Conceit After Stream-Entry',
      sourceAnchor: 'SN 22.89 (Khemaka Sutta)',
      stem: 'What critical psychological distinction does the Khemaka Sutta (SN 22.89) draw between identity view (sakkāyadiṭṭhi) and the lingering conceit "I am" (asmīti māna)?',
      options: [
        'Identity view is abandoned only at arahantship, whereas "I am" conceit is abandoned at stream-entry',
        'A noble disciple who has abandoned sakkāyadiṭṭhi does not regard any aggregate as "this is my self," yet a subtle residual sense "I am" persists across the five clinging aggregates like residual detergent scent in newly washed cloth until arahantship',
        'Both sakkāyadiṭṭhi and asmīti māna are permanent, unabandonable conditions of human biology',
        'Asmīti māna means intellectual pride over mastering Pali grammar, unrelated to meditative clinging',
      ],
      correctIndex: 1,
      correctExplanation:
        'In SN 22.89, the gravely ill Khemaka explains to the elder monks that he no longer sees any aggregate as "self" (*sakkāyadiṭṭhi* is gone), yet "I am" (*asmīti*) is not yet uprooted—just as the scent of a flower is neither exclusively in the petals, color, nor pollen, and just as washed cloth retains a faint smell of cleaning powder (*ūsa/gomaya*) that fades only after airing in a chest.',
      teachingTakeaway:
        'Conceptual rejection of an *ātman* (*sakkāyadiṭṭhi* abandoned) happens long before visceral self-referentiality (*asmīti*) evaporates.',
      distractorAnalysis: {
        0: {
          trapName: 'Reversed-Fetter Sequence',
          whyTempting: 'Both fetters pertain to ego-construction.',
          refutation: '*Sakkāyadiṭṭhi* is one of the first three fetters dropped at stream-entry (*sotāpatti*), whereas *māna* (conceit) is one of the five higher fetters abandoned only at arahantship.',
        },
        2: {
          trapName: 'Naturalistic Resignation',
          whyTempting: 'Evolutionary psychology treats ego-sense as hardwired.',
          refutation: 'SN 22.89 ends with Khemaka and the sixty elders uprooting *asmīti* completely and attaining arahantship.',
        },
        3: {
          trapName: 'Colloquial "Pride" Reduction',
          whyTempting: 'In English, "conceit" sounds merely like boasting.',
          refutation: 'In Nikāya psychology, *asmīti māna* is the pre-theoretical, visceral baseline sense "I am" persisting even without theoretical belief in a soul.',
        },
      },
    },
    {
      id: 'bn-q026',
      number: 26,
      tier: 'Intermediate',
      subfield: 'five-aggregates',
      topic: 'Twenty Modes of Identity View',
      sourceAnchor: 'MN 44 (Cūḷavedalla Sutta); SN 22.1',
      stem: 'How does the Nikāya canon construct the twenty modes of personality/identity view (vīsativatthukā sakkāyadiṭṭhi) across the five aggregates?',
      options: [
        'Five aggregates multiplied by four ways of conceiving each: as self, as possessing self, self as inside the aggregate, or the aggregate as inside self',
        'Five aggregates multiplied by four noble truths misunderstood simultaneously',
        'Four elements multiplied by five sense organs excluding mind',
        'Ten unanswered questions repeated twice for internal and external objects',
      ],
      correctIndex: 0,
      correctExplanation:
        'In MN 44 (Dhammadinnā to Visākha) and SN 22.1 (Nakulapitā Sutta), *sakkāyadiṭṭhi* arises in four ways for each of the five aggregates (5 × 4 = 20): viewing the aggregate as self, self as possessing the aggregate (like a tree having a shadow), the aggregate as located inside self (like scent in a flower), or self as located inside the aggregate (like a jewel in a casket).',
      teachingTakeaway:
        'Even subtle dualisms like "I am the silent witness *inside* consciousness" or "I *possess* awareness" are explicitly caught inside the 20 modes of *sakkāyadiṭṭhi*.',
      distractorAnalysis: {
        1: {
          trapName: 'Arithmetic Confabulation',
          whyTempting: '5 × 4 = 20 fits numerically.',
          refutation: 'The four modes per aggregate are specific self-aggregate spatial/identity relations, not the Four Noble Truths.',
        },
        2: {
          trapName: 'Material-Reduction Arithmetic',
          whyTempting: '4 × 5 = 20 also fits numerically.',
          refutation: '*Sakkāyadiṭṭhi* explicitly spans all five aggregates, including the four mental ones.',
        },
        3: {
          trapName: 'Avyākata Doubling',
          whyTempting: '10 × 2 = 20 is neat arithmetic.',
          refutation: 'Unrelated to MN 44’s exact 5 × 4 formula.',
        },
      },
    },
    {
      id: 'bn-q027',
      number: 27,
      tier: 'Advanced',
      subfield: 'three-marks',
      topic: 'Non-Self vs. Annihilation of an Existing Arahant',
      sourceAnchor: 'SN 22.85 (Yamaka Sutta)',
      stem: 'In the Yamaka Sutta (SN 22.85), how does Sāriputta dismantle the monk Yamaka’s view that "a monk whose taints are destroyed is annihilated and perishes at the breakup of the body"?',
      options: [
        'By arguing that a subtle luminous soul separates from the corpse and rises to Brahma’s heaven',
        'By forcing Yamaka to admit that a Tathāgata cannot be found as a real essence inside, distinct from, or identical to the five aggregates even right now in this very life',
        'By conceding that annihilation occurs at death, while insisting it is joyful rather than frightening',
        'By commanding Yamaka to stop thinking about death and stick solely to breath counting',
      ],
      correctIndex: 1,
      correctExplanation:
        'Sāriputta asks Yamaka whether the Tathāgata is identical to any aggregate, inside them, apart from them, or all five combined. When Yamaka answers "No" to every option, Sāriputta concludes: since a Tathāgata cannot be pinned down in truth and reality even in this very life (*diṭṭheva dhamme saccato thetato anupalabbhiyamāno*), it makes no sense to claim an existing entity is "annihilated" at death.',
      teachingTakeaway:
        'You cannot annihilate a substance that never existed in the first place; Sāriputta defeats annihilationism via *anattā* in the present moment.',
      distractorAnalysis: {
        0: {
          trapName: 'Brahmaloka-Survival Misread',
          whyTempting: 'Standard Vedic/theistic reply to annihilationism.',
          refutation: 'Sāriputta specifically denies the Tathāgata is found *apart from* the five aggregates (*aññatra rūpā... viññāṇā*).',
        },
        2: {
          trapName: 'Euphemized-Nihilism Trap',
          whyTempting: 'Confuses nirvana-as-peace with peaceful extinction of a real being.',
          refutation: 'Sāriputta calls Yamaka’s thesis a pernicious view (*pāpakaṃ diṭṭhigataṃ*) and replaces it with "what arises is only dukkha arising; what ceases is only dukkha ceasing."',
        },
        3: {
          trapName: 'Anti-Analytical Evasion',
          whyTempting: 'Sounds like a stereotypical meditation dodge.',
          refutation: 'Sāriputta conducts one of the sharpest philosophical cross-examinations in the entire Nikāya corpus.',
        },
      },
    },
    {
      id: 'bn-q028',
      number: 28,
      tier: 'Basic',
      subfield: 'three-marks',
      topic: 'Three Characteristics of the Conditioned',
      sourceAnchor: 'AN 3.47 (Saṅkhata Sutta)',
      stem: 'According to AN 3.47 (Saṅkhata Sutta), what three marks characterize every conditioned phenomenon (saṅkhata)?',
      options: [
        'Arising (uppāda), passing away (vaya), and alteration while persisting (ṭhitassa aññathatta)',
        'Creation by Brahmā, preservation by Viṣṇu, and dissolution by Śiva',
        'Past life, present life, and future life',
        'Greed, hatred, and delusion',
      ],
      correctIndex: 0,
      correctExplanation:
        'AN 3.47 enumerates the three conditioned characteristics (*saṅkhatalakkhaṇāni*): arising is discernible (*uppādo paññāyati*), passing away is discernible (*vayo paññāyati*), and alteration while standing is discernible (*ṭhitassa aññathattaṃ paññāyati*)—contrasted immediately with the three marks of the unconditioned (*asaṅkhata*) where none of these three occur.',
      teachingTakeaway:
        'Notice that even during persistence (*ṭhiti*), a conditioned thing is already changing (*aññathatta*), prefiguring later theories of flux and momentariness.',
      distractorAnalysis: {
        1: {
          trapName: 'Trimūrti Projection',
          whyTempting: 'A famous later Puranic triad of cosmic phases.',
          refutation: 'Completely foreign to early Buddhist *saṅkhata* analysis.',
        },
        2: {
          trapName: 'Three-Times Substitution',
          whyTempting: 'Three temporal divisions are often taught in karma/aggregates.',
          refutation: 'AN 3.47 analyzes the three structural phases of conditioned existence itself, not three lifetimes.',
        },
        3: {
          trapName: 'Three-Poisons Substitution',
          whyTempting: 'Three mental defilements (*akusala-mūla*) are pervasive.',
          refutation: 'Even non-defiled material things (rocks, leaves) are conditioned and show arising, alteration, and passing away.',
        },
      },
    },
    {
      id: 'bn-q029',
      number: 29,
      tier: 'Intermediate',
      subfield: 'dependent-co-arising',
      topic: 'Rediscovery of the Ancient Path',
      sourceAnchor: 'SN 12.65 (Nagara Sutta)',
      stem: 'What philosophical claim about the status of dependent co-arising does the Nagara Sutta (SN 12.65) convey through the simile of an Ancient City?',
      options: [
        'The Buddha invented paṭiccasamuppāda as a novel mental construct valid only for the Kali Yuga',
        'Just as a traveler discovers an overgrown ancient road leading to a forgotten royal city, the Buddha rediscovered an invariant causal law and path walked by past Buddhas',
        'Monasteries should physically reconstruct ancient urban centers from the Indus Valley period',
        'Truth exists only within political capitals governed by righteous wheel-turning monarchs',
      ],
      correctIndex: 1,
      correctExplanation:
        'In SN 12.65 (echoed by SN 12.20’s *dhammaniyāmatā*), the Buddha compares discovering *paṭiccasamuppāda* and the Eightfold Path to stumbling upon an ancient path through the jungle leading to a royal city inhabited by former kings. Conditional law (*idappaccayatā*) holds objectively whether Buddhas arise or not.',
      teachingTakeaway:
        'The Buddha is a discoverer (*path-finder*) of conditional law, not a creator or arbitrary legislator of cosmic truth.',
      distractorAnalysis: {
        0: {
          trapName: 'Constructivist Novelty Error',
          whyTempting: 'Modern readers admire originality and invention.',
          refutation: 'SN 12.20 and SN 12.65 insist the principle is timelessly stable (*ṭhitā va sā dhātu*), discovered rather than invented.',
        },
        2: {
          trapName: 'Archaeological Literalism',
          whyTempting: 'Takes "ancient city" literally.',
          refutation: 'It is an explicit pedagogical simile (*upamā*) for the Eightfold Path and *paṭiccasamuppāda*.',
        },
        3: {
          trapName: 'Cakkavatti Politics Conflation',
          whyTempting: 'Royal city metaphors appear in political suttas like DN 26.',
          refutation: 'SN 12.65 explicitly decodes the ancient city as the Noble Eightfold Path.',
        },
      },
    },
    {
      id: 'bn-q030',
      number: 30,
      tier: 'Expert',
      subfield: 'dependent-co-arising',
      topic: 'Transcendental Spiral Conditioning (Upanisā Sutta)',
      sourceAnchor: 'SN 12.23 (Upanisā Sutta)',
      stem: 'How does the Upanisā Sutta (SN 12.23) extend the standard twelve-link formula of dependent co-arising beyond aging-and-death?',
      options: [
        'It loops aging-and-death strictly back into ignorance in an inescapable fatalistic circle',
        'It pivots from dukkha into a liberating upward causal sequence: dukkha → faith (saddhā) → gladness → rapture → tranquility → bliss → concentration → knowledge and vision of things as they are → disenchantment → dispassion → liberation → knowledge of destruction of taints',
        'It adds six celestial realms above aging-and-death leading to eternal union with Brahmā',
        'It declares that once aging-and-death occurs, conditional causation ceases to operate altogether',
      ],
      correctIndex: 1,
      correctExplanation:
        'SN 12.23 uses the exact same conditional mechanics (*upanisā* = proximate cause/condition) to bridge *saṃsāric* suffering into liberation: conditioned by *dukkha* arises *saddhā* (confidence/faith), cascading through *pāmojja, pīti, passaddhi, sukha, samādhi, yathābhūtañāṇadassana, nibbidā, virāga, vimutti*, culminating in *āsavakkhaye ñāṇa*.',
      teachingTakeaway:
        'Conditionality is not a prison; the very same lawful dependence that fuels suffering also powers the progressive cascade to liberation.',
      distractorAnalysis: {
        0: {
          trapName: 'Closed-Loop Fatalism',
          whyTempting: 'The Tibetan Wheel of Life (*Bhavacakra*) depicts a closed circular rim.',
          refutation: 'SN 12.23 explicitly breaks out of the *saṃsāric* circle via *dukkha → saddhā → ... → vimutti*.',
        },
        2: {
          trapName: 'Devaloka Ascent Misread',
          whyTempting: 'Mystical ladders often climb cosmic heavens.',
          refutation: 'SN 12.23’s ladder is purely psychological-soteriological, ending in destruction of the *āsavas*.',
        },
        3: {
          trapName: 'Post-Mortem Causality Void',
          whyTempting: 'Assumes death ends karma.',
          refutation: 'As long as craving persists, *dukkha* and rebirth continue unless conditions pivot toward liberation.',
        },
      },
    },
    {
      id: 'bn-q031',
      number: 31,
      tier: 'Intermediate',
      subfield: 'ayatanas-dhatus',
      topic: 'Fire Sermon (Ādittapariyāya Sutta)',
      sourceAnchor: 'SN 35.28 (Ādittapariyāya Sutta)',
      stem: 'In the Fire Sermon (SN 35.28), what specifically is "burning" across the six sense bases, objects, consciousnesses, contacts, and feelings?',
      options: [
        'Cosmic stellar fire cycling through universe-dissolution epochs',
        'All sensory experience is burning with the fires of passion (rāga), aversion (dosa), and delusion (moha), as well as birth, aging, death, sorrow, lamentation, pain, grief, and despair',
        'Only bodily lust is burning, while intellectual curiosity remains cool and pure',
        'The literal Vedic sacrificial altar fires (āhavanīya, gārhapatya, dakṣiṇa) praised as paths to heaven',
      ],
      correctIndex: 1,
      correctExplanation:
        'Delivered to the thousand former fire-worshipping Kassapa jaṭilas, SN 35.28 reinterprets their sacred triple fire (*treta-agni*) psychologically: eye, forms, eye-consciousness, contact, and resulting feelings are ablaze with the three fires of *rāga, dosa, moha* and existential suffering.',
      teachingTakeaway:
        'Notice the skilled pedagogical subversion: the three Vedic altar fires become the three defilements—leading to *nibbāna* (literally "un-fueling / blowing out" of those fires).',
      distractorAnalysis: {
        0: {
          trapName: 'Cosmic-Conflagration Literalism',
          whyTempting: 'DN 27 and AN 7.66 mention seven suns burning the world at aeon’s end.',
          refutation: 'SN 35.28 is explicitly phenomenological and psychological, mapping fire onto the 6 sense doors.',
        },
        2: {
          trapName: 'Intellectualist Exemption',
          whyTempting: 'Scholars like to exempt pure theory from defilement.',
          refutation: 'SN 35.28 explicitly includes *mano* (mind), *dhammā* (mental objects), and *manoviññāṇa* among what is burning.',
        },
        3: {
          trapName: 'Vedic Literal Endorsement',
          whyTempting: 'The audience were former Agnihotra fire-worshippers.',
          refutation: 'The Buddha turns their three sacred fires upside down into the three roots of suffering to be extinguished.',
        },
      },
    },
    {
      id: 'bn-q032',
      number: 32,
      tier: 'Expert',
      subfield: 'ayatanas-dhatus',
      topic: 'Bare Sensory Cognition in the Bāhiya Sutta',
      sourceAnchor: 'Ud 1.10 (Bāhiya Sutta)',
      stem: 'What does the Buddha’s terse instruction to Bāhiya Dārucīriya—"In the seen there will be just the seen" (diṭṭhe diṭṭhamattaṃ bhavissati)—culminate in?',
      options: [
        'Proving that sense data exist inside an unconditioned cosmic Mind',
        'Severing subjective identification ("by that [greed/conceit], you will not be; when not by that, you are neither here, nor beyond, nor in between")—the end of dukkha',
        'Closing the eyes and ears permanently so zero sensory impressions enter',
        'Affirming naive physical realism where tables exist independently as eternal atoms',
      ],
      correctIndex: 1,
      correctExplanation:
        'In Ud 1.10 (and SN 35.95), keeping bare seeing as merely seeing without projecting craving, conceit, or view onto it means "you will not be by that" (*na tena*) and "not therein" (*na tattha*)—collapsing the reified subject-position ("here, beyond, or in between") and ending suffering.',
      teachingTakeaway:
        'Stop at raw experience before *papañca* fabricates a "seer" standing behind the seeing; when the "seer" vanishes, *dukkha* ends.',
      distractorAnalysis: {
        0: {
          trapName: 'Yogācāra/Advaita Retrojection',
          whyTempting: '"Neither here nor beyond" sounds like non-dual Absolute Mind.',
          refutation: 'The text concludes simply with "just this is the end of suffering" (*es’ ev’ anto dukkhassa*), not an Absolute Mind ontology.',
        },
        2: {
          trapName: 'Sensory-Shutoff Confusion',
          whyTempting: 'Misreads "indriya-saṃvara" (sense restraint) as shutting off perception.',
          refutation: 'The Buddha explicitly rebukes shutting off sight/hearing in MN 152 (*Indriyabhāvanā Sutta*); here seeing occurs cleanly without proliferation.',
        },
        3: {
          trapName: 'Atomistic Realism Trap',
          whyTempting: '"Just the seen" sounds like bare physical sense-data.',
          refutation: 'The teaching targets de-subjectification (*na tattha*), not an ontology of eternal material atoms.',
        },
      },
    },
    {
      id: 'bn-q033',
      number: 33,
      tier: 'Advanced',
      subfield: 'ayatanas-dhatus',
      topic: 'The World in This Fathom-Long Body',
      sourceAnchor: 'AN 4.45 / SN 2.26 (Rohitassa Sutta); SN 35.82; SN 35.116',
      stem: 'In the Rohitassa Sutta (AN 4.45 / SN 2.26), how does the Buddha reconcile two seemingly contradictory claims: one cannot reach the end of the world by traveling, yet one cannot end suffering without reaching the end of the world?',
      options: [
        'By teaching magical psychic flight (iddhi) fast enough to cross outer space',
        'By redefining "the world," its origin, its cessation, and the path to its cessation as declared right within this fathom-long sentient body (byāmamatte kaḷevare) endowed with perception and mind',
        'By claiming the cosmos is only six feet wide in physical astronomical geometry',
        'By advising Rohitassa that only bodhisattvas reach the physical edge of the universe',
      ],
      correctIndex: 1,
      correctExplanation:
        'Rohitassa walked at supernatural speed for a hundred years trying to find a spatial edge of the cosmos and died without reaching it. The Buddha clarifies that while no physical travel reaches the universe’s end, the Four Noble Truths regarding "the world" (experienced through the six sense bases, SN 35.82 & SN 35.116) reside within this fathom-long body with perception and mind.',
      teachingTakeaway:
        'In Nikāya philosophy, *loka* ("world") shifts from cosmological geography to lived sensory-affective experience—and its "end" is the cessation of craving.',
      distractorAnalysis: {
        0: {
          trapName: 'Supernatural-Speed Misread',
          whyTempting: 'Rohitassa literally possessed psychic flying speed in his past life.',
          refutation: 'That very psychic speed failed completely, demonstrating the point cannot be achieved spatially.',
        },
        2: {
          trapName: 'Physicalist Scale Absurdity',
          whyTempting: 'Reads *loka* solely as astronomical space.',
          refutation: 'SN 35.82 derives *loka* etymologically from *lujjati* ("disintegrating") and defines it as the six sense spheres, not geometric space.',
        },
        3: {
          trapName: 'Later Bodhisattva Anachronism',
          whyTempting: 'Applies later Mahāyāna cosmology to an early Nikāya dialogue.',
          refutation: 'Absent from AN 4.45 / SN 2.26.',
        },
      },
    },
    {
      id: 'bn-q034',
      number: 34,
      tier: 'Expert',
      subfield: 'avyakata-middle-way',
      topic: 'Middle Way in the Kaccānagotta Sutta',
      sourceAnchor: 'SN 12.15 (Kaccānagotta Sutta); SĀ 301',
      stem: 'In the Kaccānagotta Sutta (SN 12.15), how does right view (sammādiṭṭhi) dismantle the binary extremes of "everything exists" (sabbaṃ atthi) and "nothing exists" (sabbaṃ natthi)?',
      options: [
        'By proving both existence and non-existence are equally true of an eternal Brahman',
        'By observing the arising of the world as it really is (so "non-existence" drops away) and observing the cessation of the world as it really is (so intrinsic "existence" drops away)',
        'By declaring that external physical objects exist while mental feelings do not',
        'By adopting radical skepticism that doubts whether experience happens at all',
      ],
      correctIndex: 1,
      correctExplanation:
        'SN 12.15 teaches that one who sees the arising (*samudaya*) of the world with right wisdom cannot uphold "nothing exists" (*natthitā*), and one who sees the cessation (*nirodha*) of the world with right wisdom cannot uphold intrinsic "existence" (*atthitā*). Between these two extremes, the Tathāgata teaches *paṭiccasamuppāda*.',
      teachingTakeaway:
        'Seeing arising refutes nihilism; seeing cessation refutes substantialism—leaving dependent co-arising as the Middle Way.',
      distractorAnalysis: {
        0: {
          trapName: 'Synthesized-Brahman Error',
          whyTempting: 'Sounds like dialectical "both-and" mysticism.',
          refutation: 'SN 12.15 rejects *both* extremes rather than affirming both of an eternal substance.',
        },
        2: {
          trapName: 'Split-Ontology Invention',
          whyTempting: 'Resembles Cartesian dualism.',
          refutation: 'Completely foreign to SN 12.15, which applies dependent arising uniformly to mental and physical phenomena.',
        },
        3: {
          trapName: 'Pyrrhonian-Doubt Misread',
          whyTempting: 'Refusing *atthitā* and *natthitā* sounds like suspension of all judgment.',
          refutation: 'SN 12.15 is grounded in positive direct knowledge (*yathābhūtaṃ sammappaññāya passato*) of arising and ceasing.',
        },
      },
    },
    {
      id: 'bn-q035',
      number: 35,
      tier: 'Intermediate',
      subfield: 'avyakata-middle-way',
      topic: 'Worldly Linguistic Conventions (Loka-sāmaññā)',
      sourceAnchor: 'DN 9 (Poṭṭhapāda Sutta)',
      stem: 'At the close of the Poṭṭhapāda Sutta (DN 9), why does the Buddha continue using expressions like "self-acquisition" or "person" after refuting permanent selfhood?',
      options: [
        'Because he slips unintentionally into conventional brahmanical habits when tired',
        'Because these are merely worldly names, expressions, turns of speech, and designations (loka-sāmaññā, loka-vohārā) that the Tathāgata uses without clinging to or reifying them',
        'Because a permanent self actually exists at the subtle cosmic level even though it disappears in prose',
        'Because only uneducated laypeople speak conventionally, whereas arahants communicate solely in silence',
      ],
      correctIndex: 1,
      correctExplanation:
        'After demonstrating that past, present, and future "acquisitions of a self" (*attapaṭilābha*) never coexist as a unified soul (comparing them to milk, curds, butter, and ghee), the Buddha explains to Citta Hatthisāriputta that "milk" vs. "curds" and personal names are *loka-sāmaññā* and *loka-vohārā*—conventional designations used by the Tathāgata without misapprehending them (*aparāmasaṃ*).',
      teachingTakeaway:
        'Enlightenment does not require abandoning everyday pronouns ("I," "you"); it means using conventional speech *without metaphysical attachment* (*aparāmasaṃ*).',
      distractorAnalysis: {
        0: {
          trapName: 'Psychological-Slip Fallacy',
          whyTempting: 'Assumes enlightened speech must grammatically purge all personal pronouns.',
          refutation: 'DN 9 explicitly endorses conventional usage as skillful and non-deluded when grasped without reification.',
        },
        2: {
          trapName: 'Two-Levels-of-Self Misread',
          whyTempting: 'Splits "lower empirical self" from "higher true Self."',
          refutation: 'The milk-curds-butter-ghee simile shows sequential transformation without any hidden unchanging dairy-substance.',
        },
        3: {
          trapName: 'Anti-Linguistic Mysticism',
          whyTempting: 'Confuses the Buddha’s silence on *avyākata* with total rejection of speech.',
          refutation: 'The Buddha explicitly states the *Tathāgata* himself uses these expressions freely without clinging.',
        },
      },
    },
    {
      id: 'bn-q036',
      number: 36,
      tier: 'Advanced',
      subfield: 'buddhavacana-mahapadesa',
      topic: 'Nikāya–Āgama Comparative Methodology',
      sourceAnchor: 'Pāli Nikāyas & Chinese Āgamas (T 1, T 26, T 99, T 125)',
      stem: 'Why do comparative scholars triangulate the Pāli Nikāyas with the Chinese Āgama collections (translated primarily from lost Sanskrit/Prakrit originals of Sarvāstivāda, Dharmaguptaka, and Mahāsāṃghika lineages)?',
      options: [
        'Because the Chinese Āgamas are demonstrably direct translations from the 5th-century CE Pāli commentaries',
        'Because shared doctrinal cores attested independently across geographically separated lineages predate sectarian bifurcation and identify the earliest recoverable stratum of Buddhavacana',
        'Because the Chinese Āgamas abolish the Four Noble Truths and replace them with Chan kōans',
        'Because the Pāli Nikāyas contain zero authentic teachings and must be discarded',
      ],
      correctIndex: 1,
      correctExplanation:
        'The Pāli Nikāyas (Theravāda, Sri Lanka/Southeast Asia) and the four Chinese Āgamas (preserved from North Indian/Central Asian *nikāya* schools) diverged centuries before the common era. Where they agree on core frameworks—Four Noble Truths, Five Aggregates, Three Marks, Dependent Co-Arising, and *Avyākata*—scholars have robust independent evidence for pre-sectarian early Buddhist doctrine.',
      teachingTakeaway:
        'Independent convergence between Pāli Nikāyas and Chinese Āgamas is the gold standard for historical-critical recovery of early Buddhism.',
      distractorAnalysis: {
        0: {
          trapName: 'Reversed Lineage Error',
          whyTempting: 'Pāli texts are often treated as the single source behind all Asian canons.',
          refutation: 'The Chinese Āgamas derive from distinct mainland Indian canons (such as Sarvāstivāda MĀ/SĀ and Dharmaguptaka DĀ), not Pāli commentaries.',
        },
        2: {
          trapName: 'Anachronistic Chan Conflation',
          whyTempting: 'Chinese Buddhism is often equated solely with Chan.',
          refutation: 'The Āgamas preserve early śrāvakayāna discourses fully parallel to the Pāli Nikāyas, centuries before Chan.',
        },
        3: {
          trapName: 'Hyper-Skeptical Dismissal',
          whyTempting: 'Extreme textual skepticism treats all oral tradition as late invention.',
          refutation: 'Comparative convergence demonstrates remarkable structural fidelity across separate sectarian lines.',
        },
      },
    },
    {
      id: 'bn-q037',
      number: 37,
      tier: 'Basic',
      subfield: 'four-noble-truths',
      topic: 'Ending of the Stream-Winner Insight',
      sourceAnchor: 'SN 56.11 (Dhammacakkappavattana Sutta)',
      stem: 'At the climax of SN 56.11, what exact realization does the Venerable Koṇḍañña attain, summarized as the "Dhamma-eye" (dhammacakkhu)?',
      options: [
        '"All things are eternally unified within cosmic consciousness"',
        '"Whatever is subject to arising is all subject to cessation" (yaṃ kiñci samudayadhammaṃ sabbaṃ taṃ nirodhadhammaṃ)',
        '"The five aggregates are permanent pillars of reality"',
        '"The Buddha’s body will endure unchanged for an aeon"',
      ],
      correctIndex: 1,
      correctExplanation:
        'Upon hearing the first discourse, Koṇḍañña obtains the spotless, stainless *dhammacakkhu* (stream-entry): *yaṃ kiñci samudayadhammaṃ sabbaṃ taṃ nirodhadhammaṃ* ("whatever is of the nature to arise is all of the nature to cease").',
      teachingTakeaway:
        'Stream-entry begins not by seeing an eternal Absolute, but by seeing the universal law that every conditioned arising entails cessation.',
      distractorAnalysis: {
        0: {
          trapName: 'Monistic Vision Projection',
          whyTempting: 'Mystical "awakening" in other traditions often means cosmic union.',
          refutation: 'Koṇḍañña’s realization is specifically impermanence and cessation (*samudaya → nirodha*).',
        },
        2: {
          trapName: 'Direct Inversion',
          whyTempting: 'Tests basic doctrinal polarity.',
          refutation: 'Directly opposes *anicca* and *anattā*.',
        },
        3: {
          trapName: 'Trikāya Anachronism',
          whyTempting: 'Echoes later Lotus Sūtra (*Saddharmapuṇḍarīka*) themes.',
          refutation: 'Completely absent from SN 56.11.',
        },
      },
    },
    {
      id: 'bn-q038',
      number: 38,
      tier: 'Expert',
      subfield: 'four-noble-truths',
      topic: 'Unconditioned Nibbāna (Asaṅkhata)',
      sourceAnchor: 'Ud 8.1 & Ud 8.3; SN 43.1–44',
      stem: 'In Udāna 8.3 (Tatiyanibbānapaṭisaṃyutta Sutta), why does the Buddha declare there is an "unborn, unbecome, unmade, unconditioned" (ajātaṃ abhūtaṃ akataṃ asaṅkhataṃ)?',
      options: [
        'To reintroduce an eternal creator god (Īśvara) who fabricates the five aggregates',
        'Because if there were no unconditioned cessation, no escape (nissaraṇa) from what is born, become, made, and conditioned could ever be discerned',
        'To locate a physical paradise situated beyond the Brahma heavens',
        'To confirm that the individual soul (jīva) enters eternal sleep after cremation',
      ],
      correctIndex: 1,
      correctExplanation:
        'Ud 8.3 offers a transcendental-soteriological argument: because escape from the born, become, made, and conditioned (*jātaṃ bhūtaṃ kataṃ saṅkhataṃ*) is actually discerned, there must be the unborn, unbecome, unmade, unconditioned (*nibbāna*). Yet AN 3.136 keeps this strictly within *sabbe dhammā anattā*—it is cessation-reality, never a creator or personal soul.',
      teachingTakeaway:
        '*Asaṅkhata* guarantees that liberation is real rather than wishful illusion—without turning nibbāna into a creator deity or an *ātman*.',
      distractorAnalysis: {
        0: {
          trapName: 'Īśvara Creationism',
          whyTempting: '"Unborn, unmade" matches attributes of classical theism.',
          refutation: 'The unconditioned in Ud 8.3 never creates the conditioned; it is strictly the *escape* (*nissaraṇa*) from conditioned arising.',
        },
        2: {
          trapName: 'Spatial-Paradise Literalism',
          whyTempting: 'Ud 8.1 denies earth, water, fire, air, sun, or moon there, sounding like a distant realm.',
          refutation: 'Ud 8.1 explicitly says "neither coming nor going nor standing," ruling out spatial locality.',
        },
        3: {
          trapName: 'Soul-Slumber Confabulation',
          whyTempting: 'Blends annihilationism with peaceful sleep.',
          refutation: 'There is no *jīva* to sleep, and nibbāna is realized in this very life (*diṭṭhadhammanibbāna*).',
        },
      },
    },
    {
      id: 'bn-q039',
      number: 39,
      tier: 'Intermediate',
      subfield: 'five-aggregates',
      topic: 'Moral Accountability Under Non-Self',
      sourceAnchor: 'MN 109 (Mahāpuṇṇama Sutta)',
      stem: 'In MN 109, when a monk asks, "If the five aggregates are non-self, then what self do deeds done by non-self touch?", how does the Buddha respond?',
      options: [
        'He concedes that moral responsibility is an illusion only useful to frighten laypeople',
        'He identifies the question as an instance of misguided craving-driven thinking (moghapurisa-mānasa) and guides the assembled monks back through the impermanence and non-self of all five aggregates',
        'He invents a sixth hidden "karmic-accountant aggregate" to carry merit and demerit',
        'He states that deeds belong to Brahmā rather than to human beings',
      ],
      correctIndex: 1,
      correctExplanation:
        'In MN 109, the Buddha immediately spots that the monk’s question clings to the presupposition that a *self* is required to receive karmic fruit. Rebuking this misguided speculation (*moghapurisā* surpassing the teaching through craving), he returns directly to the impermanence and non-self inspection of the five aggregates, showing liberation occurs precisely by dropping "I" and "mine."',
      teachingTakeaway:
        'Moral fruit (*vipāka*) requires causal continuity of intention (*cetanā*) and *paṭiccasamuppāda*, not a metaphysical owner being "touched."',
      distractorAnalysis: {
        0: {
          trapName: 'Moral Nihilism Trap',
          whyTempting: 'Matches Ajita Kesakambalī’s materialist view in DN 2.',
          refutation: 'The Buddha consistently designates denial of moral consequence (*natthikavāda*) as a grave wrong view (MN 117).',
        },
        2: {
          trapName: 'Sixth-Aggregate Fabrication',
          whyTempting: 'Later sectarian thinkers (like Vātsīputrīya *pudgala* or Yogācāra *ālayavijñāna*) wrestled with continuity.',
          refutation: 'MN 109 explicitly refuses any extra sixth bearer behind the five aggregates.',
        },
        3: {
          trapName: 'Theistic Fatalism',
          whyTempting: 'Shifts moral agency onto God.',
          refutation: 'Explicitly rejected in AN 3.61 (*Titthāyatana Sutta*).',
        },
      },
    },
    {
      id: 'bn-q040',
      number: 40,
      tier: 'Expert',
      subfield: 'three-marks',
      topic: 'Distinction from Upaniṣadic Sat-Cit-Ānanda',
      sourceAnchor: 'SN 22.59; MN 22 (Alagaddūpama Sutta); AN 3.136',
      stem: 'Why is equating the Nikāya teaching of nibbāna or non-self with the later Vedāntic triad sat–cit–ānanda (eternal being, consciousness, bliss) philosophically inaccurate?',
      options: [
        'Because the Nikāyas teach that consciousness (viññāṇa) is conditioned and impermanent, and that all dhammas—including the unconditioned—are anattā',
        'Because the Nikāyas deny that meditative bliss (sukha) exists even in the four jhānas',
        'Because the Upaniṣads taught radical impermanence while the Buddha taught permanent cosmic Being',
        'Because *ānanda* in Pāli only ever refers to the Buddha’s personal attendant',
      ],
      correctIndex: 0,
      correctExplanation:
        'In the Nikāyas, *viññāṇa* (consciousness) is an impermanent, dependently arisen aggregate (MN 38, SN 22.59), *sat* as eternal unchanging self-being is rejected by *anicca* and *Kaccānagotta* (SN 12.15), and *anattā* explicitly encompasses *all dhammas* including *nibbāna* (AN 3.136). Thus nibbāna is called *paramaṃ sukhaṃ* (supreme ease/peace of cessation), never an immutable conscious *Ātman*.',
      teachingTakeaway:
        'Calling nibbāna "supreme peace" (*paramaṃ sukhaṃ*) means the cessation of craving’s fever—not an eternal *sat-cit-ānanda* witness-self.',
      distractorAnalysis: {
        1: {
          trapName: 'Anti-Bliss Overcorrection',
          whyTempting: 'Trying hard to distinguish Buddhism from Vedānta.',
          refutation: 'The Nikāyas warmly praise *jhāna-sukha* and call nibbāna *paramaṃ sukhaṃ* (Dhp 204; MN 75), while carefully distinguishing it from felt sensory pleasure (*vedayita-sukha*, MN 59).',
        },
        2: {
          trapName: 'Historical Polarity Reversal',
          whyTempting: 'Tests basic comparative history.',
          refutation: 'Completely inverted: early Upaniṣads posited eternal *Ātman–Brahman*, whereas the Buddha taught *anicca* and *anattā*.',
        },
        3: {
          trapName: 'Lexical Trivia Distractor',
          whyTempting: 'Ānanda is indeed the famous attendant’s name.',
          refutation: 'The philosophical gulf turns on ontology (*anattā*, conditioned *viññāṇa*), not the name of a monk.',
        },
      },
    },
    {
      id: 'bn-q041',
      number: 41,
      tier: 'Basic',
      subfield: 'dependent-co-arising',
      topic: 'Forward and Reverse Cycles (Anuloma / Paṭiloma)',
      sourceAnchor: 'SN 12.1; Ud 1.1–1.3',
      stem: 'What do the terms anuloma and paṭiloma signify in the canonical presentation of Paṭiccasamuppāda?',
      options: [
        'Monastic ordination of men versus monastic ordination of women',
        'Forward conditional arising of suffering from ignorance (anuloma) and conditional cessation of suffering through the cessation of ignorance (paṭiloma)',
        'Literal backward travel through geological epochs',
        'Sanskrit grammar rules for chanting Vedic mantras',
      ],
      correctIndex: 1,
      correctExplanation:
        'In SN 12.1 and Ud 1.1–1.3, the Buddha contemplates *paṭiccasamuppāda* both *anuloma* ("with the grain" / forward arising: from ignorance come formations... thus arises this whole mass of suffering) and *paṭiloma* ("against the grain" / cessation order: with the remainderless fading away and cessation of ignorance comes cessation of formations... thus ceases this whole mass of suffering).',
      teachingTakeaway:
        '*Anuloma* diagnoses how the wildfire builds; *paṭiloma* proves the entire edifice collapses when ignorance and craving cease.',
      distractorAnalysis: {
        0: {
          trapName: 'Vinaya-Category Misplacement',
          whyTempting: 'Legal texts classify various pairs.',
          refutation: 'Has nothing to do with ordination rules.',
        },
        2: {
          trapName: 'Physical Time-Travel Error',
          whyTempting: 'Confuses "reverse order" with reversing physical history.',
          refutation: '*Paṭiloma* traces conditional *cessation* (*nirodha*), not running time backward.',
        },
        3: {
          trapName: 'Vedic Prosody Confusion',
          whyTempting: '*Anuloma/pratiloma* also appear in Brahmanical caste and grammar literature.',
          refutation: 'In SN 12.1 and Udāna, they refer strictly to arising (*samudaya*) vs. cessation (*nirodha*) of the 12 links.',
        },
      },
    },
    {
      id: 'bn-q042',
      number: 42,
      tier: 'Intermediate',
      subfield: 'dependent-co-arising',
      topic: 'Consciousness Named After Its Fuel',
      sourceAnchor: 'MN 38 (Mahātaṇhāsaṅkhaya Sutta)',
      stem: 'In MN 38, why does the Buddha reprimand the monk Sāti for claiming "this very same consciousness (viññāṇa) runs on and fares through saṃsāra, not another"?',
      options: [
        'Because the Buddha rejected rebirth entirely as a brahmanical myth',
        'Because consciousness is dependently arisen—named after the specific sense-condition through which it arises, just as fire is named after its fuel (wood-fire, grass-fire, dung-fire)—so no unchanging witness-consciousness transmigrates',
        'Because Sāti thought consciousness was conditioned by eye and form rather than eternal',
        'Because only material earth, water, fire, and air transmigrate unchanged across lifetimes',
      ],
      correctIndex: 1,
      correctExplanation:
        'Sāti held that *viññāṇa* acts as an immutable transmigrating subject experiencing karmic results (*tadevidaṃ viññāṇaṃ sandhāvati saṃsarati anaññaṃ*). The Buddha refutes this by showing *viññāṇa* arises solely in dependence on sense organs and objects, like fire named *kaṭṭhaggi* (wood-fire) or *tiṇaggi* (grass-fire) depending on what burns.',
      teachingTakeaway:
        'MN 38 confirms rebirth without a soul: continuity is a causal flame passing from fuel to fuel, never an invariant spark-thing.',
      distractorAnalysis: {
        0: {
          trapName: 'Secular-Rebirth-Denial Anachronism',
          whyTempting: 'Some modern readers mistakenly assume refuting a soul means rejecting rebirth.',
          refutation: 'Later in MN 38 itself, the Buddha outlines conception via *gandhabba* (the stream of consciousness descending into the womb) along with parents’ union and fertile season.',
        },
        2: {
          trapName: 'Inverted-Position Trap',
          whyTempting: 'Reverses who argued what in MN 38.',
          refutation: 'The *Buddha* argued consciousness is conditioned by eye and form; Sāti denied that and made it an invariant entity.',
        },
        3: {
          trapName: 'Pakudha-Eternalism Confusion',
          whyTempting: 'Pakudha Kaccāyana in DN 2 taught seven uncreated eternal substances.',
          refutation: 'The Buddha explicitly rejects permanent material elements as transmigrating selves.',
        },
      },
    },
    {
      id: 'bn-q043',
      number: 43,
      tier: 'Intermediate',
      subfield: 'ayatanas-dhatus',
      topic: 'Eighteen Elements (Aṭṭhārasa Dhātuyo)',
      sourceAnchor: 'MN 115 (Bahudhātuka Sutta)',
      stem: 'How do the eighteen elements (aṭṭhārasa dhātuyo) of MN 115 expand upon the twelve sense spheres (dvādasāyatanāni)?',
      options: [
        'They add the six meditative jhāna absorptions to the twelve sense bases',
        'They pair the six internal sense bases and six external object fields with the six corresponding sensory consciousnesses (cakkhu-viññāṇa through mano-viññāṇa)',
        'They replace the mind-organ (mano) with six cosmic creator deities',
        'They subtract the physical sense organs and retain only mental concepts',
      ],
      correctIndex: 1,
      correctExplanation:
        'In MN 115, the 18 *dhātus* are formed systematically by adding the six resultant sense-consciousnesses (eye-, ear-, nose-, tongue-, body-, and mind-consciousness) to the 6 internal *āyatanas* and 6 external *āyatanas* (6 + 6 + 6 = 18).',
      teachingTakeaway:
        'Whereas *āyatanas* highlight the twelve "doors and fields," *dhātus* explicitly display the six cognitive events (*viññāṇa*) triggered when door meets field.',
      distractorAnalysis: {
        0: {
          trapName: 'Jhāna-Addition Guess',
          whyTempting: 'Six meditative states might plausibly sound like 6 added items.',
          refutation: 'MN 115 explicitly enumerates 6 sense organs + 6 sense objects + 6 sense consciousnesses.',
        },
        2: {
          trapName: 'Polytheistic Insertion',
          whyTempting: 'Tests basic knowledge of Buddhist non-theism.',
          refutation: 'The eighteen *dhātus* are wholly non-theistic analytical factors.',
        },
        3: {
          trapName: 'Idealist Reduction Error',
          whyTempting: 'Sounds like later Yogācāra mind-only readings.',
          refutation: 'Early Nikāya *dhātu* taxonomy explicitly retains all five physical sense bases and their material objects.',
        },
      },
    },
    {
      id: 'bn-q044',
      number: 44,
      tier: 'Expert',
      subfield: 'ayatanas-dhatus',
      topic: 'Consciousness Unestablished (Appatiṭṭhita Viññāṇa)',
      sourceAnchor: 'SN 12.64 (Atthirāga Sutta); SN 22.53; SN 35.117',
      stem: 'When passion (rāga) toward the four nutriments or five aggregates is abandoned, what does the Nikāya metaphor of "consciousness unestablished" (appatiṭṭhita viññāṇa) indicate?',
      options: [
        'An eternal substratum-consciousness floating peacefully in cosmic space forever',
        'That consciousness finds no foothold/landing-site of craving to fuel renewed becoming and rebirth',
        'That an enlightened person loses the ability to recognize faces or speak coherent sentences',
        'That consciousness splits into eighteen independent souls upon liberation',
      ],
      correctIndex: 1,
      correctExplanation:
        'In SN 12.64 (the Sunbeam simile: a sunbeam entering an eastern window lands only if there is a western wall; without any wall/earth/water, it remains "unestablished") and SN 22.53, "unestablished consciousness" (*appatiṭṭhita viññāṇa*) means consciousness no longer takes root (*patiṭṭhā*) in form, feeling, perception, or formations through lust and delight, ending rebirth and suffering.',
      teachingTakeaway:
        '*Appatiṭṭhita viññāṇa* is NOT a permanent Absolute Consciousness; in SN 22.53 it is explicitly paired with *anabhisaṅkhacca vimutta*—non-constructing, cooled, and un-reborn.',
      distractorAnalysis: {
        0: {
          trapName: 'Cosmic-Witness Reification',
          whyTempting: 'Some modern non-dual interpreters read "unestablished consciousness" as eternal pure awareness.',
          refutation: 'In SN 22.53–54 and SN 12.64, the sutta explicitly connects "unestablished" with ceasing to grow (*avirūḷha*) and attaining nibbāna without future rebirth—not becoming an eternal cosmic witness.',
        },
        2: {
          trapName: 'Cognitive-Incapacity Misread',
          whyTempting: 'Assumes "unestablished" means brain-fog or blank dissociation.',
          refutation: 'Arahants teach fluently for decades; "unestablished" refers specifically to karmic-rebirth footing through *rāga*.',
        },
        3: {
          trapName: 'Pluralist-Soul Invention',
          whyTempting: 'Plays on the 18 *dhātus*.',
          refutation: 'Unfounded anywhere in the canon.',
        },
      },
    },
    {
      id: 'bn-q045',
      number: 45,
      tier: 'Advanced',
      subfield: 'avyakata-middle-way',
      topic: 'Khemā’s Ocean Simile',
      sourceAnchor: 'SN 44.1 (Khemā Sutta)',
      stem: 'In SN 44.1, when King Pasenadi asks the bhikkhunī Khemā whether the Tathāgata exists after death, how does her simile of measuring the great ocean resolve the question?',
      options: [
        'It proves the Tathāgata dissolves like a drop into an eternal Cosmic Ocean-God',
        'Just as no one can count the buckets of water in the great ocean, once the five aggregates by which one might designate a Tathāgata are abandoned at the root, the Tathāgata is "deep, immeasurable, hard to fathom" beyond existence/non-existence predicates',
        'It proves only women monastics can calculate the finite dimensions of saṃsāra',
        'It invites Pasenadi to speculate eternally because mystery is itself the highest goal',
      ],
      correctIndex: 1,
      correctExplanation:
        'Bhikkhunī Khemā first shows Pasenadi that counting grains of sand on the Ganges or buckets in the ocean is impossible. She then explains that the Tathāgata has severed the very *rūpa, vedanā, saññā, saṅkhārā,* and *viññāṇa* through which one tries to describe or define him; freed from aggregate-reckoning (*rūpasaṅkhāvimutto* etc.), he is deep and unfathomable—rendering all four post-mortem predicates inapplicable.',
      teachingTakeaway:
        'The ocean simile illustrates *loss of conceptual yardsticks* (*saṅkhāvimutta*), not mystical absorption into a cosmic Brahmā-ocean.',
      distractorAnalysis: {
        0: {
          trapName: 'Vedāntic Drop-into-Ocean Cliché',
          whyTempting: 'Upaniṣadic/Advaita metaphors famously depict rivers merging into the ocean.',
          refutation: 'Khemā uses the ocean explicitly for *uncountability* (paralleling Ganges sand-grains), and grounds the argument in aggregate-freedom (*rūpasaṅkhāvimutto*), not a Supreme Ocean-Self.',
        },
        2: {
          trapName: 'Distractor Non-Sequitur',
          whyTempting: 'Highlights Khemā’s prominent status as foremost wise bhikkhunī.',
          refutation: 'Her reasoning replicates the exact Buddha-Vacchagotta argument of MN 72.',
        },
        3: {
          trapName: 'Romantic-Mystery Trap',
          whyTempting: 'Mysticism fans love leaving questions in poetic wonder.',
          refutation: 'Khemā immediately shuts down speculation by citing exact cessation of aggregate-clinging.',
        },
      },
    },
    {
      id: 'bn-q046',
      number: 46,
      tier: 'Advanced',
      subfield: 'avyakata-middle-way',
      topic: '62 Views of the Brahmajāla Sutta',
      sourceAnchor: 'DN 1 (Brahmajāla Sutta)',
      stem: 'What unified diagnosis does the Buddha pronounce over all sixty-two speculative philosophical views (eternalism, partial eternalism, finitism, eel-wriggling, annihilationism, etc.) in the Brahmajāla Sutta (DN 1)?',
      options: [
        'Each of the 62 views is partially valid and should be synthesized into one grand metaphysics',
        'All 62 views arise conditioned by sensory contact (phassa) and feeling (vedanā) among those who still harbor craving (taṇhā), trapping proponents in the "net" of views',
        'Only eternalism and partial eternalism are true, while the remaining sixty are heresies',
        'All 62 views were revealed directly by Brahmā to test monastic memorization',
      ],
      correctIndex: 1,
      correctExplanation:
        'In DN 1’s concluding refrain, the Buddha explains that whatever ascetics or brahmins assert any of the 62 views do so *solely conditioned by contact* (*phassapaccayā*), which conditions feeling (*vedanā*), which in turn fuels craving (*taṇhā*) and agitation. Knowing the origin, cessation, gratification, danger, and escape from contact frees the Tathāgata completely from the net.',
      teachingTakeaway:
        'DN 1 does not debate 62 metaphysical theories one by one on their own speculative terms; it exposes their common psychological root in *phassa → vedanā → taṇhā*.',
      distractorAnalysis: {
        0: {
          trapName: 'Syncretic-Synthesis Fallacy',
          whyTempting: 'Modern readers often prefer eclectic "all paths hold a piece of the puzzle" approaches.',
          refutation: 'DN 1 calls all 62 views a *net* (*jāla*) trapping wanderers in suffering.',
        },
        2: {
          trapName: 'Eternalist Privilege Error',
          whyTempting: 'Eternalism looks morally respectable next to materialism.',
          refutation: 'DN 1 explicitly groups eternalism (*sassatavāda*) inside the exact same *phassa*-conditioned net as annihilationism.',
        },
        3: {
          trapName: 'Theistic Origin Invention',
          whyTempting: 'The title *Brahmajāla* contains the word *Brahmā*.',
          refutation: '*Brahmajāla* ("Net of Excellence / Supreme Net") is one of several titles the Buddha gives the discourse itself, not a gift from the deity Brahmā.',
        },
      },
    },
    {
      id: 'bn-q047',
      number: 47,
      tier: 'Intermediate',
      subfield: 'buddhavacana-mahapadesa',
      topic: 'The Buddha as Vibhajjavādin',
      sourceAnchor: 'MN 99 (Subha Sutta); AN 4.42 (Pañhabyākaraṇa Sutta)',
      stem: 'In MN 99 (Subha Sutta), why does the Buddha declare himself to be a "vibhajjavādin" rather than an "ekaṃsavādin" when asked whether householders or renunciates succeed in the true path?',
      options: [
        'Because he refused to ever give a direct "yes" or "no" answer on any ethical or doctrinal topic',
        'Because he distinguishes (vibhajja) between wrong practice and right practice regardless of whether a person is a householder or a monastic, rather than making an unqualified blanket verdict',
        'Because he belonged to the later Sri Lankan Theravāda sect during his lifetime',
        'Because only lay householders can practice the Eightfold Path effectively',
      ],
      correctIndex: 1,
      correctExplanation:
        'In MN 99, asked whether a householder or a wanderer accomplishes the right method, the Buddha replies: "I am an analyst (*vibhajjavādo*), not one who speaks one-sidedly (*na ekaṃsavādo*)"—praising right practice (*sammāpaṭipadaṃ*) and censuring wrong practice (*micchāpaṭipadaṃ*) in *either* lifestyle. This also aligns with AN 4.42’s fourfold typology of answering questions (categorical, analytical/distinguishing, counter-questioning, setting aside).',
      teachingTakeaway:
        '*Vibhajjavāda* ("doctrine of analysis/distinction") begins as a canonical methodological stance of the Buddha before becoming a sectarian name centuries later.',
      distractorAnalysis: {
        0: {
          trapName: 'Universal-Evasion Confabulation',
          whyTempting: 'Conflates *vibhajjavāda* with *amarāvikkhepa* ("eel-wriggling" skepticism in DN 1).',
          refutation: 'AN 4.42 explicitly states some questions *do* receive categorical answers (*ekaṃsabyākaraṇīya*, e.g., the Four Noble Truths), while others require analytical distinction (*vibhajjabyākaraṇīya*).',
        },
        2: {
          trapName: 'Sectarian Retrojection',
          whyTempting: 'Third Council Theravādins later adopted *Vibhajjavādin* as a school identifier.',
          refutation: 'MN 99 uses *vibhajjavāda* descriptively for the Buddha’s own analytical method long before post-Aśokan sectarian splits.',
        },
        3: {
          trapName: 'Lay-Supremacy Inversion',
          whyTempting: 'Overcorrects against monastic bias.',
          refutation: 'MN 99 balances both: right conduct is praised in either role, though full renunciation remains structurally advantageous for the highest path.',
        },
      },
    },
    {
      id: 'bn-q048',
      number: 48,
      tier: 'Expert',
      subfield: 'dependent-co-arising',
      topic: 'Middle Way on the Origin of Dukkha',
      sourceAnchor: 'SN 12.17 (Acelakassapa Sutta)',
      stem: 'When the naked ascetic Kassapa asks in SN 12.17 whether suffering is self-made (sayaṃkata), other-made (paraṅkata), both, or arisen fortuitously without cause (adhiccasamuppanna), why does the Buddha reject all four?',
      options: [
        'Because suffering does not actually occur to anyone at any time',
        'Because "self-made" implies eternalism (same entity acts and reaps), "other-made" implies annihilationism (one acts, a wholly separate entity suffers), and "fortuitous" denies causal conditionality',
        'Because Kassapa failed to ask about the twelve zodiac causes first',
        'Because only external deities inflict suffering as punishment for ritual omissions',
      ],
      correctIndex: 1,
      correctExplanation:
        'In SN 12.17, the Buddha explains that saying "the very same one acts and experiences the result" (*sayaṃkataṃ*) veers into eternalism (*sassata*), while saying "one acts and another experiences" (*paraṅkataṃ*) veers into annihilationism (*uccheda*); rejecting both (and their conjunction or causeless chance), he teaches by the middle (*majjhena*): *paṭiccasamuppāda*.',
      teachingTakeaway:
        'Notice how *sayaṃkata* vs. *paraṅkata* maps directly onto *sassata* vs. *uccheda*—showing why dependent co-arising dissolves both.',
      distractorAnalysis: {
        0: {
          trapName: 'Illusionist Denial',
          whyTempting: 'Misreads rejecting all four theories as denying the phenomenon of suffering.',
          refutation: 'The Buddha explicitly affirms to Kassapa that *dukkha* is real—while rejecting the four essentialist/random causal theories.',
        },
        2: {
          trapName: 'Astronomical Distractor',
          whyTempting: 'None—pure foil.',
          refutation: 'Zodiac determinism plays no role in SN 12.17.',
        },
        3: {
          trapName: 'Theistic-Retribution Trap',
          whyTempting: 'Represents the *paraṅkata* ("other-made") extreme.',
          refutation: 'That is literally one of the four views the Buddha rejects in SN 12.17 and AN 3.61.',
        },
      },
    },
    {
      id: 'bn-q049',
      number: 49,
      tier: 'Basic',
      subfield: 'four-noble-truths',
      topic: 'Fourfold Clinging (Upādāna)',
      sourceAnchor: 'SN 12.2 (Vibhaṅga Sutta); MN 11',
      stem: 'Which list correctly gives the four forms of clinging (upādāna) defined in SN 12.2 and MN 11?',
      options: [
        'Clinging to sense-pleasures (kāma), views (diṭṭhi), rules and vows (sīlabbata), and a doctrine of self (attavāda)',
        'Clinging to earth, water, fire, and air',
        'Clinging to birth, aging, sickness, and death',
        'Clinging to Sutta, Vinaya, Abhidhamma, and Commentaries',
      ],
      correctIndex: 0,
      correctExplanation:
        'SN 12.2 and MN 11 consistently enumerate four *upādānas*: *kāmupādāna* (sensual clinging), *diṭṭhupādāna* (clinging to speculative views), *sīlabbatupādāna* (clinging to ritualistic observances/vows as inherently purifying), and *attavādupādāna* (clinging to a theory of self).',
      teachingTakeaway:
        'Notice that three of the four *upādānas* are cognitive/ideological (*diṭṭhi, sīlabbata, attavāda*): clinging is intellectual and existential, not merely sensual.',
      distractorAnalysis: {
        1: {
          trapName: 'Great Elements Substitution',
          whyTempting: 'A famous fourfold Buddhist list.',
          refutation: 'Those are the four *mahābhūtas*, not the four *upādānas*.',
        },
        2: {
          trapName: 'Four Sights / Suffering List',
          whyTempting: 'Those four mark the classical list of physical suffering in SN 56.11.',
          refutation: 'They are manifestations of *dukkha*, not the four modes of *upādāna*.',
        },
        3: {
          trapName: 'Textual Corpus List',
          whyTempting: 'Four categories of Buddhist literature.',
          refutation: 'Anachronistic and unrelated to the 9th *nidāna* (*upādāna*).',
        },
      },
    },
    {
      id: 'bn-q050',
      number: 50,
      tier: 'Expert',
      subfield: 'buddhavacana-mahapadesa',
      topic: 'Equivalence of Seeing Dhamma and Seeing Dependent Co-Arising',
      sourceAnchor: 'MN 28 (Mahāhatthipadopama Sutta)',
      stem: 'Which famous equivalence—attributed directly to the Buddha by Sāriputta in the Mahāhatthipadopama Sutta (MN 28)—anchors the centrality of paṭiccasamuppāda in early Buddhism?',
      options: [
        '"Whoever sees the physical body of the Buddha sees eternal Nirvāṇa"',
        '"Whoever sees dependent co-arising sees the Dhamma; whoever sees the Dhamma sees dependent co-arising"',
        '"Whoever memorizes all five Nikāyas in Pāli attains stream-entry automatically"',
        '"Whoever abandons ethics sees the absolute emptiness beyond causation"',
      ],
      correctIndex: 1,
      correctExplanation:
        'In MN 28, Sāriputta quotes the Buddha’s programmatic statement: *"Yo paṭiccasamuppādaṃ passati so dhammaṃ passati; yo dhammaṃ passati so paṭiccasamuppādaṃ passati."* Immediately afterward, Sāriputta adds that the five *upādānakkhandhas* are themselves dependently co-arisen (*paṭiccasamuppannā*).',
      teachingTakeaway:
        'For early Buddhism, *Dhamma* is not an arbitrary set of commandments or a hidden deity—seeing *Dhamma* is literally seeing conditional interdependence (*paṭiccasamuppāda*).',
      distractorAnalysis: {
        0: {
          trapName: 'Vakkali-Distortion Trap',
          whyTempting: 'Echoes SN 22.87 (*Vakkali Sutta*), *"yo dhammaṃ passati so maṃ passati"*, but twists it into physical body worship.',
          refutation: 'In SN 22.87 the Buddha rebukes Vakkali for gazing at his "foul physical body," stating seeing Dhamma = seeing him—the exact opposite of physical body worship.',
        },
        2: {
          trapName: 'Scholastic-Automaticity Myth',
          whyTempting: 'Honors oral *bhāṇaka* memorization.',
          refutation: 'MN 28 connects seeing Dhamma with direct insight into *paṭiccasamuppāda* and abandoning desire-and-lust, never rote memorization.',
        },
        3: {
          trapName: 'Antinomian Misreading',
          whyTempting: 'Caricatures later non-dual antinomian tropes.',
          refutation: 'Directly incompatible with Nikāya emphasis on *sīla* and conditional accountability.',
        },
      },
    },
  ],
};

export default buddhavacanaNikayasSuite;
