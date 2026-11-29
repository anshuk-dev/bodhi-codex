import type { PhilosophySuite } from '../../types/philosophy.ts';

const suite: PhilosophySuite = {
  id: 'sarvastivada-vaibhasika',
  code: '07',
  title: 'Sarvāstivāda–Vaibhāṣika Realism',
  subtitle: 'Pan-Temporal Existence (Sarvam Asti), 75 Dharmas, Prāpti & Simultaneous Causation',
  group: 'Sectarianism & Abhidharma',
  guideWords: 'SARVAM ASTI — SVABHĀVA',
  summary:
    'The Sarvāstivāda–Vaibhāṣika tradition represents the most systematically developed realist ontology in classical Indian Buddhism, forged in Mathurā, Gandhāra, and Kaśmīra between the third century BCE and the fifth century CE. Grounded in the seven-text Ṣaṭpādābhidharma corpus—culminating in Kātyāyanīputra’s Jñānaprasthāna and its monumental Kaśmīra commentary, the Abhidharmamahāvibhāṣā—the school defends pan-temporal realism (sarvam asti): past, present, and future dharmas all exist substantially as ultimate reals (dravya-sat) possessing immutable intrinsic natures (svabhāva). To explain how dharmas appear, act, and pass away without slipping into eternalism, Vaibhāṣika masters distinguish timeless svabhāva from momentary causal efficacy (kāritra), systematizing seventy-five irreducible dharmas—including fourteen mind-disjoined conditioning forces (cittaviprayukta-saṃskāra) such as acquisition (prāpti), four production-decay marks, and three unconditioned realities (ākāśa, pratisaṃkhyā-nirodha, apratisaṃkhyā-nirodha). Its causal architecture of six causes (ṣaḍ-hetu), including simultaneous co-existent causation (sahabhū-hetu), four conditions (catvāraḥ pratyayāḥ), partless atomic realism (paramāṇu), and direct perceptual realism set the dialectical stage for Vasubandhu’s Sautrāntika critique in the Abhidharmakośabhāṣya and Saṃghabhadra’s formidable neo-orthodox counter-defense in the Nyāyānusāra.',
  primarySources: [
    'Kātyāyanīputra, Jñānaprasthāna (Apidamo fazhi lun, T 1544)',
    'Five Hundred Arhats / Kaśmīra Council, Abhidharmamahāvibhāṣā (Apidamo dapiposha lun, T 1545)',
    'Devaśarman, Vijñānakāya (Apidamo shishen zu lun, T 1539)',
    'Vasumitra, Prakaraṇapāda (Apidamo pinlei zu lun, T 1542)',
    'Śāriputra / Mahākauṣṭhila (attr.), Saṅgītiparyāya (Apidamo jiyimen zu lun, T 1536)',
    'Maudgalyāyana / Śāriputra (attr.), Dharmaskandha (Apidamo fayun zu lun, T 1537)',
    'Maudgalyāyana (attr.), Prajñaptiśāstra (Shishe lun, T 1538)',
    'Vasumitra / Pūrṇa (attr.), Dhātukāya (Apidamo jieshen zu lun, T 1540)',
    'Dharmaśrī (Dharmaśreṣṭhin), Abhidharmahṛdaya (Apitan xin lun, T 1550)',
    'Dharmatrāta, Saṃyuktābhidharmahṛdaya (Za apitan xin lun, T 1552)',
    'Vasubandhu, Abhidharmakośakārikā & Abhidharmakośabhāṣya (Pradhan ed., T 1558)',
    'Saṃghabhadra, Abhidharmanyāyānusāra (Apidamo shun zhengli lun, T 1562)',
  ],
  etymologyLexicon: [
    {
      term: 'Sarvāstivāda',
      transliteration: 'सर्वास्तिवाद (Skt.) / Sabbatthivāda (Pāli)',
      tradition: 'Kaśmīra–Gandhāra Mainstream Abhidharma',
      meaning: 'The doctrine (vāda) asserting that all [dharmas across the three times] exist (sarvam asti / sarvadā asti).',
      source: 'Vijñānakāya (T 1539); Abhidharmakośabhāṣya V.25',
      contrastTerm: 'Vibhajyavāda / Sautrāntika Presentism',
      teachingCue: 'Clarify immediately that sarvam asti does NOT mean composite objects (chariots, pots) exist forever—only ultimate dharmas exist across all three times.',
    },
    {
      term: 'Vaibhāṣika',
      transliteration: 'वैभाषिक (Skt.) / 毘婆沙師 (Ch.)',
      tradition: 'Kaśmīra Orthodox Sarvāstivāda',
      meaning: 'Adherents of the Vibhāṣā—specifically the Great Commentary (Abhidharmamahāvibhāṣā) compiled in Kaśmīra.',
      source: 'Abhidharmakośabhāṣya I.3–4; Nyāyānusāra (T 1562)',
      contrastTerm: 'Dārṣṭāntika / Sautrāntika / Pāścātya',
      teachingCue: 'All Vaibhāṣikas are Sarvāstivādins, but not all Sarvāstivādins (such as Gandhāran Westerners or early Dārṣṭāntikas) accept every Kaśmīra Vaibhāṣika dogma.',
    },
    {
      term: 'Svabhāva',
      transliteration: 'स्वभाव (Skt.) / Sabhāva (Pāli)',
      tradition: 'Sarvāstivāda Ontology',
      meaning: 'Intrinsic nature or self-essence by which an ultimate dharma bears its own unique defining mark (svalakṣaṇa-dhāraṇāt dharmaḥ) independently of conceptual imputation.',
      source: 'Abhidharmamahāvibhāṣā (T 1545); Abhidharmakośabhāṣya I.2b, V.25',
      contrastTerm: 'Prajñapti-sat (conceptual construct) / Śūnyatā (Nāgārjuna)',
      teachingCue: 'In Sarvāstivāda, svabhāva is primarily an individuating, irreducible essence—not necessarily uncaused independence (though Nāgārjuna later conflates the two to launch his critique).',
    },
    {
      term: 'Kāritra',
      transliteration: 'कारित्र (Skt.) / 作用 (Ch. zuòyòng)',
      tradition: 'Vasumitra–Vaibhāṣika Temporality',
      meaning: 'Causal activity or temporal efficacy—specifically, in Saṃghabhadra’s precision, the capacity of a conditioned dharma to project (ākṣepa) its own fruit, defining the present moment.',
      source: 'Abhidharmakośabhāṣya V.26; Nyāyānusāra (T 1562, ch. 52)',
      contrastTerm: 'Dravya / Svabhāva (timeless essence) and Sāmarthya (capacity)',
      teachingCue: 'Presentness equals exercising kāritra; pastness equals having ceased exercising kāritra; futurity equals not yet exercising kāritra.',
    },
    {
      term: 'Dravya-sat',
      transliteration: 'द्रव्यसत् (Skt.) / 實有 (Ch. shíyǒu)',
      tradition: 'Vaibhāṣika Mereology & Ontology',
      meaning: 'Substantially or ultimately existent—an irreducible entity whose cognition does not vanish when broken or mentally analyzed.',
      source: 'Abhidharmakośabhāṣya VI.4',
      contrastTerm: 'Prajñapti-sat (nominal/conventional existence)',
      teachingCue: 'Use Vasubandhu’s water-and-pot diagnostic test: break a pot or mentally dissect water into color-smell-taste-touch; if the notion dissolves, it is prajñapti-sat, not dravya-sat.',
    },
    {
      term: 'Cittaviprayukta-saṃskāra',
      transliteration: 'चित्तविप्रयुक्तसंस्कार (Skt.) / 心不相應行 (Ch.)',
      tradition: 'Sarvāstivāda Dharma Taxonomy',
      meaning: 'Conditioned forces disjoined from mind—neither material (rūpa) nor conscious/mental (citta/caitta), yet reckoned as real dravya-dharmas.',
      source: 'Prakaraṇapāda (T 1542); Abhidharmakośabhāṣya II.35–47',
      contrastTerm: 'Cittasamprayukta-saṃskāra (associated mental factors)',
      teachingCue: 'This third conditioned category (14 dharmas like prāpti, jāti, nāma-kāya) is the primary ontological battleground between Vaibhāṣika realism and Sautrāntika nominalism.',
    },
    {
      term: 'Prāpti',
      transliteration: 'प्राप्ति (Skt.) / 得 (Ch. dé)',
      tradition: 'Vaibhāṣika Soteriology & Personal Continuity',
      meaning: 'Acquisition or possession—a real disjoined dharma that binds a latent or unmanifest dharma (such as an underlying defilement or an attained unconditioned cessation) to a specific personal continuum (santāna).',
      source: 'Abhidharmakośabhāṣya II.36–40; Nyāyānusāra (T 1562)',
      contrastTerm: 'Aprāpti (non-acquisition) / Bīja (Sautrāntika seed)',
      teachingCue: 'Ask: If a monk enters a wholesome mind, where did his latent defilements go? Vaibhāṣikas refuse to say they are in the wholesome mind, so they posit prāpti as the metaphysical tether.',
    },
    {
      term: 'Avijñapti-rūpa',
      transliteration: 'अविज्ञप्तिरूप (Skt.) / 無表色 (Ch. wúbiǎosè)',
      tradition: 'Sarvāstivāda Moral & Material Theory',
      meaning: 'Unmanifest matter—an imperceptible physical-moral dharma produced by intense bodily or vocal action (or vows/samādhi) that persists independently of subsequent mental states.',
      source: 'Abhidharmakośabhāṣya I.11, IV.4–12; Nyāyānusāra',
      contrastTerm: 'Vijñapti-rūpa (manifest bodily/vocal action) & Cetanā (Theravāda/Sautrāntika volition)',
      teachingCue: 'Explain avijñapti-rūpa as the Vaibhāṣika physicalist alternative to mental seeds: a moral vow endures as subtle matter even during sleep or distraction.',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Foundational Ontology, Textual Lineage & the 75-Dharma Inventory',
      competency:
        'Distinguish dravya-sat from prajñapti-sat, recite the fivefold architecture of the 75 dharmas (11 rūpa, 1 citta, 46 caitta, 14 viprayukta-saṃskāra, 3 asaṃskṛta), identify the seven canonical Ṣaṭpādābhidharma texts, and state the core meaning of sarvam asti.',
      diagnosticCheck:
        'Can you explain why a chariot or pot is prajñapti-sat whereas a color-dharma or feeling-dharma is dravya-sat, and name the three asaṃskṛta dharmas?',
    },
    {
      tier: 'Intermediate',
      focus: 'Four Arguments for Sarvam Asti, Four Masters on Time & Basic Causation',
      competency:
        'Reconstruct the four Vaibhāṣika arguments for the existence of past and future dharmas, compare the four temporal theories (Dharmatrāta, Ghoṣaka, Vasumitra, Buddhadeva), and map the six causes (ṣaḍ-hetu) to the four conditions (catvāraḥ pratyayāḥ) and five fruits.',
      diagnosticCheck:
        'Why does Vaibhāṣika orthodoxy endorse Vasumitra’s avasthānyathātva over Dharmatrāta’s bhāvānyathātva, and why must sahabhū-hetu involve simultaneous co-arising?',
    },
    {
      tier: 'Advanced',
      focus: 'Viprayukta-saṃskāras, Paramāṇu Realism & Direct Perception',
      competency:
        'Analyze the soteriological necessity of prāpti, aprāpti, and the four saṃskṛta-lakṣaṇas (with secondary anulakṣaṇas), evaluate the seven-atom paramāṇu non-contact model, and reconstruct Vaibhāṣika direct realism (nirākāra-pratyakṣa) against Sautrāntika representationalism.',
      diagnosticCheck:
        'How does the Vaibhāṣika avoid an infinite regress in jāti-jāti (secondary origination), and why do past/future objects pose an epistemological puzzle for direct perception?',
    },
    {
      tier: 'Expert',
      focus: 'Saṃghabhadra’s Nyāyānusāra & Intra-Abhidharma Dialectics',
      competency:
        'Dissect Saṃghabhadra’s technical distinction between kāritra (projecting a fruit) and sāmarthya (cooperative capacity), defend prāpti and avijñapti-rūpa against Vasubandhu’s Kośabhāṣya and Śrīlāta’s anudhātu/bīja models, and adjudicate Kaśmīra vs. Gandhāra Pāścātya divergences.',
      diagnosticCheck:
        'How does Saṃghabhadra refute Vasubandhu’s objection that kāritra itself would require a second kāritra to enter the present?',
    },
  ],
  coreConcepts: [
    {
      id: 'dravya-vs-prajnapti',
      name: 'Dravya-sat vs. Prajñapti-sat (Twofold Existence)',
      tier: 'Basic',
      subfield: 'seventy-five-dharmas',
      definition:
        'The foundational Vaibhāṣika ontological distinction between substantial existence (dravya-sat)—irreducible ultimate dharmas possessing their own intrinsic nature (svabhāva)—and conceptual/nominal existence (prajñapti-sat), which depends on aggregation or mental designation.',
      intuitiveAnalogy:
        'A clay pitcher and milk are prajñapti-sat: smash the pitcher into shards or chemically isolate milk’s color, odor, taste, and tangibility, and the idea of "pitcher" or "milk" vanishes. By contrast, an irreducible color-patch or sensation cannot be decomposed further without remaining what it is—it is dravya-sat.',
      mechanism:
        'According to Abhidharmakośabhāṣya VI.4, whatever loses its identity upon physical breaking (bheda) or mental analysis (buddhyā apoha) exists merely conventionally (saṃvṛti-sat / prajñapti-sat); whatever retains its own cognition even after physical and analytical decomposition exists ultimately (paramārtha-sat / dravya-sat).',
      nuanceAndEdgeCases:
        'Vaibhāṣikas admit that conventional truths are not sheer illusions (atyanta-asat) like a hare’s horn—they are grounded in real dravyas—yet only the 75 dharmas count as true ontological primitives. Later Saṃghabhadra refines this by distinguishing prajñapti grounded directly in dravyas (e.g., composite pots) from mere nominalisms devoid of dravya referent (e.g., pudgala).',
      argueAndTeachPlaybook:
        'Teach using Vasubandhu’s water/pitcher test first; then challenge students to test "the self (pudgala)" and "time (kāla)" against the criterion—both dissolve into skandhas and conditioned dharmas.',
      linkedConceptIds: ['svabhava-svalaksana', 'paramanu-atomism', 'seventy-five-dharmas-system'],
      linkedSuiteIds: ['early-sectarianism', 'sautrantika-critique', 'analytic-buddhist-philosophy'],
      primarySource: 'Abhidharmakośabhāṣya VI.4; Abhidharmamahāvibhāṣā ch. 9',
      recallAnchor: 'If breaking or mental dissection erases it → prajñapti-sat; if it resists both → dravya-sat.',
    },
    {
      id: 'seventy-five-dharmas-system',
      name: 'The 75-Dharma Taxonomy (Pañcavastuka Architecture)',
      tier: 'Basic',
      subfield: 'seventy-five-dharmas',
      definition:
        'The canonical Sarvāstivāda inventory of all ultimate reals organized into five foundational categories (pañca-vastūni): 11 rūpa (matter), 1 citta (mind), 46 caitta (mental factors), 14 cittaviprayukta-saṃskāra (disjoined conditioning forces), and 3 asaṃskṛta (unconditioned dharmas).',
      intuitiveAnalogy:
        'Think of the 75 dharmas as the periodic table of Sarvāstivāda reality: every macro-event—from perceiving a blue lotus to attaining Nirvāṇa—is a specific lawful combination drawn strictly from these 75 elemental types.',
      mechanism:
        'Evolving from the Pañcavastuka section of Vasumitra’s Prakaraṇapāda and systematized in the Abhidharmahṛdaya and Abhidharmakośa, the fivefold scheme reorganizes the earlier sūtra taxonomies (5 skandhas, 12 āyatanas, 18 dhātus) into an ontological classification that accommodates unconditioned dharmas (excluded from the skandhas) and non-mental, non-material forces (viprayukta-saṃskāras).',
      nuanceAndEdgeCases:
        'Theravāda Abhidhamma lists 82 paramattha dhammas (1 citta, 52 cetasika, 28 rūpa, 1 nibbāna) and rejects both the 14 viprayukta-saṃskāras and ākāśa/apratisaṃkhyā-nirodha as unconditioned reals. Also note internal Sarvāstivāda shifts: early Prakaraṇapāda lists fewer caittas/viprayuktas before the 46/14 standardization.',
      argueAndTeachPlaybook:
        'Contrast the 75-dharma table directly with Theravāda’s 82-dhamma table: highlight what Sarvāstivāda adds (14 viprayuktas, avijñapti-rūpa, 2 extra asaṃskṛtas) and why.',
      linkedConceptIds: ['dravya-vs-prajnapti', 'prapti-and-aprapti', 'three-asamskrtas'],
      linkedSuiteIds: ['theravada-abhidhamma', 'yogacara-cittamatra'],
      primarySource: 'Vasumitra, Prakaraṇapāda (T 1542); Abhidharmakośabhāṣya I–II',
      recallAnchor: '11 Rūpa + 1 Citta + 46 Caitta + 14 Viprayukta + 3 Asaṃskṛta = 75 Dharmas.',
    },
    {
      id: 'svabhava-svalaksana',
      name: 'Svabhāva & Svalakṣaṇa (Intrinsic Nature and Unique Mark)',
      tier: 'Basic',
      subfield: 'seventy-five-dharmas',
      definition:
        'Each ultimate dharma possesses a constant, irreducible intrinsic nature (svabhāva) manifested as its unique defining characteristic (svalakṣaṇa)—e.g., resistance/solidity (kharalakṣaṇa) for earth, or cognition (vijñapti) for consciousness.',
      intuitiveAnalogy:
        'Just as elemental gold remains gold whether unmined, cast as a coin, or melted back down, fire-element retains its heat-nature (uṣṇatva) whether dormant in the future, blazing in the present, or elapsed in the past.',
      mechanism:
        'Vaibhāṣikas define dharma etymologically as "that which bears its own characteristic" (svalakṣaṇa-dhāraṇāt dharmaḥ). While a dharma’s general marks (sāmānya-lakṣaṇa: impermanence, suffering, non-self, emptiness) are shared across conditioned things, its svabhāva strictly individuates its causal and phenomenological type across all three times.',
      nuanceAndEdgeCases:
        'Crucial distinction: in Sarvāstivāda, conditioned dharmas have svabhāva yet ARE dependently originated (pratītyasamutpanna)—svabhāva means "own-essence / non-reducible kind," NOT "causally independent substance." Nāgārjuna later challenges whether any dependently arisen entity can coherently possess svabhāva.',
      argueAndTeachPlaybook:
        'Always clarify the equivocation on svabhāva between Sarvāstivāda ("irreducible essence") and Madhyamaka ("independent self-existence"). Without this distinction, Nāgārjuna’s critique of Sarvāstivāda looks like a straw man or vice versa.',
      linkedConceptIds: ['sarvam-asti-four-arguments', 'dravya-vs-prajnapti'],
      linkedSuiteIds: ['nagarjuna-madhyamaka', 'prajnaparamita-mahayana'],
      primarySource: 'Abhidharmamahāvibhāṣā ch. 1, ch. 76; Abhidharmakośabhāṣya I.2b, VI.14',
      recallAnchor: 'Svalakṣaṇa-dhāraṇāt dharmaḥ: a dharma bears its own intrinsic mark across all three times.',
    },
    {
      id: 'sarvam-asti-four-arguments',
      name: 'Sarvam Asti & the Four Canonical-Rational Proofs',
      tier: 'Intermediate',
      subfield: 'sarvam-asti',
      definition:
        'The hallmark Sarvāstivāda doctrine that past, present, and future dharmas all exist in substance (sarvadā asti), defended via four classic proofs in the Vijñānakāya, Mahāvibhāṣā, and Abhidharmakośabhāṣya V.25.',
      intuitiveAnalogy:
        'A museum archive exists even when a particular painting is not currently on gallery display: moving a painting from storage (future) onto the wall (present) and into the archive (past) changes its exhibition status, not its reality.',
      mechanism:
        'The four proofs are: (1) Scriptural authority (Āgama sūtras declare: "There is past rūpa, there is future rūpa"); (2) Dual-condition cognition (consciousness arises dependent on sense-organ and object—if past/future objects did not exist, remembering the past or foreseeing the future would lack an ālambana); (3) Existence of cognitive objects (every cognition must have an existent referent, for a non-existent object cannot serve as ālambana); and (4) Moral karmic efficacy (a past deed has vanished from the present yet yields a future vipāka fruit; what produces a real effect cannot be absolute nothingness).',
      nuanceAndEdgeCases:
        'The Vibhajyavādins and Sautrāntikas reject pan-temporal realism: they read the sūtra’s "exists" idiomatically ("did exist" / "will exist"), argue that memory/inference take intentional or conceptual objects rather than real past dravyas, and explain karmic delay via an ongoing mental continuum (santati-pariṇāma-viśeṣa) or seeds (bīja).',
      argueAndTeachPlaybook:
        'Present all four proofs as an interlocking epistemological, soteriological, and scriptural defense—showing that sarvam asti was motivated by genuine puzzles in Buddhist causation and intentionality, not mere metaphysical dogmatism.',
      linkedConceptIds: ['vasumitra-avasthanyathatva', 'karitra-vs-svabhava', 'svabhava-svalaksana'],
      linkedSuiteIds: ['sautrantika-critique', 'early-sectarianism', 'theravada-abhidhamma'],
      primarySource: 'Devaśarman, Vijñānakāya ch. 1 (T 1539); Abhidharmakośabhāṣya V.25',
      recallAnchor: 'Four Proofs: (1) Sūtra word, (2) Dual-condition vijñāna, (3) No objectless cognition, (4) Past karma’s fruit.',
    },
    {
      id: 'vasumitra-avasthanyathatva',
      name: 'Vasumitra’s Avasthānyathātva (Change of Condition via Kāritra)',
      tier: 'Intermediate',
      subfield: 'four-masters-time',
      definition:
        'The orthodox Vaibhāṣika theory of temporality formulated by Vasumitra, holding that a dharma traverses future, present, and past through a change in its conditioned state (avasthā)—defined by whether it exercises causal activity (kāritra)—without altering its dravya or svabhāva.',
      intuitiveAnalogy:
        'An abacus counter (vartikā) placed in the units slot signifies one, in the hundreds slot signifies one hundred, and in the thousands slot signifies one thousand; the physical token never changes its substance, only its positional state.',
      mechanism:
        'When a dharma has not yet exercised its causal activity (kāritra), it is called future (anāgata); while exercising kāritra, it is present (pratyutpanna); once its kāritra has ceased, it is past (atīta). Thus the three times are real yet mutually distinct without transforming the dharma’s intrinsic nature (unlike Dharmatrāta’s bhāvānyathātva).',
      nuanceAndEdgeCases:
        'Vasubandhu endorses Vasumitra’s model as the best of the four Mahāvibhāṣā theories—only to dismantle it in AKBh V.26–27 by asking whether kāritra is identical to or different from the dharma’s svabhāva, and how a present dharma’s kāritra acts without falling into infinite regress or eternal presentness.',
      argueAndTeachPlaybook:
        'Compare all four masters side-by-side (Dharmatrāta/mode, Ghoṣaka/mark, Vasumitra/state-kāritra, Buddhadeva/relation) so learners see why Vasumitra alone avoids Sāṃkhya transformation and temporal conflation.',
      linkedConceptIds: ['karitra-vs-svabhava', 'sarvam-asti-four-arguments', 'samghabhadra-karitra-samarthya'],
      linkedSuiteIds: ['sautrantika-critique', 'nagarjuna-madhyamaka'],
      primarySource: 'Abhidharmamahāvibhāṣā ch. 77; Abhidharmakośabhāṣya V.25–26',
      recallAnchor: 'Vasumitra’s counter-token (vartikā): same dravya, changing avasthā determined by kāritra.',
    },
    {
      id: 'prapti-and-aprapti',
      name: 'Prāpti & Aprāpti (Acquisition and Non-Acquisition)',
      tier: 'Intermediate',
      subfield: 'viprayukta-samskaras',
      definition:
        'Two complementary cittaviprayukta-saṃskāra dharmas that respectively bind a dharma to an individual sentient continuum (santāna) or prevent its association with that continuum.',
      intuitiveAnalogy:
        'Prāpti is like an invisible magnetic tether or legal title deed linking a latent asset (an unmanifest defilement or an attained cessation) to your personal account even while your active mind is engaged in completely different business.',
      mechanism:
        'Because Vaibhāṣika denies that two mutually incompatible mental states (such as a wholesome mind and an active defilement) can coexist, nor does it posit a subconscious ālayavijñāna or bīja, it explains how a worldly person (pṛthagjana) remains bound by dormant kleśas during virtuous acts—and how an Ārya ceases to possess them—via prāpti and aprāpti. Prāpti itself has a secondary prāpti (anuprāpti) to keep itself attached without infinite regress.',
      nuanceAndEdgeCases:
        'Crucially, prāpti only links dharmas belonging to one’s own continuum (svasantāna-patita) plus the two unconditioned nirodhas (pratisaṃkhyā and apratisaṃkhyā-nirodha); external rocks or another person’s mind cannot have prāpti in one’s continuum. Sautrāntikas dismiss prāpti as a hypostatized label for mere capacity/seeds (bīja).',
      argueAndTeachPlaybook:
        'Pose the "Virtuous Monk Problem": If an unliberated monk generates wholesome compassion, he has no active greed in that mind-moment—so what distinguishes him from an Arhat? Vaibhāṣika answers: he still has prāpti of greed; the Arhat has aprāpti.',
      linkedConceptIds: ['seventy-five-dharmas-system', 'samskrta-laksanas-four', 'samghabhadra-karitra-samarthya'],
      linkedSuiteIds: ['sautrantika-critique', 'yogacara-cittamatra'],
      primarySource: 'Abhidharmakośabhāṣya II.36–40; Nyāyānusāra ch. 12',
      recallAnchor: 'Prāpti tethers dharmas (and nirodhas) to a santāna; aprāpti severs the tether.',
    },
    {
      id: 'sahabhu-hetu-simultaneous',
      name: 'Sahabhū-hetu (Simultaneous Co-Existent Causation)',
      tier: 'Advanced',
      subfield: 'causation-epistemology',
      definition:
        'One of the six Vaibhāṣika causes (ṣaḍ-hetu) in which simultaneously arising conditioned dharmas act reciprocally as mutual causes and effects (anyonyaphala) or jointly generate a single common effect (ekaphala).',
      intuitiveAnalogy:
        'Three bamboo poles leaning against one another in a tripod stand upright at the very same instant through mutual support—none can stand first and wait for the others, nor is any single pole merely prior.',
      mechanism:
        'Classical examples include the four great elements (mahābhūtas) mutually supporting every composite material cluster, citta and its co-arising caittas, and any conditioned dharma co-arising with its four primary saṃskṛta-lakṣaṇas (jāti, sthiti, jarā, anityatā). Its fruit is puruṣakāra-phala (co-emergent effort fruit).',
      nuanceAndEdgeCases:
        'Sautrāntikas fiercely object that causation requires temporal priority (pūrvakālatā): if A and B arise simultaneously, neither needs the other to come into existence, or else both horns of a bull would cause each other! Vaibhāṣikas reply that positive concomitance (anvaya-vyatireka) holds between mutual supports like lamp and light, even without temporal precedence.',
      argueAndTeachPlaybook:
        'Contrast sahabhū-hetu with saṃprayuktaka-hetu: all saṃprayuktaka-hetus (citta and caittas sharing 5 equalities) are sahabhū-hetus, but not all sahabhū-hetus (such as the 4 mahābhūtas) are saṃprayuktaka-hetus.',
      linkedConceptIds: ['six-hetus-four-pratyayas', 'paramanu-atomism', 'samskrta-laksanas-four'],
      linkedSuiteIds: ['theravada-abhidhamma', 'sautrantika-critique'],
      primarySource: 'Abhidharmamahāvibhāṣā ch. 16; Abhidharmakośabhāṣya II.50–51',
      recallAnchor: 'Tripod of reeds (anyonyaphala): simultaneous mutual causation, fiercely rejected by Sautrāntikas.',
    },
    {
      id: 'three-asamskrtas',
      name: 'The Three Asaṃskṛtas (Ākāśa, Pratisaṃkhyā- & Apratisaṃkhyā-nirodha)',
      tier: 'Basic',
      subfield: 'seventy-five-dharmas',
      definition:
        'The three unconditioned, non-arising, non-ceasing ultimate dharmas (asaṃskṛta-dharma) in Sarvāstivāda: space (ākāśa), analytical cessation (pratisaṃkhyā-nirodha), and non-analytical cessation (apratisaṃkhyā-nirodha).',
      intuitiveAnalogy:
        'Ākāśa is an unobstructed room allowing movement; pratisaṃkhyā-nirodha is deliberately extinguishing a fire with water (wisdom severing defilements); apratisaṃkhyā-nirodha is a wildfire never igniting because all fuel was permanently removed beforehand.',
      mechanism:
        'Ākāśa has non-obstruction (anāvaraṇa) as its svabhāva, neither obstructing matter nor obstructed by it. Pratisaṃkhyā-nirodha is disjunction (visaṃyoga) from impure dharmas achieved through discriminative insight into the Four Noble Truths—there are as many pratisaṃkhyā-nirodhas as there are defiled bonds severed. Apratisaṃkhyā-nirodha is the absolute, permanent non-arising of future dharmas whose necessary conditions fail to assemble.',
      nuanceAndEdgeCases:
        'Note the sharp contrast with Theravāda (only 1 unconditioned: Nibbāna; ākāsa is conditioned pariccheda-rūpa) and Sautrāntika (all three asaṃskṛtas are mere absences/prajñapti, not real dravyas!). Moreover, Vaibhāṣikas insist unconditioned dharmas lie outside the three times and never exert kāritra, though they can serve as ālambana-pratyaya and kāraṇa-hetu.',
      argueAndTeachPlaybook:
        'Drill the difference between "being outside the three times" (asaṃskṛtas) and "existing across all three times" (saṃskṛtas in sarvam asti). Learners often confuse the two!',
      linkedConceptIds: ['seventy-five-dharmas-system', 'prapti-and-aprapti'],
      linkedSuiteIds: ['theravada-abhidhamma', 'sautrantika-critique'],
      primarySource: 'Abhidharmakośabhāṣya I.5–6, II.55',
      recallAnchor: '3 Asaṃskṛtas: Ākāśa (non-obstruction), Pratisaṃkhyā-nirodha (wisdom-disjunction), Apratisaṃkhyā-nirodha (missing-condition blockage).',
    },
    {
      id: 'samghabhadra-karitra-samarthya',
      name: 'Saṃghabhadra’s Kāritra vs. Sāmarthya Distinction',
      tier: 'Expert',
      subfield: 'samghabhadra-defense',
      definition:
        'Saṃghabhadra’s sophisticated neo-Vaibhāṣika refinement in the Nyāyānusāra distinguishing causal efficacy (kāritra)—strictly the momentary power of a dharma to project (ākṣepa) its own succeeding fruit—from cooperative capacity/function (sāmarthya / vyāpāra), which can operate across temporal distance.',
      intuitiveAnalogy:
        'Kāritra is the spark of a seed actively initiating its own sprout right now; sāmarthya is the gravitational or referential pull by which even a past deed or distant star conditions a present cognition without needing to be present itself.',
      mechanism:
        'Vasubandhu had attacked Vasumitra’s kāritra model by arguing that if past and future dharmas lack kāritra, they cannot serve as cognitive objects (ālambana-pratyaya) or retributive causes (vipāka-hetu). Saṃghabhadra counters that only kāritra (specifically phalākṣepa-śakti, fruit-projecting efficacy) defines presentness and occurs strictly once; auxiliary functions (sāmarthya) such as serving as a past object of memory or helping ripen past karma belong to past/future dharmas without making them present.',
      nuanceAndEdgeCases:
        'Saṃghabhadra also defends kāritra as non-different in substance from the dharma’s svabhāva yet conceptually distinct as an occasion of relational condition-assembly—blocking Vasubandhu’s charge of a second kāritra regress. Modern scholarship (e.g., Collett Cox, Dhammajoti) recognizes this as a decisive Neo-Vaibhāṣika doctrinal evolution beyond the Mahāvibhāṣā.',
      argueAndTeachPlaybook:
        'Show how Saṃghabhadra rescues Vaibhāṣika orthodoxy not by repeating the Mahāvibhāṣā verbatim, but by splitting one blunt concept ("activity") into two precise analytical tools: kāritra (presentness-marker) and sāmarthya (cross-temporal conditioning).',
      linkedConceptIds: ['vasumitra-avasthanyathatva', 'sarvam-asti-four-arguments', 'prapti-and-aprapti'],
      linkedSuiteIds: ['sautrantika-critique', 'pramana-epistemology'],
      primarySource: 'Saṃghabhadra, Abhidharmanyāyānusāra (T 1562, ch. 52)',
      recallAnchor: 'Kāritra = projecting next fruit (present only); Sāmarthya = auxiliary conditioning (possible even when past/future).',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-canon-to-vibhasa',
      title: 'From Sūtra Taxonomies to Kaśmīra Vaibhāṣika Orthodoxy',
      subfield: 'canon-vibhasa',
      arcSummary:
        'Traces how scattered Āgama classifications crystallized into the sevenfold Ṣaṭpādābhidharma, became codified in Kaśmīra’s Abhidharmamahāvibhāṣā, and sparked the Gandhāran digest tradition culminating in the Kośa and Nyāyānusāra.',
      synthesisTakeaway:
        'Vaibhāṣika orthodoxy emerged through competitive institutional exegesis—synthesizing Kaśmīra canonical authority against both Gandhāran Pāścātya realists and Dārṣṭāntika skeptics.',
      linkedConceptIds: ['seventy-five-dharmas-system', 'samghabhadra-karitra-samarthya'],
      steps: [
        {
          stepNumber: 1,
          label: 'Mātṛkā & Six-Footed Canon (Ṣaṭpādābhidharma)',
          thinkerOrText: 'Saṅgītiparyāya, Dharmaskandha & Prakaraṇapāda',
          claim:
            'Early Sarvāstivāda elders compiled numerical mātṛkā matrices and the six treatise-feet (pāda), culminating in Vasumitra’s Pañcavastuka fivefold ontology.',
          transitionWhy:
            'Needed a systematic doctrinal body to unify diverse Abhidharma analyses across Northwest India.',
        },
        {
          stepNumber: 2,
          label: 'The Body Treatise (Jñānaprasthāna)',
          thinkerOrText: 'Kātyāyanīputra (c. 1st c. BCE–1st c. CE)',
          claim:
            'Kātyāyanīputra organized Sarvāstivāda soteriology, causation (six hetus), and pan-temporal realism into the monumental eight-section Jñānaprasthāna.',
          transitionWhy:
            'Its terse, authoritative aphorisms demanded an exhaustive encyclopedic commentary to adjudicate rival regional interpretations.',
        },
        {
          stepNumber: 3,
          label: 'The Great Kaśmīra Commentary (Mahāvibhāṣā)',
          thinkerOrText: 'Kaśmīra Vaibhāṣika Masters (c. 2nd c. CE)',
          claim:
            'Compiled in Kaśmīra, the Abhidharmamahāvibhāṣā adjudicated debates among the Four Masters on time, Gandhāran Westerners (Pāścātyas), and Dārṣṭāntikas, canonizing Vaibhāṣika orthodoxy.',
          transitionWhy:
            'Its vast 200-fascicle length made pedagogical mastery difficult outside Kaśmīra, prompting concise verse digests in Gandhāra.',
        },
        {
          stepNumber: 4,
          label: 'The Heart Digests & Vasubandhu’s Critique',
          thinkerOrText: 'Dharmaśrī, Dharmatrāta & Vasubandhu (Abhidharmakośabhāṣya)',
          claim:
            'Gandhāran digests (Abhidharmahṛdaya) paved the way for Vasubandhu’s Abhidharmakośa, whose prose Bhāṣya systematically undermined Vaibhāṣika realism from a Sautrāntika standpoint.',
          transitionWhy:
            'Vasubandhu’s stinging critiques forced Kaśmīra orthodoxy to mount a rigorous technical counter-defense.',
        },
        {
          stepNumber: 5,
          label: 'Saṃghabhadra’s Neo-Vaibhāṣika Synthesis',
          thinkerOrText: 'Saṃghabhadra (Abhidharmanyāyānusāra)',
          claim:
            'Writing directly against Vasubandhu and Śrīlāta, Saṃghabhadra refined kāritra vs. sāmarthya and defended prāpti, direct perception, and atomic aggregates.',
          transitionWhy:
            'Demonstrated that Vaibhāṣika realism could evolve philosophically without abandoning its pan-temporal core.',
        },
      ],
    },
    {
      id: 'chain-pan-temporal-dialectic',
      title: 'The Pan-Temporal Dialectic: From Ethical Problem to Kāritra',
      subfield: 'sarvam-asti',
      arcSummary:
        'Follows the logical steps forcing Sarvāstivādins from the problem of karmic delay and memory to the assertion of sarvam asti, and from there to Vasumitra’s avasthānyathātva.',
      synthesisTakeaway:
        'Sarvam asti is not a rejection of impermanence; it is an attempt to preserve causal lawfulness, intentionality, and moral continuity without positing an eternal self or mental storehouse.',
      linkedConceptIds: ['sarvam-asti-four-arguments', 'vasumitra-avasthanyathatva'],
      steps: [
        {
          stepNumber: 1,
          label: 'The Problem of Non-Simultaneous Karma & Memory',
          thinkerOrText: 'Vijñānakāya & Jñānaprasthāna',
          claim:
            'A past wholesome or unwholesome deed has already ceased when its karmic fruit ripens, and an object remembered is no longer in the present.',
          transitionWhy:
            'If past dharmas were absolute non-entities (asat), how could absolute nothingness condition real present knowledge or future maturation?',
        },
        {
          stepNumber: 2,
          label: 'The Ontological Thesis: Sarvam Asti',
          thinkerOrText: 'Early Sarvāstivāda Orthodoxy',
          claim:
            'All dharmas of the past, present, and future possess real svabhāva across all three times; hence past karma and past/future ālambanas are genuinely existent.',
          transitionWhy:
            'If dharmas exist in all three times, what prevents every dharma from being eternally present and violating the Buddha’s teaching of impermanence?',
        },
        {
          stepNumber: 3,
          label: 'Rejection of Substantial Change (Dharmatrāta) & Mixed Marks (Ghoṣaka)',
          thinkerOrText: 'Abhidharmamahāvibhāṣā ch. 77',
          claim:
            'Vaibhāṣikas reject Dharmatrāta’s mode-transformation as Sāṃkhya eternalism and Ghoṣaka’s co-present marks as temporal confusion.',
          transitionWhy:
            'Requires a criterion of temporal difference that leaves svabhāva intact while clearly demarcating past, present, and future.',
        },
        {
          stepNumber: 4,
          label: 'Vasumitra’s Kāritra Resolution',
          thinkerOrText: 'Vasumitra (Abhidharmakośabhāṣya V.25)',
          claim:
            'Presentness consists strictly in exercising kāritra (causal efficacy); futurity and pastness consist in its non-exercise or cessation.',
          transitionWhy:
            'Solves temporal distinction within the Mahāvibhāṣā, while opening the door to Vasubandhu’s and Saṃghabhadra’s deeper debates on kāritra.',
        },
      ],
    },
    {
      id: 'chain-causal-moment-to-liberation',
      title: 'From Six Causes and Prāpti to Nirvāṇa as Pratisaṃkhyā-nirodha',
      subfield: 'causation-epistemology',
      arcSummary:
        'Connects the Vaibhāṣika causal web of six causes and four conditions with the soteriological mechanics of prāpti and the attainment of unconditioned disjunction.',
      synthesisTakeaway:
        'In Vaibhāṣika soteriology, liberation does not destroy the unconditioned—rather, path-wisdom severs defilement-prāptis and establishes lifelong prāpti of pratisaṃkhyā-nirodha.',
      linkedConceptIds: ['sahabhu-hetu-simultaneous', 'prapti-and-aprapti', 'three-asamskrtas'],
      steps: [
        {
          stepNumber: 1,
          label: 'Conditioned Web of Six Causes',
          thinkerOrText: 'Abhidharmakośabhāṣya II.49–55',
          claim:
            'Every conditioned dharma arises through an interlocking matrix of simultaneous support (sahabhū/saṃprayuktaka), homogeneous continuity (sabhāga/sarvatraga), karmic maturation (vipāka), and non-obstruction (kāraṇa).',
          transitionWhy:
            'Shows how defilements self-perpetuate via sarvatraga-hetu and bind a continuum across lifetimes.',
        },
        {
          stepNumber: 2,
          label: 'Personal Ownership via Prāpti',
          thinkerOrText: 'Abhidharmakośabhāṣya II.36–40',
          claim:
            'Latent anuśayas remain attached to the sentient continuum via prāpti even when wholesome thoughts temporarily occupy the mind.',
          transitionWhy:
            'Ordinary virtue merely suppresses active kleśas; it cannot sever their prāpti.',
        },
        {
          stepNumber: 3,
          label: 'Path-Wisdom Severance (Darśana- & Bhāvanā-mārga)',
          thinkerOrText: 'Abhidharmakośabhāṣya VI.25–44',
          claim:
            'Pure outflow-free wisdom (anāsrava-prajñā) cuts off the prāpti of defilements and inaugurates aprāpti of those defilements.',
          transitionWhy:
            'The cessation of bondage is not a mere void, but an unconditioned reality now acquired by the practitioner.',
        },
        {
          stepNumber: 4,
          label: 'Acquisition of Pratisaṃkhyā-nirodha',
          thinkerOrText: 'Abhidharmakośabhāṣya I.6, II.55',
          claim:
            'Through discriminative insight, the practitioner obtains prāpti of pratisaṃkhyā-nirodha (visaṃyoga-phala), an eternal unconditioned dharma that is not produced by the path yet is realized by it.',
          transitionWhy:
            'Explains how conditioned path-practice can yield an unconditioned goal without violating the rule that unconditioned dharmas have no productive cause.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-sarvam-asti-alambana',
      title: 'The Dual-Condition & Object-Existence Argument for Sarvam Asti',
      subfield: 'sarvam-asti',
      proponent: 'Kaśmīra Vaibhāṣika School',
      sourceWork: 'Devaśarman, Vijñānakāya ch. 1; Vasubandhu, Abhidharmakośabhāṣya V.25',
      premises: [
        'P1: As taught in the Sūtras, every consciousness (vijñāna) arises in dependence upon two conditions: a sense faculty (indriya / manas) and a cognitive object (ālambana-pratyaya).',
        'P2: A non-existent entity (asat), like a sky-flower or seventh sense-organ, lacks causal capacity and cannot function as an ālambana-pratyaya.',
        'P3: Mental consciousness (manovijñāna) genuinely cognizes past dharmas (in recollection) and future dharmas (in anticipation or prophetic knowledge).',
      ],
      bridgeRule:
        'If an intentional act requires a real ālambana condition to arise, and past/future objects are genuinely cognized by manovijñāna, then past and future dharmas must be real existents.',
      conclusion:
        'Therefore, past and future dharmas exist substantially (asti) as real dravyas capable of functioning as ālambana-pratyayas.',
      steelmanVersion:
        'Even without naive picture-theory realism, Vaibhāṣika insists on a strict causal semantics for intentionality: distinguishing a genuine memory of a past war from a sheer hallucination requires that the past dharma provide an objective anchor (vastu-pratyaya), not merely a present mental fabrication.',
      classicObjection:
        'Vasubandhu (Sautrāntika) objects in AKBh V.25–27 that cognition can take non-existent or composite objects—such as the thirteenth āyatana, a mirage, or a chariot—and that memory takes a present mental representation caused by a past experience rather than reaching directly into a real past dharma.',
      counterReply:
        'Saṃghabhadra (Nyāyānusāra ch. 50–51) replies that even illusions and negations are cognitions of real constituent dharmas mis-synthesized or apprehended through real linguistic/mental objects (nāma-kāya, past-present real parts): there is strictly no cognition devoid of any existent dravya-referent.',
      seminarDebateMove:
        'Ask the Sautrāntika presentist: "When you infer that a past fire caused this smoke, what makes that true if the past fire is literally nothing (asat)?" Forces presentists into truthmaker gymnastics.',
      teachingAnalogy:
        'Like a telescope capturing light from an already-collapsed star: you cannot photograph absolute nothingness—something real must ground the intentional contact.',
    },
    {
      id: 'arg-sahabhu-hetu',
      title: 'Defense of Simultaneous Causation (Sahabhū-hetu)',
      subfield: 'causation-epistemology',
      proponent: 'Kaśmīra Vaibhāṣika / Saṃghabhadra',
      sourceWork: 'Abhidharmamahāvibhāṣā ch. 16; Abhidharmakośabhāṣya II.50–51; Nyāyānusāra ch. 15',
      premises: [
        'P1: Causality in dependent origination is defined by lawful mutual dependence (anvaya-vyatireka: "when X exists, Y exists; when X does not arise, Y does not arise"), not exclusively by temporal succession.',
        'P2: A lamp and its illumination, or the four great elements (earth, water, fire, wind) within a single atomic cluster, cannot exist sequentially—if earth arose one moment before water, it would exist independently without cohesion.',
        'P3: Likewise, citta cannot arise devoid of vedanā, saṃjñā, and cetanā, nor can caittas arise without a supporting citta.',
      ],
      bridgeRule:
        'Whenever two mutually necessary dharmas arise in strict mutual dependence at the exact same instant, each functions as a simultaneous cause (sahabhū-hetu) of the other.',
      conclusion:
        'Therefore, simultaneous mutual causation (sahabhū-hetu) is real and indispensable for coherent material and mental composition.',
      steelmanVersion:
        'Even in modern physics and analytic metaphysics, synchronic structural grounding (such as pressure and volume, or quark confinement) demonstrates that causal/explanatory dependence does not always run along a diachronic t₁ → t₂ arrow.',
      classicObjection:
        'Sautrāntika argues (AKBh II.50) that an effect cannot cause its own cause without vicious circularity: if A and B arise simultaneously, each already exists when the other exists, rendering mutual causation redundant like the left and right horns of a cow.',
      counterReply:
        'Saṃghabhadra distinguishes non-dependent simultaneity (a cow’s two horns, which can exist independently if one is cut off) from constitutive mutual dependence (tripod reeds or citta-caitta, where removing one immediately prevents the other’s arising at that very moment).',
      seminarDebateMove:
        'Use the cow’s horns vs. tripod reeds contrast: challenge students to formulate the exact modal criterion separating accidental co-occurrence from sahabhū-hetu.',
      teachingAnalogy:
        'Three playing cards leaning together in a pyramid: none was standing at t₀, all stand together at t₁ precisely because each sustains the others simultaneously.',
    },
    {
      id: 'arg-vasubandhu-karitra-regress',
      title: 'Vasubandhu’s Regress Against Kāritra & Saṃghabhadra’s Counter-Reply',
      subfield: 'samghabhadra-defense',
      proponent: 'Vasubandhu (Sautrāntika) vs. Saṃghabhadra (Neo-Vaibhāṣika)',
      sourceWork: 'Abhidharmakośabhāṣya V.26–27; Nyāyānusāra (T 1562, ch. 52)',
      premises: [
        'P1 (Vasubandhu): If a dharma becomes present by exercising kāritra, then either kāritra is identical with the dharma’s eternal svabhāva—making the dharma eternally present—or kāritra is a distinct reality.',
        'P2 (Vasubandhu): If kāritra is distinct from svabhāva, it too is conditioned and must exist across past, present, and future, requiring a second kāritra to make the first kāritra present—yielding an infinite regress.',
        'P3 (Vasubandhu): Furthermore, if kāritra itself does not arise and perish, it is unconditioned; if it arises and perishes, then Vaibhāṣika ends up admitting non-existent past/future production anyway.',
      ],
      bridgeRule:
        'Either kāritra collapses the three times into eternal presentness, or it generates an infinite regress of meta-activities.',
      conclusion:
        'Vasubandhu concludes that Vasumitra’s kāritra doctrine fails to render pan-temporal existence coherent.',
      steelmanVersion:
        'Vasubandhu targets the exact structural tension of any A-series/B-series hybrid ontology (paralleling McTaggart’s paradox): trying to explain temporal passage by adding a second-order property ("activity" or "presentness") to timeless entities forces that property itself to undergo passage.',
      classicObjection:
        'Vaibhāṣika orthodoxy in the Mahāvibhāṣā merely asserted that kāritra is neither wholly identical with nor separate from the dharma, which Vasubandhu mocked as unprincipled evasion.',
      counterReply:
        'Saṃghabhadra (Nyāyānusāra ch. 52) solves the dilemma technically: kāritra is not a separate 76th dravya; it is the dharma itself insofar as its full assemblage of conditions enables it to project its next fruit (phalākṣepa-śakti). Because kāritra just IS the dharma’s relational moment of fruit-projection, it requires no second kāritra, avoiding regress while keeping svabhāva non-eternal in operation.',
      seminarDebateMove:
        'Point out the astonishing parallel to McTaggart’s 1908 unreality-of-time paradox: Vasubandhu plays McTaggart, while Saṃghabhadra anticipates contemporary non-reductive dynamic-present solutions.',
      teachingAnalogy:
        'Running is not a separate ghost-object riding on top of a runner that itself needs a second ghost-runner to run; running is the runner in the specific relational state of moving.',
    },
  ],
  operationalAnalysis: {
    id: 'protocol-75-dharma-classification',
    title: 'Protocol for Classifying Any Phenomenon within the 75-Dharma Matrix',
    subfield: 'seventy-five-dharmas',
    purpose:
      'To systematically diagnose whether any putative entity or experience is dravya-sat or prajñapti-sat, and if dravya-sat, to assign it to its exact Vaibhāṣika category, temporal status, and causal profile.',
    steps: [
      {
        phase: '1. Reduction Test (Dravya vs. Prajñapti)',
        operation:
          'Apply physical division and mental analysis (AKBh VI.4). If the concept dissolves into parts or sensory qualities (e.g., chariot, person, forest, time-period), classify it as prajñapti-sat and decompose it into its constituent dravyas.',
        edgeCaseFailure:
          'Confusing subtle conventional unities (like a drop of water or an institution) with real dravyas, or conversely treating ākāśa and prāpti as mere metaphors rather than Vaibhāṣika dravyas.',
      },
      {
        phase: '2. Conditioned vs. Unconditioned Split',
        operation:
          'Check whether the irreducible dharma possesses the four saṃskṛta-lakṣaṇas (origination, duration, decay, impermanence) and arises from hetu-pratyaya. If not, assign to the three asaṃskṛtas (ākāśa, pratisaṃkhyā-nirodha, apratisaṃkhyā-nirodha).',
        edgeCaseFailure:
          'Assuming pratisaṃkhyā-nirodha is produced by the Noble Path; the Path merely causes its prāpti (acquisition), never the unconditioned dharma itself.',
      },
      {
        phase: '3. Triad Partition (Rūpa / Citta-Caitta / Viprayukta)',
        operation:
          'For conditioned dravyas: if resistant/obstructive (sapratigha) or avijñapti, classify under the 11 rūpas; if cognitive/intentional (sālambana), classify as citta (1) or caitta (46); if neither obstructive nor cognitive yet conditioning a continuum (like prāpti, jāti, nāma-kāya), classify under the 14 viprayukta-saṃskāras.',
        edgeCaseFailure:
          'Misclassifying avijñapti-rūpa as a mental factor or viprayukta-saṃskāra because it is invisible; despite being non-obstructive (apratigha), it depends on the four mahābhūtas and remains rūpa.',
      },
      {
        phase: '4. Temporal & Causal Mapping',
        operation:
          'Determine whether the dharma is currently exercising kāritra (present), yet to do so (future), or finished (past), and map which of the six hetus and four pratyayas govern its emergence.',
        edgeCaseFailure:
          'Applying kāritra or the six hetus to the three asaṃskṛtas—unconditioned dharmas lie outside time and never exercise kāritra, though they serve as kāraṇa-hetu and ālambana-pratyaya.',
      },
    ],
    workedCase: {
      scenario:
        'A monastic takes the Prātimokṣa vows during an ordination ceremony, later falls into deep dreamless sleep, and weeks later feels remorse when tempted.',
      diagnosis:
        'The spoken words are manifest vocal vijñapti-rūpa (audible śabda-āyatana). Simultaneously, the strong karmic vow generates an imperceptible avijñapti-rūpa (rūpa-skandha) and a moral prāpti (viprayukta-saṃskāra) binding the discipline to the monk’s santāna. During dreamless sleep, active citta/caittas are suspended or subtle, yet the avijñapti-rūpa and prāpti continue to exist moment-by-moment via sabhāga-hetu. Subsequent remorse is kaukṛtya (one of the 8 aniyata caittas) arising with citta and the 10 mahābhūmika caittas via saṃprayuktaka-hetu.',
    },
    applyInDebateOrTeaching:
      'Run students through everyday moral episodes (making a promise, forgetting, sleeping, waking up guilty) to demonstrate why Vaibhāṣikas refused to rely solely on conscious mental events and invented avijñapti-rūpa and prāpti.',
  },
  wisdomOutline: [
    'All ultimate dharmas exist across past, present, and future (sarvam asti); only their causal efficacy (kāritra) flashes into the present.',
    'A dharma is defined by bearing its own irreducible intrinsic mark (svalakṣaṇa-dhāraṇāt dharmaḥ), whereas macro-objects and persons exist only conceptually (prajñapti-sat).',
    'In Vaibhāṣika realism, possessing svabhāva does not negate dependent origination; conditioned dharmas require an interlocking matrix of six causes and four conditions to act.',
    'Citta never travels naked: every single moment of consciousness arises simultaneously with at least the ten universal mental factors (mahābhūmika) bound by fivefold equality.',
    'Where Theravāda explains latent moral continuity through bhavaṅga/vāsanā and Sautrāntika through mental seeds (bīja), Vaibhāṣika posits real disjoined forces (prāpti) and unmanifest matter (avijñapti-rūpa).',
    'Simultaneous causation (sahabhū-hetu) ensures that neither matter (four great elements) nor mind (citta and caittas) breaks apart into isolated atomic moments.',
    'Space (ākāśa) and Nirvāṇa (pratisaṃkhyā-nirodha) are real unconditioned entities—outside time, devoid of kāritra, yet genuinely knowable as ālambana-pratyaya.',
    'Saṃghabhadra’s distinction between fruit-projecting kāritra and auxiliary sāmarthya shows Abhidharma realism at its analytical zenith.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Ontological Reification of Functional Explanations',
        subfield: 'viprayukta-samskaras',
        mechanics:
          'Whenever Buddhist praxis or grammar requires explaining continuity, classification, or linguistic meaning without an eternal ātman, Vaibhāṣikas promote the explanatory relation itself (acquisition, species-likeness, origination, word-collection) into a discrete dravya-dharma.',
        canonicalExamples: ['Prāpti & Aprāpti', 'Nikāya-sabhāgatā', 'Jāti–Sthiti–Jarā–Anityatā', 'Nāma–Pada–Vyañjana-kāya'],
        recognitionCue: 'Watch for any non-physical, non-mental structural glue listed among the 14 cittaviprayukta-saṃskāras.',
        teachingHook: 'Compare this move to Platonic or trope-realist metaphysics in Western philosophy.',
        linkedConceptIds: ['prapti-and-aprapti', 'seventy-five-dharmas-system'],
      },
      {
        name: 'Anti-Regress Secondary Safeguard (Anu-Dharma Doubling)',
        subfield: 'viprayukta-samskaras',
        mechanics:
          'To stop infinite regresses when a conditioning force (like prāpti or jāti) is itself conditioned, Vaibhāṣikas posit exactly one secondary dharma (anuprāpti or anulakṣaṇa like jātijāti) that mutually anchors the primary force in a closed two-step loop.',
        canonicalExamples: ['Prāpti + Anuprāpti', '4 Lakṣaṇas + 4 Anulakṣaṇas (4 + 4 + 1 = 9 dharmas per moment)'],
        recognitionCue: 'Whenever an opponent cries "infinite regress" (anavasthā), check for the Vaibhāṣika closed-loop reciprocal pair.',
        teachingHook: 'Illustrate with two mutually locking gears rather than an endless chain of gears.',
        linkedConceptIds: ['prapti-and-aprapti'],
      },
      {
        name: 'Strict Separation of Incompatible Moral Qualities',
        subfield: 'seventy-five-dharmas',
        mechanics:
          'Because wholesome (kuśala) and defiled (kliṣṭa) caittas cannot co-exist in the same citta-moment, any enduring latent status (latent defilement during virtue, or attained Nirvāṇa) must be offloaded onto viprayukta-saṃskāras or avijñapti-rūpa.',
        canonicalExamples: ['Prāpti holding dormant anuśayas during kuśala citta', 'Avijñapti-rūpa preserving vows during sleep'],
        recognitionCue: 'When two traits cannot share one citta yet both apply to one person, expect an off-mind real.',
        teachingHook: 'Contrast directly with Sautrāntika’s bīja-in-santāna and Yogācāra’s neutral ālayavijñāna.',
        linkedConceptIds: ['prapti-and-aprapti', 'seventy-five-dharmas-system'],
      },
      {
        name: 'Kāritra–Svabhāva Split Under Temporal Paradox',
        subfield: 'four-masters-time',
        mechanics:
          'To affirm that dharmas always exist without becoming eternal, Vaibhāṣikas divide every conditioned dharma’s ontological identity (svabhāva, constant across past/present/future) from its functional operation (kāritra, restricted to a single moment).',
        canonicalExamples: ['Vasumitra’s avasthānyathātva', 'Saṃghabhadra’s kāritra vs. sāmarthya'],
        recognitionCue: 'Appears whenever permanence of essence must coexist with impermanence of action.',
        teachingHook: 'Ask students whether splitting essence from activity solves McTaggart-style temporal change or merely relocates it.',
        linkedConceptIds: ['vasumitra-avasthanyathatva', 'samghabhadra-karitra-samarthya'],
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'theravada-abhidhamma',
        targetSuiteTitle: 'Theravāda Abhidhamma & Vibhajjavāda',
        bridgeConcept: 'Competing Abhidharma Taxonomies & Temporal Ontologies',
        structuralParallel:
          'Both traditions construct rigorous, exhaustive inventories of ultimate reals (75 dharmas vs. 82 paramattha dhammas) and map every cognitive event through lawful conditionality (6 hetus / 4 pratyayas vs. 24 paṭṭhāna paccayas).',
        keyContrast:
          'Theravāda (Vibhajjavāda) restricts existence strictly to the present (rejecting sarvam asti at the Kathāvatthu), rejects the 14 viprayukta-saṃskāras and avijñapti-rūpa, and recognizes only one unconditioned dharma (Nibbāna) rather than three.',
        teachingBridge:
          'Place the 75-dharma and 82-dhamma grids side by side to reveal how one metaphysical split (pan-temporalism vs. presentism) reshapes every detail of mind, matter, and Nirvāṇa.',
      },
      {
        targetSuiteId: 'sautrantika-critique',
        targetSuiteTitle: 'Sautrāntika Nominalism & Vasubandhu’s Kośa',
        bridgeConcept: 'Dravya-Realism vs. Prajñapti-Nominalism & Bīja Theory',
        structuralParallel:
          'Both schools belong to the broader Northern Sanskrit Abhidharma milieu and share the Āgama/Kośa vocabulary of skandhas, hetus, and momentariness.',
        keyContrast:
          'Sautrāntikas dismantle Vaibhāṣika realism point by point—reducing past/future dharmas, the 14 viprayukta-saṃskāras, avijñapti-rūpa, and the 3 asaṃskṛtas to conceptual designations (prajñapti), replacing prāpti with mental seeds (bīja) and direct perception with representationalism (sākāra-jñāna).',
        teachingBridge:
          'Read Vasubandhu’s Abhidharmakośabhāṣya as an internal dialogue where every Vaibhāṣika verse is immediately cross-examined by a Sautrāntika skeptic.',
      },
      {
        targetSuiteId: 'nagarjuna-madhyamaka',
        targetSuiteTitle: 'Nāgārjuna & The Madhyamaka Dialectic',
        bridgeConcept: 'Svabhāva & Conditioned Origination Marks',
        structuralParallel:
          'Nāgārjuna’s Mūlamadhyamakakārikā directly targets the exact Vaibhāṣika machinery—especially the four pratyayas (ch. 1), the three saṃskṛta-lakṣaṇas jāti-sthiti-bhaṅga (ch. 7), and intrinsic nature svabhāva (ch. 15, 24).',
        keyContrast:
          'Where Vaibhāṣikas hold that pratītyasamutpāda operates among dharmas bearing genuine svabhāva, Nāgārjuna argues that anything possessing svabhāva could never arise, cease, or depend on conditions—forcing the identification of pratītyasamutpāda with śūnyatā.',
        teachingBridge:
          'Show students MMK chapter 7 alongside AKBh II.45–46: Nāgārjuna’s critique of origination-of-origination (jātijāti) is aimed straight at the Vaibhāṣika anulakṣaṇa solution.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-eternal-composite-objects',
      trapName: 'Conflating Sarvam Asti with Eternal Pots and Persons',
      subfield: 'sarvam-asti',
      severity: 'Classic',
      confusedPair: 'Pan-temporal existence of ultimate dharmas vs. permanence of composite things (prajñapti-sat)',
      whySmartLearnersFallForIt:
        'Hearing "everything exists across all three times" invites the caricature that Sarvāstivādins believe chairs, bodies, and selves exist forever.',
      exactDistinction:
        'Only the ultimate dravya-dharmas retain their svabhāva across past, present, and future; composite macro-objects (pots, chariots, persons) are prajñapti-sat and arise/disintegrate through changing causal configurations.',
      primarySourceDisproof: 'Abhidharmakośabhāṣya V.25, VI.4',
      quickDiagnosticTest: 'Ask: Does the Sarvāstivādin say a clay pot exists eternally? No—only the elemental rūpa/bhūta dharmas have timeless svabhāva.',
      argueToExposeIt: 'Point out that Vaibhāṣikas affirm anityatā (impermanence) as one of the very four marks conditioning every saṃskṛta dharma!',
    },
    {
      id: 'dist-svabhava-equals-uncaused',
      trapName: 'Reading Sarvāstivāda Svabhāva as Uncaused Independence',
      subfield: 'seventy-five-dharmas',
      severity: 'Lethal',
      confusedPair: 'Vaibhāṣika svabhāva (unique irreducible essence) vs. Madhyamaka/Nyāya svabhāva (uncaused self-sufficiency)',
      whySmartLearnersFallForIt:
        'Readers trained in Nāgārjuna back-project Nāgārjuna’s polemical definition ("uncreated and independent of others," MMK 15.2) onto the Vaibhāṣika texts themselves.',
      exactDistinction:
        'In Sarvāstivāda, conditioned dharmas possess svabhāva (each bears its own unique defining mark, svalakṣaṇa) while simultaneously being wholly dependent on the six causes and four conditions to enter the present (kāritra).',
      primarySourceDisproof: 'Abhidharmamahāvibhāṣā ch. 1; Abhidharmakośabhāṣya I.2b & II.49',
      quickDiagnosticTest: 'If svabhāva meant "uncaused," why would Vaibhāṣikas spend an entire chapter detailing the six causes of saṃskṛta dharmas?',
      argueToExposeIt: 'Distinguish ontological irreducibility (non-prajñapti status) from causal aseity (non-dependence on conditions).',
    },
    {
      id: 'dist-dharmatrata-vs-vasumitra',
      trapName: 'Confusing Dharmatrāta’s Mode Change with Vasumitra’s State Change',
      subfield: 'four-masters-time',
      severity: 'Subtle',
      confusedPair: 'Dharmatrāta’s bhāvānyathātva vs. Vasumitra’s avasthānyathātva',
      whySmartLearnersFallForIt:
        'Both models keep dravya constant while changing something across time ("mode" vs. "condition/state"), and their names look nearly interchangeable in translation.',
      exactDistinction:
        'Dharmatrāta claims the dharma’s mode/quality (bhāva) transforms (like milk becoming curds or gold becoming an ornament), which Vaibhāṣikas reject as Sāṃkhya pariṇāmavāda; Vasumitra claims only relational causal efficacy (kāritra) defines its avasthā (like an abacus counter’s column value) without altering any intrinsic quality.',
      primarySourceDisproof: 'Abhidharmakośabhāṣya V.25–26',
      quickDiagnosticTest: 'Check the analogy: gold/milk = Dharmatrāta (rejected); abacus token/counting stick (vartikā) = Vasumitra (orthodox).',
      argueToExposeIt: 'Ask: Which master’s view collapses into Sāṃkhya transformation theory according to the Mahāvibhāṣā and Kośa? Always Dharmatrāta.',
    },
    {
      id: 'dist-asamskrta-in-three-times',
      trapName: 'Placing the Three Asaṃskṛtas Inside the Three Times',
      subfield: 'seventy-five-dharmas',
      severity: 'Subtle',
      confusedPair: 'Sarvadā asti of conditioned dharmas vs. timelessness of unconditioned dharmas',
      whySmartLearnersFallForIt:
        'Because sarvam asti sounds like "everything is in past, present, and future," students assume ākāśa and Nirvāṇa also exist in the three times.',
      exactDistinction:
        'Only conditioned (saṃskṛta) dharmas traverse past, present, and future by lacking or exercising kāritra. The three asaṃskṛta dharmas exist timelessly outside the three times (adhva-vinirmukta) and never acquire or lose kāritra.',
      primarySourceDisproof: 'Abhidharmakośabhāṣya I.5–6, V.25',
      quickDiagnosticTest: 'Can pratisaṃkhyā-nirodha become "past" or exercise kāritra? No—only conditioned dharmas enter time.',
      argueToExposeIt: 'Point out that calling Nirvāṇa "present" in the Vaibhāṣika sense would imply it exercises kāritra and is impermanent!',
    },
    {
      id: 'dist-prapti-for-external-objects',
      trapName: 'Assuming Prāpti Connects You to External Objects or Other Minds',
      subfield: 'viprayukta-samskaras',
      severity: 'Subtle',
      confusedPair: 'Prāpti as ownership of external property vs. technical ownership of dharmas in one’s santāna',
      whySmartLearnersFallForIt:
        'Translating prāpti as "possession" or "acquisition" tempts learners to think one has prāpti of one’s robe, house, or another person.',
      exactDistinction:
        'Prāpti strictly applies to dharmas belonging to one’s own personal continuum (svasantāna-patita)—such as one’s own mental factors, karmic tendencies, and rūpa-body—plus the two unconditioned cessations (pratisaṃkhyā- and apratisaṃkhyā-nirodha). One never has prāpti of external material objects or another’s dharmas.',
      primarySourceDisproof: 'Abhidharmakośabhāṣya II.36',
      quickDiagnosticTest: 'Can a monk have prāpti of his begging bowl or of space (ākāśa)? No—only of his own continuum-bound dharmas and the two nirodhas.',
      argueToExposeIt: 'Notice that even among the three asaṃskṛtas, ākāśa CANNOT be acquired by prāpti—only the two nirodhas can!',
    },
    {
      id: 'dist-kasmira-vs-pascatya',
      trapName: 'Treating Sarvāstivāda as Monolithic Without Kaśmīra–Gandhāra Splits',
      subfield: 'canon-vibhasa',
      severity: 'Lethal',
      confusedPair: 'All Sarvāstivādins vs. Kaśmīra Vaibhāṣika orthodoxy',
      whySmartLearnersFallForIt:
        'Introductory textbooks often treat "Sarvāstivāda–Vaibhāṣika" as a single uniform system, overlooking the Mahāvibhāṣā’s own internal polemics.',
      exactDistinction:
        'Within the broader Sarvāstivāda fold, the Kaśmīra Vaibhāṣikas frequently clashed with the Gandhāra/Western Masters (Pāścātyas / Bāhyakas) and Dārṣṭāntikas on issues such as whether the Buddha’s speech is pure sound or linguistic nāma-kāya, whether antarābhava (intermediate state) exists, and how many moments perception takes.',
      primarySourceDisproof: 'Abhidharmamahāvibhāṣā (passim); Abhidharmakośabhāṣya I.3, III.10–14',
      quickDiagnosticTest: 'Does every Sarvāstivādin accept every single Kaśmīra Vaibhāṣika sub-thesis? No—Vasubandhu himself frequently cites the Westerners (Pāścātyas) against Kaśmīra!',
      argueToExposeIt: 'Remember that the very word Vaibhāṣika designates Kaśmīra adherence to the Mahāvibhāṣā specifically.',
    },
  ],
  questions: [
    {
      id: 'sv-q001',
      number: 1,
      tier: 'Basic',
      subfield: 'sarvam-asti',
      topic: 'Meaning of Sarvāstivāda',
      sourceAnchor: 'Abhidharmakośabhāṣya V.25; Vijñānakāya ch. 1',
      stem: 'What does the name "Sarvāstivāda" literally and doctrinally affirm?',
      options: [
        'That all composite macro-objects such as chariots and persons exist eternally without change',
        'That all dharmas across the past, present, and future exist substantially as ultimate reals',
        'That only mental consciousness exists and external matter is a cognitive projection',
        'That all conditioned things cease completely into non-existence the moment after arising',
      ],
      correctIndex: 1,
      correctExplanation:
        'Sarvāstivāda ("the doctrine that all exist") affirms that all ultimate dharmas (not composite macro-objects) exist substantially across the three times—past, present, and future.',
      teachingTakeaway:
        'Always distinguish pan-temporal realism regarding ultimate dharmas from eternalism regarding composite entities.',
      distractorAnalysis: {
        0: {
          trapName: 'Macro-Object Eternalism Trap',
          whyTempting: 'Translating sarvam asti loosely as "everything exists forever" suggests tables and persons are permanent.',
          refutation: 'Vaibhāṣikas classify chariots and persons as prajñapti-sat (conceptual constructs), not eternal dravyas.',
        },
        2: {
          trapName: 'Yogācāra Idealism Confusion',
          whyTempting: 'Later Mahāyāna systems like Yogācāra dominate introductory courses on Sanskrit Buddhism.',
          refutation: 'Sarvāstivāda is robustly realist about both external rūpa (11 dharmas) and mind.',
        },
        3: {
          trapName: 'Presentist/Sautrāntika Inversion',
          whyTempting: 'Buddhist momentariness is famously associated with Abhidharma.',
          refutation: 'While present causal efficacy (kāritra) is momentary, Sarvāstivāda rejects the Sautrāntika view that past and future dharmas are non-existent.',
        },
      },
    },
    {
      id: 'sv-q002',
      number: 2,
      tier: 'Basic',
      subfield: 'seventy-five-dharmas',
      topic: 'The 75-Dharma Breakdown',
      sourceAnchor: 'Abhidharmakośabhāṣya I–II; Prakaraṇapāda',
      stem: 'In the classical Sarvāstivāda–Vaibhāṣika taxonomy, how are the 75 ultimate dharmas partitioned across the five foundational categories (pañca-vastūni)?',
      options: [
        '11 rūpa, 1 citta, 46 caitta, 14 cittaviprayukta-saṃskāra, and 3 asaṃskṛta',
        '28 rūpa, 1 citta, 52 cetasika, 0 viprayukta, and 1 asaṃskṛta',
        '11 rūpa, 8 vijñāna, 51 caitta, 24 viprayukta, and 6 asaṃskṛta',
        '10 rūpa, 6 citta, 40 caitta, 16 viprayukta, and 3 asaṃskṛta',
      ],
      correctIndex: 0,
      correctExplanation:
        'The classical Vaibhāṣika synthesis (systematized in the Abhidharmakośa) counts 11 rūpa, 1 citta, 46 caitta, 14 cittaviprayukta-saṃskāra, and 3 asaṃskṛta, totaling 75 dharmas.',
      teachingTakeaway:
        'Memorize 11 + 1 + 46 + 14 + 3 = 75 to immediately contrast Vaibhāṣika with Theravāda (82) and Yogācāra (100).',
      distractorAnalysis: {
        1: {
          trapName: 'Theravāda 82-Dhamma Confusion',
          whyTempting: 'These are exact canonical Abhidhamma numbers from another major nikāya school.',
          refutation: '28 rūpa, 1 citta, 52 cetasika, and 1 nibbāna (total 82) belong to the Theravāda Abhidhamma.',
        },
        2: {
          trapName: 'Yogācāra 100-Dharma Confusion',
          whyTempting: 'Yogācāra preserves the fivefold structure while expanding the numbers.',
          refutation: '8 vijñānas, 51 caittas, 24 viprayuktas, and 6 asaṃskṛtas constitute the Yogācāra 100-dharma list.',
        },
        3: {
          trapName: 'Faulty Arithmetic / Missing Avijñapti',
          whyTempting: 'Separating the 6 consciousnesses and omitting avijñapti-rūpa creates plausible-looking figures.',
          refutation: 'Vaibhāṣika counts citta as 1 dharma type (not 6) and includes avijñapti-rūpa as the 11th rūpa.',
        },
      },
    },
    {
      id: 'sv-q003',
      number: 3,
      tier: 'Basic',
      subfield: 'canon-vibhasa',
      topic: 'The Body of the Ṣaṭpādābhidharma',
      sourceAnchor: 'Abhidharmakośavyākhyā; Mahāvibhāṣā ch. 1',
      stem: 'Within the seven-text Sarvāstivāda Abhidharma canon (Ṣaṭpādābhidharma), which treatise serves as the central "body" (kāya) upon which the Abhidharmamahāvibhāṣā directly comments?',
      options: [
        'Vasumitra’s Prakaraṇapāda',
        'Kātyāyanīputra’s Jñānaprasthāna',
        'Devaśarman’s Vijñānakāya',
        'Śāriputra’s Saṅgītiparyāya',
      ],
      correctIndex: 1,
      correctExplanation:
        'Kātyāyanīputra’s Jñānaprasthāna ("Course of Knowledge") functions as the main body (śarīra/kāya) of the Sarvāstivāda Abhidharma, supported by six auxiliary "feet" (pāda); the Abhidharmamahāvibhāṣā is an extensive commentary on the Jñānaprasthāna.',
      teachingTakeaway:
        'The metaphor "six-footed Abhidharma" refers to 1 body (Jñānaprasthāna) + 6 feet (the other six canonical treatises).',
      distractorAnalysis: {
        0: {
          trapName: 'Pañcavastuka Prominence Bias',
          whyTempting: 'Vasumitra’s Prakaraṇapāda is famously influential for introducing the five-category dharma schema.',
          refutation: 'Despite its fame, Prakaraṇapāda is one of the six auxiliary "feet," not the central body.',
        },
        2: {
          trapName: 'Sarvam Asti Polemic Bias',
          whyTempting: 'Vijñānakāya opens with the earliest extended defense of sarvam asti.',
          refutation: 'Vijñānakāya is one of the six feet; Jñānaprasthāna is the body text commented on by the Mahāvibhāṣā.',
        },
        3: {
          trapName: 'Chronological Primacy Bias',
          whyTempting: 'Saṅgītiparyāya is chronologically among the earliest Sarvāstivāda Abhidharma texts.',
          refutation: 'Chronologically early does not mean structurally central; Kaśmīra orthodoxy elevated Kātyāyanīputra’s Jñānaprasthāna as the body.',
        },
      },
    },
    {
      id: 'sv-q004',
      number: 4,
      tier: 'Basic',
      subfield: 'seventy-five-dharmas',
      topic: 'Dravya-sat vs. Prajñapti-sat Diagnostic',
      sourceAnchor: 'Abhidharmakośabhāṣya VI.4',
      stem: 'According to Vasubandhu’s diagnostic criterion in Abhidharmakośabhāṣya VI.4, what determines whether something exists merely conventionally (prajñapti-sat) rather than substantially (dravya-sat)?',
      options: [
        'It lacks any dependence on prior causes and conditions',
        'Its distinctive cognition disappears when it is physically broken or mentally analyzed into constituents',
        'It exists only in the past or the future, never in the present moment',
        'It is perceived exclusively by mental consciousness rather than the five physical senses',
      ],
      correctIndex: 1,
      correctExplanation:
        'A conventional entity (like a pot or water) ceases to be apprehended as a pot or water once shattered into shards or mentally resolved into color, odor, taste, and touch; an ultimate dravya (like color or sensation) retains its own cognition despite such analysis.',
      teachingTakeaway:
        'The double test—physical breaking (bheda) and mental dissection (buddhyā apoha)—is the master key of Abhidharma reductionism.',
      distractorAnalysis: {
        0: {
          trapName: 'Uncaused-Substance Inversion',
          whyTempting: 'Students associate "ultimate reality" with uncaused permanence.',
          refutation: 'Conditioned dravya-dharmas (72 of the 75) ARE dependently arisen; being conditioned does not demote them to prajñapti-sat.',
        },
        2: {
          trapName: 'Temporal Conflation',
          whyTempting: 'Sautrāntikas deny past/future reality.',
          refutation: 'Vaibhāṣika affirms that past and future dravyas are still dravya-sat.',
        },
        3: {
          trapName: 'Empiricist Bias',
          whyTempting: 'Visible matter feels more "real" than mental states.',
          refutation: 'Mental factors (46 caittas), citta, and nirodhas are cognized by manovijñāna yet are fully dravya-sat.',
        },
      },
    },
    {
      id: 'sv-q005',
      number: 5,
      tier: 'Basic',
      subfield: 'seventy-five-dharmas',
      topic: 'The Eleventh Rūpa',
      sourceAnchor: 'Abhidharmakośabhāṣya I.11, IV.4',
      stem: 'Alongside the five physical sense faculties and five physical sense objects, what constitutes the eleventh ultimate dharma in the Vaibhāṣika rūpa category?',
      options: [
        'Ākāśa (space)',
        'Paramāṇu (partless atom)',
        'Avijñapti-rūpa (unmanifest matter)',
        'Jīvitendriya (vital faculty)',
      ],
      correctIndex: 2,
      correctExplanation:
        'The eleventh rūpa-dharma is avijñapti-rūpa ("unmanifest matter"), an imperceptible, non-obstructive physical-moral dharma produced by intense manifest action, vows, or meditative absorption.',
      teachingTakeaway:
        'Avijñapti-rūpa is unique to Sarvāstivāda among major Abhidharma schools and sits inside rūpa-skandha despite being invisible and non-resisting.',
      distractorAnalysis: {
        0: {
          trapName: 'Theravāda Ākāsa Trap',
          whyTempting: 'Theravāda classifies ākāsa (space-element) among its 28 rūpa dhammas.',
          refutation: 'Vaibhāṣika classifies ākāśa as one of the three asaṃskṛta (unconditioned) dharmas, not rūpa.',
        },
        1: {
          trapName: 'Atomic Category Confusion',
          whyTempting: 'Paramāṇus are the smallest units of matter in Vaibhāṣika physics.',
          refutation: 'Paramāṇu is the minimal unit of the ten manifest rūpa types, not an eleventh separate dharma type.',
        },
        3: {
          trapName: 'Life-Force Category Trap',
          whyTempting: 'Theravāda lists jīvitindriya under rūpa (as rūpa-jīvitindriya) as well as cetasika.',
          refutation: 'Vaibhāṣika places jīvitendriya among the 14 cittaviprayukta-saṃskāras.',
        },
      },
    },
    {
      id: 'sv-q006',
      number: 6,
      tier: 'Basic',
      subfield: 'seventy-five-dharmas',
      topic: 'Three Unconditioned Dharmas',
      sourceAnchor: 'Abhidharmakośabhāṣya I.5–6',
      stem: 'Which triad accurately names the three unconditioned (asaṃskṛta) dharmas accepted by the Vaibhāṣika school?',
      options: [
        'Ākāśa, pratisaṃkhyā-nirodha, and apratisaṃkhyā-nirodha',
        'Nibbāna, tathatā, and dharmadhātu',
        'Ākāśa, jīvitendriya, and nirodha-samāpatti',
        'Pratītyasamutpāda, pratisaṃkhyā-nirodha, and ākāśa',
      ],
      correctIndex: 0,
      correctExplanation:
        'Vaibhāṣika admits three asaṃskṛta dharmas: ākāśa (space/non-obstruction), pratisaṃkhyā-nirodha (analytical cessation/Nirvāṇa), and apratisaṃkhyā-nirodha (cessation through permanent absence of conditions).',
      teachingTakeaway:
        'Both cessations are real unconditioned entities for Vaibhāṣikas, whereas Sautrāntikas reduce all three to mere non-entities.',
      distractorAnalysis: {
        1: {
          trapName: 'Yogācāra Tathatā Trap',
          whyTempting: 'Tathatā is the pinnacle unconditioned reality in Yogācāra’s 6-asaṃskṛta list.',
          refutation: 'Vaibhāṣika does not list tathatā or dharmadhātu among its three asaṃskṛtas.',
        },
        2: {
          trapName: 'Viprayukta Mix-Up',
          whyTempting: 'Nirodha-samāpatti sounds like a "nirodha" unconditioned state.',
          refutation: 'Both jīvitendriya and nirodha-samāpatti are conditioned cittaviprayukta-saṃskāras, not asaṃskṛtas.',
        },
        3: {
          trapName: 'Mahāsāṃghika / Early Sectarian Mix-Up',
          whyTempting: 'Some Mahāsāṃghika sub-schools regarded pratītyasamutpāda (its structural lawfulness) as unconditioned.',
          refutation: 'Vaibhāṣika strictly excludes pratītyasamutpāda from the three asaṃskṛtas.',
        },
      },
    },
    {
      id: 'sv-q007',
      number: 7,
      tier: 'Intermediate',
      subfield: 'four-masters-time',
      topic: 'Four Vaibhāṣika Masters on Time',
      sourceAnchor: 'Abhidharmamahāvibhāṣā ch. 77; Abhidharmakośabhāṣya V.25–26',
      stem: 'Which of the Four Great Vaibhāṣika Masters proposed avasthānyathātva (difference of temporal condition determined by causal efficacy, kāritra), illustrated by an abacus counting-token (vartikā)?',
      options: [
        'Dharmatrāta',
        'Ghoṣaka',
        'Vasumitra',
        'Buddhadeva',
      ],
      correctIndex: 2,
      correctExplanation:
        'Vasumitra proposed avasthānyathātva ("change of condition/state"): just as a single counting token represents 1, 100, or 1,000 depending on its column, a dharma is future, present, or past depending on whether it exercises kāritra.',
      teachingTakeaway:
        'Vasumitra’s view was canonized as the orthodox Vaibhāṣika position in both the Mahāvibhāṣā and Abhidharmakośa.',
      distractorAnalysis: {
        0: {
          trapName: 'Mode-Change Swap',
          whyTempting: 'Dharmatrāta also preserves dravya across the three times.',
          refutation: 'Dharmatrāta taught bhāvānyathātva (change of mode/quality, like gold into an ornament), which Vaibhāṣikas rejected as Sāṃkhya transformation.',
        },
        1: {
          trapName: 'Characteristic-Change Swap',
          whyTempting: 'Ghoṣaka’s view is similarly non-transformational.',
          refutation: 'Ghoṣaka taught lakṣaṇānyathātva (change of temporal mark, like a man attached to one woman without losing capacity toward others).',
        },
        3: {
          trapName: 'Relational-Change Swap',
          whyTempting: 'Buddhadeva is one of the four Mahāvibhāṣā masters.',
          refutation: 'Buddhadeva taught anyonyathātva (mutual relativity, like one woman being both daughter and mother).',
        },
      },
    },
    {
      id: 'sv-q008',
      number: 8,
      tier: 'Intermediate',
      subfield: 'four-masters-time',
      topic: 'Critique of Dharmatrāta’s Bhāvānyathātva',
      sourceAnchor: 'Abhidharmakośabhāṣya V.25',
      stem: 'Why do orthodox Vaibhāṣikas and Vasubandhu reject Dharmatrāta’s theory of bhāvānyathātva (mode alteration)?',
      options: [
        'It denies that past karma can produce future maturation',
        'It collapses into Sāṃkhya pariṇāmavāda by treating temporal passage as an alteration of an eternal substance’s qualities',
        'It makes a single dharma simultaneously past, present, and future relative to different observers',
        'It holds that present dharmas lack any intrinsic nature (svabhāva)',
      ],
      correctIndex: 1,
      correctExplanation:
        'Dharmatrāta likened time to gold reshaped into a bowl and crown or milk turning into curds—implying an unchanging substrate (dravya) shedding and acquiring real modes (bhāvas), which Vaibhāṣikas criticize as indistinguishable from Sāṃkhya’s pariṇāmavāda.',
      teachingTakeaway:
        'The Vaibhāṣika fear of Sāṃkhya satkāryavāda/pariṇāmavāda explains why Dharmatrāta’s seemingly intuitive "state-change" model had to be rejected.',
      distractorAnalysis: {
        0: {
          trapName: 'Irrelevant Objection',
          whyTempting: 'Karmic fruit is a major Sarvāstivāda concern.',
          refutation: 'Dharmatrāta explicitly affirms sarvam asti and karmic continuity; his fault lies in how he models temporal change.',
        },
        2: {
          trapName: 'Buddhadeva Critique Substitution',
          whyTempting: 'All four masters receive terse one-line refutations in AKBh V.25.',
          refutation: 'Conflating the three times simultaneously via relativity is the objection lodged against Buddhadeva’s anyonyathātva (and partially Ghoṣaka), not Dharmatrāta.',
        },
        3: {
          trapName: 'Nihilist Misattribution',
          whyTempting: 'Mode change might sound like denying fixed essence.',
          refutation: 'Dharmatrāta preserves dravya/svabhāva; the objection is too much permanence (Sāṃkhya substrate), not too little.',
        },
      },
    },
    {
      id: 'sv-q009',
      number: 9,
      tier: 'Intermediate',
      subfield: 'viprayukta-samskaras',
      topic: 'Function of Prāpti',
      sourceAnchor: 'Abhidharmakośabhāṣya II.36–40',
      stem: 'What core soteriological puzzle compels the Vaibhāṣika school to posit prāpti (acquisition) as a real cittaviprayukta-saṃskāra?',
      options: [
        'Explaining how physical atoms combine across empty space without touching',
        'Explaining why an unliberated person remains bound to latent defilements during a wholesome mind-moment—and how an Arhat permanently severs them',
        'Explaining how the five sense organs transmit visual images into the brain',
        'Explaining why unconditioned space (ākāśa) does not obstruct moving objects',
      ],
      correctIndex: 1,
      correctExplanation:
        'Because wholesome and defiled mental factors cannot coexist in one citta, Vaibhāṣika needs a non-mental real (prāpti) to keep latent defilements linked to an ordinary person’s continuum during virtuous moments, and aprāpti to mark their irreversible severance in an Ārya.',
      teachingTakeaway:
        'Prāpti is the Vaibhāṣika structural alternative to Sautrāntika seeds (bīja) and Yogācāra storehouse consciousness (ālayavijñāna).',
      distractorAnalysis: {
        0: {
          trapName: 'Atomic Physics Confusion',
          whyTempting: 'Both atomic aggregation and prāpti are famous Vaibhāṣika puzzles.',
          refutation: 'Atomic non-contact cohesion is explained via wind-element (vāyu-dhātu) and kāraṇa/sahabhū-hetu, not prāpti.',
        },
        2: {
          trapName: 'Anachronistic Physiology',
          whyTempting: 'Visual cognition is extensively analyzed in Abhidharma.',
          refutation: 'Vaibhāṣika direct realism denies representational images altogether and never locates cognition in the brain.',
        },
        3: {
          trapName: 'Asaṃskṛta Confusion',
          whyTempting: 'Prāpti does relate to two of the asaṃskṛtas (the two nirodhas).',
          refutation: 'Ākāśa is non-obstruction by its own svabhāva and cannot even be an object of prāpti.',
        },
      },
    },
    {
      id: 'sv-q010',
      number: 10,
      tier: 'Basic',
      subfield: 'causation-epistemology',
      topic: 'Six Causes Overview',
      sourceAnchor: 'Abhidharmakośabhāṣya II.49–55',
      stem: 'Which of the six Vaibhāṣika causes (ṣaḍ-hetu) accounts for a morally wholesome or unwholesome deed producing a morally indeterminate (avyākṛta) sentient consequence at a later time?',
      options: [
        'Sabhāga-hetu (homogeneous cause)',
        'Sahabhū-hetu (simultaneous cause)',
        'Vipāka-hetu (maturation cause)',
        'Sarvatraga-hetu (universal defilement cause)',
      ],
      correctIndex: 2,
      correctExplanation:
        'Vipāka-hetu is exclusively wholesome (sāsrava kuśala) or unwholesome (akuśala) karma producing a morally indeterminate (avyākṛta) sentient maturation fruit (vipāka-phala) at a subsequent time (bhinnakāla).',
      teachingTakeaway:
        'Remember the moral asymmetry of vipāka: the cause is kuśala or akuśala, whereas the vipāka fruit itself is always avyākṛta (never kuśala or akuśala).',
      distractorAnalysis: {
        0: {
          trapName: 'Homogeneity Trap',
          whyTempting: 'Sabhāga-hetu also operates diachronically across moments.',
          refutation: 'Sabhāga-hetu yields a fruit of the SAME moral quality (kuśala → kuśala), whereas vipāka-hetu yields avyākṛta.',
        },
        1: {
          trapName: 'Simultaneity Error',
          whyTempting: 'Sahabhū-hetu is prominent in Vaibhāṣika causation.',
          refutation: 'Sahabhū-hetu is strictly simultaneous, whereas vipāka-hetu operates across distinct times.',
        },
        3: {
          trapName: 'Universal Cause Misreading',
          whyTempting: 'Sarvatraga sounds as though it covers all karmic results.',
          refutation: 'Sarvatraga-hetu specifically denotes the 11 universal defilements generating other defilements (yielding niṣyanda-phala).',
        },
      },
    },
    {
      id: 'sv-q011',
      number: 11,
      tier: 'Intermediate',
      subfield: 'causation-epistemology',
      topic: 'Saṃprayuktaka-hetu Fivefold Equality',
      sourceAnchor: 'Abhidharmakośabhāṣya II.34, II.53',
      stem: 'In Vaibhāṣika psychology, citta and its accompanying caittas function as saṃprayuktaka-hetu (associated causes) by sharing fivefold equality (pañcadhā samatā). Which item is NOT one of those five equalities?',
      options: [
        'Same sense-base support (āśraya)',
        'Same cognitive object (ālambana)',
        'Same intrinsic nature (svabhāva)',
        'Same time of arising (kāla)',
      ],
      correctIndex: 2,
      correctExplanation:
        'Citta and caittas do NOT share the same svabhāva—feeling (vedanā) has a different svabhāva from apperception (saṃjñā) or bare consciousness (citta)! Their five equalities are: same āśraya (base), ālambana (object), ākāra (cognitive aspect), kāla (time), and dravya (one token of each kind).',
      teachingTakeaway:
        'Notice that "same dravya" here means numerical parity (one token of citta, one token of vedanā, etc., never two feelings simultaneously), NOT identical svabhāva.',
      distractorAnalysis: {
        0: {
          trapName: 'Valid Equality Elimination Error',
          whyTempting: 'Learners sometimes forget whether eye-consciousness and its feeling share the eye-faculty.',
          refutation: 'Same āśraya is one of the five equalities: eye-citta and its caittas share the eye-indriya.',
        },
        1: {
          trapName: 'Object Split Fallacy',
          whyTempting: 'One might imagine citta grasps the object while feeling grasps the citta.',
          refutation: 'Vaibhāṣika insists citta and all its co-arising caittas apprehend the exact same ālambana.',
        },
        3: {
          trapName: 'Temporal Staggering Error',
          whyTempting: 'Later Theravāda vīthi or Sautrāntika models sometimes feel sequential.',
          refutation: 'In Vaibhāṣika, citta and caittas arise at the exact same kāla (moment).',
        },
      },
    },
    {
      id: 'sv-q012',
      number: 12,
      tier: 'Intermediate',
      subfield: 'seventy-five-dharmas',
      topic: 'Why Amoha Is Absent from the 10 Kuśala-mahābhūmikas',
      sourceAnchor: 'Abhidharmakośabhāṣya II.25–26',
      stem: 'While non-greed (alobha) and non-hatred (adveṣa) appear among the ten universal wholesome mental factors (kuśala-mahābhūmika), why is non-delusion (amoha) absent as a separate item in the Vaibhāṣika list of 46 caittas?',
      options: [
        'Vaibhāṣikas hold that delusion is never truly eliminated before parinirvāṇa',
        'Amoha is already included under prajñā (mati), one of the ten universal mahābhūmika factors present in every mind',
        'Amoha is classified among the 14 cittaviprayukta-saṃskāras as a state of non-acquisition',
        'Amoha belongs exclusively to the unconditioned dharma pratisaṃkhyā-nirodha',
      ],
      correctIndex: 1,
      correctExplanation:
        'In Sarvāstivāda taxonomy, amoha (non-delusion) is identified with pure/correct prajñā (discernment), which is already counted as mati/prajñā in the 10 universal mahābhūmikas; listing amoha separately would double-count the same dravya.',
      teachingTakeaway:
        'Contrast this with Theravāda and Yogācāra, which list amoha explicitly among wholesome mental factors alongside paññā/prajñā.',
      distractorAnalysis: {
        0: {
          trapName: 'Soteriological Distortion',
          whyTempting: 'Sounds like a subtle anti-arhat polemic.',
          refutation: 'Vaibhāṣikas unequivocally affirm that Arhats eradicate moha/avidyā completely.',
        },
        2: {
          trapName: 'Aprāpti Confusion',
          whyTempting: 'Absence of moha sounds like aprāpti of moha.',
          refutation: 'Aprāpti of delusion is distinct from the positive mental factor amoha (wisdom).',
        },
        3: {
          trapName: 'Unconditioned Wisdom Trap',
          whyTempting: 'Pratisaṃkhyā-nirodha is obtained through prajñā.',
          refutation: 'Wisdom (prajñā/amoha) is a conditioned caitta that realizes the unconditioned cessation, not the cessation itself.',
        },
      },
    },
    {
      id: 'sv-q013',
      number: 13,
      tier: 'Intermediate',
      subfield: 'sarvam-asti',
      topic: 'Four Proofs for Sarvam Asti',
      sourceAnchor: 'Abhidharmakośabhāṣya V.25',
      stem: 'Which of the following is NOT one of the four classic Vaibhāṣika proofs for pan-temporal existence (sarvam asti) summarized in Abhidharmakośabhāṣya V.25?',
      options: [
        'Scriptural declaration in the Sūtras affirming past and future rūpa',
        'The dual-condition structure of consciousness (indriya + ālambana)',
        'The impossibility of objectless cognition (nirālambanā buddhi)',
        'The necessity of a permanent witness-self (sākṣin) unifying memories',
      ],
      correctIndex: 3,
      correctExplanation:
        'Sarvāstivāda rigorously upholds anātman and never argues from a permanent witness-self; its four proofs are (1) Sūtra testimony, (2) dual-condition vijñāna, (3) existence of cognitive objects, and (4) future karmic fruition of past deeds.',
      teachingTakeaway:
        'Sarvāstivāda realism is strictly non-ātman dharma realism—it explains memory and karma through real past dharmas, never a permanent subject.',
      distractorAnalysis: {
        0: {
          trapName: 'Valid Proof Dismissal',
          whyTempting: 'Philosophical students forget that Abhidharma arguments begin with scriptural āgama proofs.',
          refutation: 'Scriptural citation ("asti atītaṃ rūpam...") is the very first of the four canonical proofs.',
        },
        1: {
          trapName: 'Epistemological Proof Confusion',
          whyTempting: 'Sounds similar to Sautrāntika perceptual theory.',
          refutation: 'Dual-condition vijñāna (āśraya + ālambana) is the second classic proof.',
        },
        2: {
          trapName: 'Mental Object Trap',
          whyTempting: 'Sounds like a Yogācāra or Nyāya principle.',
          refutation: 'Denying nirālambanā buddhi is the third explicit Vaibhāṣika proof in AKBh V.25.',
        },
      },
    },
    {
      id: 'sv-q014',
      number: 14,
      tier: 'Basic',
      subfield: 'viprayukta-samskaras',
      topic: 'Four Marks of Conditioned Dharmas',
      sourceAnchor: 'Abhidharmakośabhāṣya II.45–46',
      stem: 'What are the four primary conditioned marks (saṃskṛta-lakṣaṇa) counted among the 14 cittaviprayukta-saṃskāras in Sarvāstivāda?',
      options: [
        'Impermanence, suffering, non-self, and emptiness',
        'Origination (jāti), duration (sthiti), decay (jarā), and impermanence/cessation (anityatā)',
        'Earth, water, fire, and wind',
        'Heat, motion, solidity, and cohesion',
      ],
      correctIndex: 1,
      correctExplanation:
        'Drawing on the Trilakṣaṇasūtra (and splitting or expanding to four), Vaibhāṣika lists jāti (origination), sthiti (duration), jarā (decay/aging), and anityatā (impermanence/cessation) as four real viprayukta-saṃskāra dharmas conditioning every saṃskṛta dharma.',
      teachingTakeaway:
        'Do not confuse the Three Marks of Existence (anityatā, duḥkha, anātman) with the four saṃskṛta-lakṣaṇas that govern a dharma’s single moment of arising and ceasing!',
      distractorAnalysis: {
        0: {
          trapName: 'Dharma-Mudrā Conflation',
          whyTempting: 'Impermanence, suffering, and non-self are famously called the Three Marks.',
          refutation: 'Those are sāmānya-lakṣaṇas (general marks), whereas the four saṃskṛta-lakṣaṇas are real viprayukta forces producing, sustaining, aging, and ending a dharma.',
        },
        2: {
          trapName: 'Mahābhūta Substitution',
          whyTempting: 'The four elements characterize all matter.',
          refutation: 'The four mahābhūtas belong to rūpa (specifically spraṣṭavya), not viprayukta-saṃskāras.',
        },
        3: {
          trapName: 'Element-Qualities Trap',
          whyTempting: 'These are the svalakṣaṇas of the four mahābhūtas.',
          refutation: 'They are intrinsic properties of material elements, not viprayukta-saṃskāras.',
        },
      },
    },
    {
      id: 'sv-q015',
      number: 15,
      tier: 'Advanced',
      subfield: 'viprayukta-samskaras',
      topic: 'Anulakṣaṇas & Infinite Regress',
      sourceAnchor: 'Abhidharmakośabhāṣya II.46',
      stem: 'How does the Vaibhāṣika prevent an infinite regress (anavasthā) when the Sautrāntika asks: "If jāti (origination) is itself a conditioned dharma, what originates jāti?"',
      options: [
        'By declaring that jāti is an unconditioned dharma outside time',
        'By positing a single secondary origination (jātijāti / anulakṣaṇa) that originates the primary four marks while being originated in turn by primary jāti',
        'By admitting that jāti is merely a conceptual metaphor (prajñapti) for a dharma’s first instant',
        'By placing jāti inside citta as a mental factor of attention',
      ],
      correctIndex: 1,
      correctExplanation:
        'Each conditioned dharma arises accompanied by four primary marks (jāti, sthiti, jarā, anityatā) and four secondary marks (jātijāti, sthitisthti, jarājarā, anityatānityatā). Primary jāti originates the dharma plus the seven other marks (and jātijāti originates primary jāti), closing the loop in 9 total items without infinite regress.',
      teachingTakeaway:
        'This "closed-loop 8+1" mechanism (dharma + 4 primary lakṣaṇas + 4 secondary anulakṣaṇas) is famously mocked by both Vasubandhu (AKBh II.46) and Nāgārjuna (MMK 7).',
      distractorAnalysis: {
        0: {
          trapName: 'Asaṃskṛta Escape',
          whyTempting: 'Making jāti unconditioned would stop the regress immediately.',
          refutation: 'An unconditioned entity cannot arise at a specific moment; jāti must be conditioned.',
        },
        2: {
          trapName: 'Sautrāntika Concession',
          whyTempting: 'That is literally the sensible Sautrāntika resolution.',
          refutation: 'Vaibhāṣika insists jāti is a real dravya, refusing the prajñapti concession.',
        },
        3: {
          trapName: 'Mind-Only Collapse',
          whyTempting: 'Avoids externalizing origination.',
          refutation: 'Origination applies to physical matter (rūpa) too, so it cannot be a caitta.',
        },
      },
    },
    {
      id: 'sv-q016',
      number: 16,
      tier: 'Intermediate',
      subfield: 'causation-epistemology',
      topic: 'Four Conditions vs. Six Causes',
      sourceAnchor: 'Abhidharmakośabhāṣya II.61–64',
      stem: 'In aligning the six causes (ṣaḍ-hetu) with the four conditions (catvāraḥ pratyayāḥ), how are they mapped in the Abhidharmakośa?',
      options: [
        'All six hetus equal adhipati-pratyaya, while the remaining three pratyayas are non-causal',
        'Five of the six hetus (all except kāraṇa-hetu) constitute hetu-pratyaya, while kāraṇa-hetu corresponds to adhipati-pratyaya',
        'Only sahabhū-hetu and vipāka-hetu belong to hetu-pratyaya; the other four belong to ālambana-pratyaya',
        'Samanantara-pratyaya corresponds to sabhāga-hetu across both physical and mental dharmas',
      ],
      correctIndex: 1,
      correctExplanation:
        'In Vaibhāṣika systematics, hetu-pratyaya encompasses five of the six causes (sahabhū, saṃprayuktaka, sabhāga, sarvatraga, and vipāka), whereas kāraṇa-hetu (the universal non-obstructing/sovereign cause) maps onto adhipati-pratyaya.',
      teachingTakeaway:
        'Notice the crisp asymmetry: 5 hetus = hetu-pratyaya; 1 hetu (kāraṇa) = adhipati-pratyaya; while samanantara and ālambana operate orthogonally.',
      distractorAnalysis: {
        0: {
          trapName: 'All-in-Adhipati Error',
          whyTempting: 'Adhipati is the broadest condition.',
          refutation: 'That would leave hetu-pratyaya empty.',
        },
        2: {
          trapName: 'Ālambana Confusion',
          whyTempting: 'Objects are crucial in Vaibhāṣika cognition.',
          refutation: 'Ālambana-pratyaya is cognitive objecthood, not one of the specific production hetus.',
        },
        3: {
          trapName: 'Samanantara Material Scope Error',
          whyTempting: 'Sequential flow applies to matter too.',
          refutation: 'Samanantara-pratyaya applies strictly to citta and caittas (never rūpa or viprayuktas), unlike sabhāga-hetu which applies to rūpa as well.',
        },
      },
    },
    {
      id: 'sv-q017',
      number: 17,
      tier: 'Advanced',
      subfield: 'causation-epistemology',
      topic: 'Paramāṇu Non-Contact Geometry',
      sourceAnchor: 'Abhidharmakośabhāṣya I.43–44; Mahāvibhāṣā ch. 132',
      stem: 'How do orthodox Kaśmīra Vaibhāṣikas resolve Vasubandhu’s spatial-atomism dilemma—namely, whether partless atoms (paramāṇu) touch each other wholly or in parts?',
      options: [
        'By claiming atoms overlap and interpenetrate completely like light waves',
        'By denying that atoms physically touch at all: they aggregate around a central atom in six directions separated by subtle gaps of ākāśa (or non-contact proximity)',
        'By conceding that paramāṇus possess six spatial sides and are therefore divisible',
        'By treating paramāṇus as purely mental constructs devoid of spatial extension',
      ],
      correctIndex: 1,
      correctExplanation:
        'Vaibhāṣikas maintain that partless paramāṇus never physically touch (asparśana): if they touched wholly, an aggregate would occupy only the volume of one atom; if in parts, they would not be partless. Instead, atoms cluster in non-contact proximity (like a central atom flanked on 6 sides in a 7-atom aṇu molecule), held together by vāyu-dhātu.',
      teachingTakeaway:
        'Vasubandhu later shreds this non-contact model in both AKBh I.43 and Viṃśatikā 12–14, asking how a non-touching aggregate resists motion or why a six-directional surrounding does not already presuppose spatial sides!',
      distractorAnalysis: {
        0: {
          trapName: 'Interpenetration Confusion',
          whyTempting: 'Co-location of 8 dravya-atoms in one saṃghāta-paramāṇu sounds like overlap.',
          refutation: 'Vaibhāṣikas admit co-presence of the 4 mahābhūtas and 4 upādāya-rūpas within one molecular cluster, yet reject total spatial collapse of separate paramāṇus.',
        },
        2: {
          trapName: 'Concession Trap',
          whyTempting: 'Accepting six sides resolves geometry.',
          refutation: 'Conceding spatial parts destroys the very definition of partless paramāṇu.',
        },
        3: {
          trapName: 'Yogācāra Retrojection',
          whyTempting: 'This is Vasubandhu’s eventual Viṃśatikā conclusion.',
          refutation: 'Vaibhāṣikas are ardent material realists about paramāṇus.',
        },
      },
    },
    {
      id: 'sv-q018',
      number: 18,
      tier: 'Basic',
      subfield: 'seventy-five-dharmas',
      topic: 'What Is Manas in Vaibhāṣika?',
      sourceAnchor: 'Abhidharmakośabhāṣya I.17',
      stem: 'How does the Vaibhāṣika school define the mental sense-base (mana-āyatana / manas-dhātu) within its single-citta framework?',
      options: [
        'As an autonomous seventh consciousness (kliṣṭa-manas) generating ego-clinging',
        'As the heart-basis (hadayavatthu), a subtle physical organ inside the chest',
        'Simply as any of the six consciousnesses immediately after it has passed into the preceding moment (anantarātītaṃ vijñānam)',
        'As an unconditioned faculty standing outside the five skandhas',
      ],
      correctIndex: 2,
      correctExplanation:
        'As AKBh I.17 states ("ṣaṇṇām anantarātītaṃ vijñānaṃ yad dhi tan manaḥ"), manas is not a separate physical organ or seventh consciousness; it is simply any of the six consciousnesses serving as the immediately antecedent mental support (āśraya) for the next moment of consciousness.',
      teachingTakeaway:
        'Remember this stark three-way contrast: Vaibhāṣika manas = immediately preceding vijñāna; Theravāda physical support = hadayavatthu; Yogācāra 7th consciousness = kliṣṭa-manas.',
      distractorAnalysis: {
        0: {
          trapName: 'Yogācāra 7th Consciousness Trap',
          whyTempting: 'Later Sanskrit schools divide manas into a distinct 7th vijñāna.',
          refutation: 'Sarvāstivāda recognizes strictly six vijñānas, never seven or eight.',
        },
        1: {
          trapName: 'Theravāda Hadayavatthu Trap',
          whyTempting: 'Theravāda commentaries locate mental support in the physical heart-base.',
          refutation: 'Vaibhāṣika explicitly denies any physical rūpa organ for manas.',
        },
        3: {
          trapName: 'Unconditioned Soul Confusion',
          whyTempting: 'Sounds like a spiritual mind-faculty.',
          refutation: 'Manas is fully conditioned (part of vijñāna-skandha).',
        },
      },
    },
    {
      id: 'sv-q019',
      number: 19,
      tier: 'Intermediate',
      subfield: 'canon-vibhasa',
      topic: 'Gandhāran Digests & Kaśmīra Orthodoxy',
      sourceAnchor: 'Dharmaśrī, Abhidharmahṛdaya (T 1550); Dharmatrāta, Saṃyuktābhidharmahṛdaya (T 1552)',
      stem: 'Why was Dharmaśrī’s Abhidharmahṛdaya (and Dharmatrāta’s expanded Saṃyuktābhidharmahṛdaya) historically pivotal for Vasubandhu’s Abhidharmakośa?',
      options: [
        'It first introduced the Sautrāntika rejection of the seven canonical Abhidharma treatises',
        'It pioneered the concise verse-plus-commentary digest format in Gandhāra/Bactria, organizing Sarvāstivāda doctrine into thematic chapters that Vasubandhu directly adapted',
        'It translated the Pāli Kathāvatthu into Sanskrit to reconcile Theravāda and Vaibhāṣika',
        'It replaced the 75-dharma taxonomy with the 100-dharma Yogācāra list',
      ],
      correctIndex: 1,
      correctExplanation:
        'Dharmaśrī’s Abhidharmahṛdaya ("Heart of Abhidharma," c. 2nd–3rd c. CE) distilled the sprawling Abhidharma canon and Vibhāṣā debates into compact mnemonic kārikās with prose commentary across ten chapters—the exact structural template Vasubandhu adapted for the Abhidharmakośa.',
      teachingTakeaway:
        'Knowing the Abhidharmahṛdaya lineage prevents the myth that Vasubandhu invented the thematic Kośa format out of thin air.',
      distractorAnalysis: {
        0: {
          trapName: 'Sautrāntika Misattribution',
          whyTempting: 'Gandhāran masters often disagreed with Kaśmīra details.',
          refutation: 'The Hṛdaya texts are Gandhāran/Bactrian Sarvāstivāda digests, not Sautrāntika rejections of Abhidharma.',
        },
        2: {
          trapName: 'Pāli Translation Fiction',
          whyTempting: 'Kathāvatthu does debate Sarvāstivāda.',
          refutation: 'No Sanskrit translation of Kathāvatthu existed in the Hṛdaya tradition.',
        },
        3: {
          trapName: 'Anachronistic Yogācāra Shift',
          whyTempting: 'Dharmatrāta’s name appears across periods.',
          refutation: 'The Hṛdaya corpus remains firmly within the Sarvāstivāda dharma framework.',
        },
      },
    },
    {
      id: 'sv-q020',
      number: 20,
      tier: 'Expert',
      subfield: 'samghabhadra-defense',
      topic: 'Saṃghabhadra’s Kāritra vs. Sāmarthya',
      sourceAnchor: 'Saṃghabhadra, Nyāyānusāra (T 1562, ch. 52)',
      stem: 'In the Nyāyānusāra, how does Saṃghabhadra defend pan-temporal realism against Vasubandhu’s objection that past and future dharmas lack causal efficacy (kāritra)?',
      options: [
        'He abandons kāritra completely and adopts Dharmatrāta’s gold-and-vessel mode transformation',
        'He restricts kāritra strictly to the momentary power of projecting an immediately succeeding fruit (phalākṣepa), while attributing auxiliary conditioning (sāmarthya) even to past and future dharmas',
        'He concedes that past and future dharmas do not exist, retaining only present mental seeds',
        'He reclassifies kāritra as a fourth unconditioned (asaṃskṛta) dharma',
      ],
      correctIndex: 1,
      correctExplanation:
        'Saṃghabhadra differentiates kāritra (specifically the unique present power to project one’s own fruit, phalākṣepa-śakti) from sāmarthya (secondary cooperative capacity/function, vyāpāra). Only kāritra marks presentness; past and future dharmas retain sāmarthya to serve as ālambana-pratyaya or assist karma.',
      teachingTakeaway:
        'Saṃghabhadra’s kāritra/sāmarthya split is the pinnacle of Neo-Vaibhāṣika metaphysics—always distinguish fruit-projection from cross-temporal conditioning.',
      distractorAnalysis: {
        0: {
          trapName: 'Dharmatrāta Regression Trap',
          whyTempting: 'Dharmatrāta avoided kāritra.',
          refutation: 'Saṃghabhadra remained loyal to Vasumitra’s avasthānyathātva and forcefully defended kāritra.',
        },
        2: {
          trapName: 'Sautrāntika Surrender',
          whyTempting: 'Describes Vasubandhu’s position.',
          refutation: 'Saṃghabhadra wrote Nyāyānusāra specifically to refute Vasubandhu’s Sautrāntika bīja theory.',
        },
        3: {
          trapName: 'Asaṃskṛta Error',
          whyTempting: 'Sounds like a clever way to avoid regress.',
          refutation: 'Kāritra is strictly conditioned and temporal—calling it unconditioned would annihilate its role as the marker of the present.',
        },
      },
    },
    {
      id: 'sv-q021',
      number: 21,
      tier: 'Intermediate',
      subfield: 'causation-epistemology',
      topic: 'Direct Realism & Nirākāra-pratyakṣa',
      sourceAnchor: 'Abhidharmakośabhāṣya I.42, IX; Nyāyānusāra ch. 4',
      stem: 'What distinguishes the Vaibhāṣika theory of sense perception from the Sautrāntika theory regarding how external objects are known?',
      options: [
        'Vaibhāṣikas hold that the eye-faculty directly apprehends external present objects without an intermediary mental image (nirākāra-pratyakṣa), whereas Sautrāntikas hold that cognition apprehends an internal likeness (ākāra) caused by a past external object',
        'Vaibhāṣikas hold that perception is mediated by mental images (sākāra), whereas Sautrāntikas claim the sense organ physically travels out to touch the object',
        'Vaibhāṣikas deny that the five senses know external matter at all, reserving contact for manovijñāna',
        'Both schools hold that external objects are inferred only via ālayavijñāna transformations',
      ],
      correctIndex: 0,
      correctExplanation:
        'Vaibhāṣika upholds direct realism (bāhyārtha-pratyakṣa): the eye-faculty and eye-consciousness arise simultaneously with the present external rūpa and apprehend it directly without a mediating representational image (nirākāra). Sautrāntika argues that because cause precedes effect, the perceived object has already perished by the time consciousness arises, leaving only a representational ākāra.',
      teachingTakeaway:
        'Notice how simultaneous causation (sahabhū-hetu) directly enables Vaibhāṣika direct perception, whereas Sautrāntika sequential causation forces representationalism!',
      distractorAnalysis: {
        1: {
          trapName: 'Pole-Swapped Epistemology',
          whyTempting: 'Both terms sākāra and nirākāra belong to this exact debate.',
          refutation: 'Sautrāntika is sākāra (representationalist); Vaibhāṣika is nirākāra (direct realist)—and Vaibhāṣika holds the eye sees without contact (aprāpyakāri).',
        },
        2: {
          trapName: 'Idealism Misattribution',
          whyTempting: 'Sounds like Yogācāra.',
          refutation: 'Vaibhāṣika strongly affirms direct sensory perception of external matter.',
        },
        3: {
          trapName: 'Ālaya Intrusion',
          whyTempting: 'Vasubandhu later writes Yogācāra works.',
          refutation: 'Neither Vaibhāṣika nor early Sautrāntika posits ālayavijñāna.',
        },
      },
    },
    {
      id: 'sv-q022',
      number: 22,
      tier: 'Advanced',
      subfield: 'seventy-five-dharmas',
      topic: 'What Actually Sees?',
      sourceAnchor: 'Abhidharmakośabhāṣya I.42',
      stem: 'In the famous Abhidharmakośabhāṣya I.42 debate ("Who sees: the eye-faculty or eye-consciousness?"), what is the orthodox Vaibhāṣika position?',
      options: [
        'Eye-consciousness (cakṣur-vijñāna) alone sees, while the eye is merely an inert lens',
        'The eye-faculty (cakṣur-indriya) sees—though only when accompanied by eye-consciousness, not independently',
        'Neither sees; only the accompanying mental factor prajñā sees through both',
        'The person (pudgala) sees using both eye and consciousness as instruments',
      ],
      correctIndex: 1,
      correctExplanation:
        'Vaibhāṣika orthodoxy holds that the eye-faculty (cakṣur-indriya, subtle translucent matter) is what sees (paśyati), because consciousness is non-obstructive and cannot be blocked by walls, whereas a wall blocks the eye. Crucially, the eye sees only when supported by eye-consciousness.',
      teachingTakeaway:
        'This is one of the most counterintuitive Vaibhāṣika doctrines: the material sense-organ (cakṣus) is the seer, while Vasubandhu (Sautrāntika) mocks the entire question ("Who sees?") as reifying an agent behind interdependent seeing.',
      distractorAnalysis: {
        0: {
          trapName: 'Vijñānavāda / Dharmatrāta Confusion',
          whyTempting: 'Common-sense dualism attributes seeing to consciousness, as Dharmatrāta argued in the Mahāvibhāṣā.',
          refutation: 'Kaśmīra Vaibhāṣika rejected Dharmatrāta’s "consciousness sees" thesis in favor of "the eye sees."',
        },
        2: {
          trapName: 'Ghoṣaka’s Minority View',
          whyTempting: 'Ghoṣaka actually held a version of "eye-related prajñā sees" in the Mahāvibhāṣā!',
          refutation: 'Though historically attested as Ghoṣaka’s minority view, the standard Kaśmīra Vaibhāṣika position defended in AKBh I.42 is cakṣur-indriya.',
        },
        3: {
          trapName: 'Pudgalavāda Heresy',
          whyTempting: 'Matches everyday speech ("I see").',
          refutation: 'Vaibhāṣika vehemently rejects pudgala as a real seer.',
        },
      },
    },
    {
      id: 'sv-q023',
      number: 23,
      tier: 'Basic',
      subfield: 'viprayukta-samskaras',
      topic: 'Linguistic Dharmas',
      sourceAnchor: 'Abhidharmakośabhāṣya II.47',
      stem: 'Why do Vaibhāṣikas classify nāma-kāya (words/names), pada-kāya (sentences), and vyañjana-kāya (syllables/phonemes) as cittaviprayukta-saṃskāras rather than simply identifying them with audible sound (śabda-āyatana)?',
      options: [
        'Because words are unconditioned truths revealed by Brahmā like the Vedas',
        'Because audible sound is momentary physical vibration, whereas meaningful names, phrases, and letters are non-physical, non-mental structural realities manifested by speech to convey fixed meanings',
        'Because linguistic meanings exist exclusively inside a speaker’s intention (cetanā)',
        'Because written ink marks are invisible and non-obstructive',
      ],
      correctIndex: 1,
      correctExplanation:
        'Audible sound (śabda) is mere physical rūpa consisting of fluctuating acoustic vibrations. To explain how the same word or sentence conveys objective meaning across speakers and moments—and how the Buddha’s Dharma persists—Vaibhāṣikas posit nāma, pada, and vyañjana as real viprayukta-saṃskāras conveyed by sound.',
      teachingTakeaway:
        'Notice the philosophical parallel to semantic propositions or type/token realism—against Sautrāntikas who reduce words to mere patterned sound.',
      distractorAnalysis: {
        0: {
          trapName: 'Mīmāṃsā Śabda-Nityatva Trap',
          whyTempting: 'Both traditions elevate linguistic structure beyond fleeting sound.',
          refutation: 'Vaibhāṣika words are conditioned (saṃskṛta) and produced via speech, never eternal unconditioned Vedic truths.',
        },
        2: {
          trapName: 'Mentalist Reduction',
          whyTempting: 'Sounds like a plausible cognitive semantics.',
          refutation: 'If words were merely mental cetanā, they would be caittas, not cittaviprayukta-saṃskāras.',
        },
        3: {
          trapName: 'Visual Script Error',
          whyTempting: 'Vyañjana can mean letters/marks.',
          refutation: 'Written letters are visual color-shape (rūpa-āyatana), whereas vyañjana-kāya is the non-material phonemic unit.',
        },
      },
    },
    {
      id: 'sv-q024',
      number: 24,
      tier: 'Intermediate',
      subfield: 'viprayukta-samskaras',
      topic: 'Nikāya-sabhāgatā (Species Homogeneity)',
      sourceAnchor: 'Abhidharmakośabhāṣya II.41',
      stem: 'What phenomenon does the cittaviprayukta-saṃskāra dharma called nikāya-sabhāgatā (group homogeneity) explain in Vaibhāṣika metaphysics?',
      options: [
        'The shared physical resemblance and common species-nature among beings of the same realm or class (e.g., all humans sharing human-ness)',
        'The monastic rule requiring all monks in a monastery to recite the same Prātimokṣa',
        'The identity of past and future moments within a single consciousness',
        'The homogeneity of the four great elements inside every atom',
      ],
      correctIndex: 0,
      correctExplanation:
        'Nikāya-sabhāgatā is a real disjoined conditioning force responsible for the common likeness among sentient beings of the same class (e.g., human, deva, animal) as well as shared dharma-categories—functioning like a Buddhist nominalist-opposed realist surrogate for "universals" (sāmānya).',
      teachingTakeaway:
        'Vasubandhu explicitly compares nikāya-sabhāgatā to the Vaiśeṣika universal "sāmānya" in AKBh II.41—then mocks Vaibhāṣikas for inventing a Buddhist version of Vaiśeṣika realism!',
      distractorAnalysis: {
        1: {
          trapName: 'Vinaya Punning Trap',
          whyTempting: 'Nikāya commonly means a monastic order or textual collection.',
          refutation: 'Here nikāya means a biological/cosmological class of beings, and sabhāgatā is an ontological dharma.',
        },
        2: {
          trapName: 'Kāritra Confusion',
          whyTempting: 'Resembles svabhāva continuity.',
          refutation: 'Intra-temporal identity of one dharma is its svabhāva; nikāya-sabhāgatā explains inter-individual class resemblance.',
        },
        3: {
          trapName: 'Elemental Confusion',
          whyTempting: 'Four elements are uniform across matter.',
          refutation: 'Nikāya-sabhāgatā applies to sentient beings (sattvākhya) and dharmas’ commonalities, not elemental cohesion.',
        },
      },
    },
    {
      id: 'sv-q025',
      number: 25,
      tier: 'Advanced',
      subfield: 'viprayukta-samskaras',
      topic: 'Nirodha-samāpatti & Mind Continuity',
      sourceAnchor: 'Abhidharmakośabhāṣya II.43–44',
      stem: 'During nirodha-samāpatti (the attainment of cessation of perception and feeling), all citta and caittas cease completely for days. How does the Vaibhāṣika explain how consciousness restarts upon emerging from this state?',
      options: [
        'A subtle, uninterrupted storehouse consciousness (ālayavijñāna) remains active beneath the surface',
        'A subliminal bhavaṅga stream continues to flow silently at the heart-basis',
        'The pre-absorption mind serves directly as the immediately antecedent condition (samanantara-pratyaya) across the gap, while nirodha-samāpatti (a viprayukta-saṃskāra) temporarily blocks intervening mind-moments',
        'The body alone creates brand-new consciousness spontaneously without any mental antecedent',
      ],
      correctIndex: 2,
      correctExplanation:
        'Orthodox Vaibhāṣikas reject both a subtle lingering mano-vijñāna (held by Vasumitra in one debate / Dārṣṭāntikas) and ālayavijñāna (Yogācāra). Instead, because past dharmas remain real (sarvam asti), the last pre-absorption mind-moment acts across the gap as samanantara-pratyaya to trigger the first post-absorption mind!',
      teachingTakeaway:
        'This is one of the sharpest systemic payoffs of pan-temporal realism: sarvam asti lets a past mind cause a present mind across a gap without needing a subconscious layer!',
      distractorAnalysis: {
        0: {
          trapName: 'Yogācāra Ālaya Retrojection',
          whyTempting: 'Yogācāra famously cites nirodha-samāpatti as proof of ālayavijñāna.',
          refutation: 'Vaibhāṣikas know no ālayavijñāna and solve the problem using sarvam asti + samanantara-pratyaya.',
        },
        1: {
          trapName: 'Theravāda Bhavaṅga Import',
          whyTempting: 'Theravāda explains dreamless sleep and meditative gaps using bhavaṅga (though in nirodha-samāpatti even Theravāda says citta stops).',
          refutation: 'Bhavaṅga is a Theravāda doctrine absent from Kaśmīra Vaibhāṣika.',
        },
        3: {
          trapName: 'Cārvāka Materialism Trap',
          whyTempting: 'Only the body remains active in nirodha-samāpatti.',
          refutation: 'Vaibhāṣika strictly holds that mind requires a mental samanantara-pratyaya; body alone cannot generate consciousness. (Note: Vasubandhu in AKBh II.44 mentions early Sautrāntika debate about mind arising from body-with-seeds).',
        },
      },
    },
    {
      id: 'sv-q026',
      number: 26,
      tier: 'Basic',
      subfield: 'four-masters-time',
      topic: 'Buddhadeva’s Relational Time',
      sourceAnchor: 'Abhidharmakośabhāṣya V.25–26',
      stem: 'Which analogy illustrates Buddhadeva’s temporal theory (anyonyathātva), and why did the Mahāvibhāṣā critique it?',
      options: [
        'Milk becoming curds; critiqued for violating impermanence',
        'One woman being both a daughter and a mother depending on whom she is related to; critiqued for making past, present, and future simultaneously present within a single time',
        'A counting token shifting columns; critiqued for reifying kāritra',
        'A traveler walking down a road; critiqued for spatializing time',
      ],
      correctIndex: 1,
      correctExplanation:
        'Buddhadeva taught anyonyathātva ("mutual/relational difference"): just as one woman is called "daughter" relative to her mother and "mother" relative to her child, one dharma is past, present, or future relative to preceding and succeeding dharmas. Vaibhāṣikas rejected this because it collapses all three times into one single moment.',
      teachingTakeaway:
        'Notice that Buddhadeva’s view resembles a B-series relational ("earlier-than / later-than") view of time—and was rejected precisely because Vaibhāṣika demanded real A-series objective presentness (kāritra).',
      distractorAnalysis: {
        0: {
          trapName: 'Dharmatrāta Analogy Swap',
          whyTempting: 'Both are among the four masters.',
          refutation: 'Gold/milk belongs to Dharmatrāta.',
        },
        2: {
          trapName: 'Vasumitra Analogy Swap',
          whyTempting: 'The token analogy is the best-known of the four.',
          refutation: 'The abacus token (vartikā) belongs to Vasumitra.',
        },
        3: {
          trapName: 'Modern Analogy Intrusion',
          whyTempting: 'Traveler metaphors are common in general philosophy of time.',
          refutation: 'The four canonical analogies in Mahāvibhāṣā / Kośa are gold-vessel (Dharmatrāta), attached-man (Ghoṣaka), token (Vasumitra), and mother-daughter (Buddhadeva).',
        },
      },
    },
    {
      id: 'sv-q027',
      number: 27,
      tier: 'Intermediate',
      subfield: 'seventy-five-dharmas',
      topic: 'Plurality of Pratisaṃkhyā-nirodha',
      sourceAnchor: 'Abhidharmakośabhāṣya I.6, II.55',
      stem: 'According to orthodox Vaibhāṣika doctrine, is pratisaṃkhyā-nirodha (analytical cessation / Nirvāṇa) a single monolithic entity or a plurality of distinct unconditioned dharmas?',
      options: [
        'Strictly one indivisible reality identical for all beings',
        'A plurality of distinct dravyas—as many pratisaṃkhyā-nirodhas as there are specific defilement-bonds (saṃyojana) to be severed',
        'A single reality during life that multiplies into fragments at parinirvāṇa',
        'A temporary conditioned state that ceases once all beings attain liberation',
      ],
      correctIndex: 1,
      correctExplanation:
        'Because different practitioners sever different groups of defilements in stages (darśana-mārga, bhāvanā-mārga), Vaibhāṣika holds in AKBh I.6 that there are as many distinct pratisaṃkhyā-nirodhas as there are bond-items (saṃyoga-vastu) to be disconnected—otherwise, severing one defilement would instantly sever all defilements!',
      teachingTakeaway:
        'This astonishingly counterintuitive thesis proves how rigorously Vaibhāṣika treats pratisaṃkhyā-nirodha as "disjunction-from-X" rather than a mystical monistic Absolute.',
      distractorAnalysis: {
        0: {
          trapName: 'Advaita / Mahāyāna Monism Trap',
          whyTempting: 'Students intuitively think "the unconditioned Nirvāṇa must be one."',
          refutation: 'AKBh I.6 explicitly argues against uniqueness: if there were only one pratisaṃkhyā-nirodha, gaining it at the first stage of realization would instantaneously liberate one from all remaining defilements.',
        },
        2: {
          trapName: 'Parinirvāṇa Fragmentation Fiction',
          whyTempting: 'Sounds like a sopadhiśeṣa/nirupadhiśeṣa distinction.',
          refutation: 'Unconditioned dharmas never change or split.',
        },
        3: {
          trapName: 'Conditioned Misclassification',
          whyTempting: 'Stagewise realization sounds sequential.',
          refutation: 'What is sequential is obtaining the prāpti of each pratisaṃkhyā-nirodha, not the unconditioned dharmas themselves.',
        },
      },
    },
    {
      id: 'sv-q028',
      number: 28,
      tier: 'Intermediate',
      subfield: 'causation-epistemology',
      topic: 'Kāraṇa-hetu Scope',
      sourceAnchor: 'Abhidharmakośabhāṣya II.50',
      stem: 'What falls within the scope of kāraṇa-hetu (efficient/universal cause) for any given arising dharma X?',
      options: [
        'Only X’s immediately preceding homogeneous dharma',
        'Only the four great elements supporting X',
        'Every dharma in the universe—both conditioned and unconditioned—other than X itself',
        'Only wholesome karmic volitions capable of ripening later',
      ],
      correctIndex: 2,
      correctExplanation:
        'AKBh II.50 defines kāraṇa-hetu as "svato ’nye"—all dharmas other than the effect itself! Even if they offer no positive active impulse, they function as non-obstructing (anāvaraṇa) conditions allowing X to arise.',
      teachingTakeaway:
        'Kāraṇa-hetu demonstrates Vaibhāṣika’s cosmic holism-by-non-obstruction: even an unconditioned dharma like ākāśa is a kāraṇa-hetu for a arising leaf because it does not block it!',
      distractorAnalysis: {
        0: {
          trapName: 'Sabhāga/Samanantara Confusion',
          whyTempting: 'Narrow causal relevance feels more intuitive than universal non-obstruction.',
          refutation: 'Immediate mental precedence is samanantara-pratyaya; homogeneous precedence is sabhāga-hetu.',
        },
        1: {
          trapName: 'Material Reductionism',
          whyTempting: 'Matter supports physical phenomena.',
          refutation: 'Even distant stars and unconditioned nirodhas are kāraṇa-hetus of X.',
        },
        3: {
          trapName: 'Vipāka-hetu Confusion',
          whyTempting: 'Karmic volition is a major cause.',
          refutation: 'Morally specific karmic ripening is vipāka-hetu, whereas kāraṇa-hetu is completely universal.',
        },
      },
    },
    {
      id: 'sv-q029',
      number: 29,
      tier: 'Basic',
      subfield: 'seventy-five-dharmas',
      topic: 'The Ten Mahābhūmika Mental Factors',
      sourceAnchor: 'Abhidharmakośabhāṣya II.24',
      stem: 'What defines the ten mahābhūmika caittas (such as vedanā, saṃjñā, cetanā, sparśa, and manaskāra) in Vaibhāṣika psychology?',
      options: [
        'They arise exclusively during advanced meditative absorptions (dhyāna)',
        'They are present in every single moment of consciousness (citta), whether wholesome, unwholesome, or indeterminate',
        'They occur only in defiled minds alongside ignorance',
        'They are disjoined from mind and belong to the viprayukta category',
      ],
      correctIndex: 1,
      correctExplanation:
        'Mahābhūmika ("of great/universal ground") means these ten mental factors accompany every citta without exception—meaning even the most depraved mind has smṛti (minimal cognitive retention/mindfulness) and samādhi (minimal one-pointed focus), and even an Arhat’s mind has chanda (neutral aspiration/conation).',
      teachingTakeaway:
        'Notice how Vaibhāṣika treats smṛti and samādhi as morally neutral cognitive primitives present in every mind—contrast this with Theravāda, which classifies sati exclusively under sobhana (wholesome) cetasikas!',
      distractorAnalysis: {
        0: {
          trapName: 'Elevated Term Bias',
          whyTempting: 'Terms like samādhi and smṛti usually signify meditative virtues.',
          refutation: 'In Sarvāstivāda, samādhi and smṛti in the mahābhūmika list are baseline cognitive capacities present even in unwholesome states.',
        },
        2: {
          trapName: 'Kleśa-mahābhūmika Confusion',
          whyTempting: 'There is a separate 6-factor list called kleśa-mahābhūmika.',
          refutation: 'The 6 kleśa-mahābhūmikas occur in all defiled minds; the 10 mahābhūmikas occur in ALL minds.',
        },
        3: {
          trapName: 'Viprayukta Confusion',
          whyTempting: 'Mahābhūmika has a technical Sanskrit compound name.',
          refutation: 'All 46 caittas are cittasamprayukta (mind-associated), never viprayukta.',
        },
      },
    },
    {
      id: 'sv-q030',
      number: 30,
      tier: 'Intermediate',
      subfield: 'seventy-five-dharmas',
      topic: 'Sāmānya-lakṣaṇa vs. Svalakṣaṇa',
      sourceAnchor: 'Abhidharmakośabhāṣya VI.14; Mahāvibhāṣā ch. 42',
      stem: 'In Vaibhāṣika contemplative analysis (smṛtyupasthāna), how does a dharma’s svalakṣaṇa differ from its sāmānya-lakṣaṇa?',
      options: [
        'Svalakṣaṇa is unique to a specific dharma-type (e.g., heat for fire), whereas sāmānya-lakṣaṇa comprises universal features shared across conditioned dharmas (impermanence, suffering, emptiness, non-self)',
        'Svalakṣaṇa is an illusion imputed by language, whereas sāmānya-lakṣaṇa is the ultimate dravya',
        'Svalakṣaṇa applies only to unconditioned dharmas, whereas sāmānya-lakṣaṇa applies only to rūpa',
        'Svalakṣaṇa is grasped only by conceptual inference, whereas sāmānya-lakṣaṇa is grasped only by the eye',
      ],
      correctIndex: 0,
      correctExplanation:
        'Svalakṣaṇa is the specific intrinsic mark of a dharma (e.g., earth’s solidity, feeling’s experiencing), while sāmānya-lakṣaṇa consists of general characteristics shared by many or all conditioned dharmas—such as impermanence (anityatā), suffering (duḥkha), emptiness (śūnyatā), and non-self (anātman).',
      teachingTakeaway:
        'Crucial later shift: in Dharmakīrti’s pramāṇa system, svalakṣaṇa is a single unrepeatable momentary particular and sāmānya-lakṣaṇa is an unreal conceptual universal—never read Dharmakīrti back into Vaibhāṣika, where svalakṣaṇa is a repeatable natural kind-essence!',
      distractorAnalysis: {
        1: {
          trapName: 'Dharmakīrti Inversion',
          whyTempting: 'In Dignāga/Dharmakīrti, svalakṣaṇa = ultimate particular, sāmānya-lakṣaṇa = conceptual construct.',
          refutation: 'Vaibhāṣika treats sāmānya-lakṣaṇas like impermanence and non-self as genuinely true objects of vipassanā insight, not mere errors, and treats svalakṣaṇa as a real essence across types.',
        },
        2: {
          trapName: 'Category Misalignment',
          whyTempting: 'Splits the two arbitrarily.',
          refutation: 'All 75 dharmas have svalakṣaṇa; conditioned dharmas share anitya/duḥkha, and all 75 share anātman.',
        },
        3: {
          trapName: 'Epistemological Reversal',
          whyTempting: 'Switches sensory and conceptual domains.',
          refutation: 'Sense-faculties grasp concrete svalakṣaṇas (color, sound); penetrating impermanence and non-self requires prajñā.',
        },
      },
    },
    {
      id: 'sv-q031',
      number: 31,
      tier: 'Intermediate',
      subfield: 'causation-epistemology',
      topic: 'Four Conditions: Samanantara-pratyaya Scope',
      sourceAnchor: 'Abhidharmakośabhāṣya II.62',
      stem: 'Which conditioned dharmas can function as samanantara-pratyaya (equal and immediately antecedent condition), and what is the lone exception among mental moments?',
      options: [
        'All 72 conditioned dharmas, except avijñapti-rūpa',
        'Citta and caittas only, with the sole exception of the final dying mind-moment of an Arhat entering nirupadhiśeṣa-parinirvāṇa',
        'The four great elements only, except at cosmic dissolution',
        'Prāpti and jīvitendriya only, except during sleep',
      ],
      correctIndex: 1,
      correctExplanation:
        'Only mental dharmas (citta and caittas) act as samanantara-pratyaya ("equal and immediately preceding"), because each mental cluster yields way for a single successor of equal weight—except the Arhat’s final mind at parinirvāṇa, after which no subsequent mind arises.',
      teachingTakeaway:
        'Note the two constraints: (1) rūpa and viprayuktas are NEVER samanantara-pratyaya (only sabhāga/kāraṇa), and (2) the Arhat’s final citta has no successor to condition.',
      distractorAnalysis: {
        0: {
          trapName: 'Universal Condition Confusion',
          whyTempting: 'Samanantara sounds like any "immediately prior moment" in time.',
          refutation: 'Rūpa moments have prior moments (sabhāga/kāraṇa-hetu), yet Vaibhāṣikas restrict samanantara-pratyaya to citta-caittas.',
        },
        2: {
          trapName: 'Materialization Error',
          whyTempting: 'Matter also changes moment by moment.',
          refutation: 'Rūpa lacks the single-stream symmetry ("sama") required for samanantara-pratyaya.',
        },
        3: {
          trapName: 'Viprayukta Substitution',
          whyTempting: 'Jīvitendriya sustains life across moments.',
          refutation: 'Viprayukta-saṃskāras are conditioned by hetu-pratyaya and adhipati-pratyaya, never samanantara-pratyaya.',
        },
      },
    },
    {
      id: 'sv-q032',
      number: 32,
      tier: 'Advanced',
      subfield: 'seventy-five-dharmas',
      topic: 'The Five Fruits (Pañca-phala) and Visaṃyoga-phala',
      sourceAnchor: 'Abhidharmakośabhāṣya II.55–57',
      stem: 'Which of the five fruits (pañca-phala) is NOT produced as an effect by any of the six causes (ṣaḍ-hetu), yet is attained via the Noble Path?',
      options: [
        'Vipāka-phala (maturation fruit)',
        'Niṣyanda-phala (natural outflow fruit)',
        'Visaṃyoga-phala (disjunction fruit — pratisaṃkhyā-nirodha)',
        'Adhipati-phala (sovereign fruit)',
      ],
      correctIndex: 2,
      correctExplanation:
        'Visaṃyoga-phala ("fruit of disjunction") is pratisaṃkhyā-nirodha—an unconditioned dharma! Because unconditioned dharmas cannot be produced by the six causes, the Noble Path does not create visaṃyoga-phala; it serves as an obtaining/realizing cause (prāpti-hetu) that brings it into the practitioner’s possession.',
      teachingTakeaway:
        'Distinguishing productive causation (utpatti-hetu) from attaining/realizing causation (prāpti-hetu) saves Vaibhāṣika from making Nirvāṇa conditioned!',
      distractorAnalysis: {
        0: {
          trapName: 'Vipāka Misclassification',
          whyTempting: 'Vipāka-phala is distinct from its cause’s moral quality.',
          refutation: 'Vipāka-phala is conditioned and directly produced by vipāka-hetu.',
        },
        1: {
          trapName: 'Outflow Confusion',
          whyTempting: 'Sounds indirect.',
          refutation: 'Niṣyanda-phala is produced by sabhāga-hetu and sarvatraga-hetu.',
        },
        3: {
          trapName: 'Sovereign Fruit Error',
          whyTempting: 'Kāraṇa-hetu is non-productive in an active sense when merely non-obstructing.',
          refutation: 'Adhipati-phala is strictly a conditioned effect corresponding to kāraṇa-hetu.',
        },
      },
    },
    {
      id: 'sv-q033',
      number: 33,
      tier: 'Basic',
      subfield: 'canon-vibhasa',
      topic: 'The Two Sub-Divisions of Abhidharma Digests',
      sourceAnchor: 'Abhidharmakośabhāṣya I.1–4; Samayapradīpikā',
      stem: 'What is the literal meaning of the title "Abhidharmakośa," and how does Vasubandhu define Abhidharma at its opening?',
      options: [
        '"Treasury of Higher Doctrine"; pure wisdom (amalā prajñā) together with its retinue, as well as the treatises leading to it',
        '"Refutation of the Vibhāṣā"; the exclusive rejection of all real dharmas',
        '"Wheel of Mind-Only"; the doctrine that external atoms do not exist',
        '"Basket of Disciplinary Rules"; the monastic Vinaya of Kaśmīra',
      ],
      correctIndex: 0,
      correctExplanation:
        'Abhidharmakośa means "Treasury of Abhidharma." In verse I.2, Vasubandhu gives the standard Vaibhāṣika definition: Abhidharma in the ultimate sense is stainless analytical wisdom (prajñā ’malā sānucarā) and conventionally the treatises/wisdoms conducive to it.',
      teachingTakeaway:
        'Note the two-tier definition in AKBh I.2: Abhidharma is primarily an experiential cognitive realization (spotless prajñā + accompanying skandhas), and secondarily the scholastic texts!',
      distractorAnalysis: {
        1: {
          trapName: 'Bhāṣya Polemic Retrojection',
          whyTempting: 'Vasubandhu’s auto-commentary frequently critiques Vaibhāṣika.',
          refutation: 'The root kārikās and the title kośa systematically summarize the Vaibhāṣika treasury, not a mere refutation.',
        },
        2: {
          trapName: 'Viṃśatikā Confusion',
          whyTempting: 'Vasubandhu’s later Yogācāra fame.',
          refutation: 'Abhidharmakośa belongs to the Abhidharma/Sautrāntika phase, not Yogācāra idealism.',
        },
        3: {
          trapName: 'Piṭaka Swap',
          whyTempting: 'Kośa and Piṭaka both mean container/basket.',
          refutation: 'Vinaya is monastic discipline, distinct from Abhidharma.',
        },
      },
    },
    {
      id: 'sv-q034',
      number: 34,
      tier: 'Intermediate',
      subfield: 'seventy-five-dharmas',
      topic: 'Avijñapti-rūpa vs. Cetanā',
      sourceAnchor: 'Abhidharmakośabhāṣya IV.2–4',
      stem: 'Why does Vaibhāṣika introduce avijñapti-rūpa into its theory of karma alongside cetanā (mental volition)?',
      options: [
        'Because Vaibhāṣikas deny that mental volition is karma at all',
        'To explain how physical and verbal vows (saṃvara) or habitual immorality persist as real causal streams even while the agent’s conscious mind is asleep, distracted, or cultivating unrelated thoughts',
        'To provide a subtle soul that reincarnates between death and rebirth',
        'To show that physical actions require no mental intention whatsoever',
      ],
      correctIndex: 1,
      correctExplanation:
        'Vaibhāṣika affirms that cetanā is mental karma (mānasa-karma), while bodily and vocal karma consist of both manifest action (vijñapti) and unmanifest matter (avijñapti-rūpa). Avijñapti-rūpa explains how moral discipline (prātimokṣa-saṃvara) endures across sleep and distraction without needing constant active volition.',
      teachingTakeaway:
        'Sautrāntikas later abolish avijñapti-rūpa, arguing that vows endure merely as non-forgetting mental dispositions/memories (cetanā-viśeṣa).',
      distractorAnalysis: {
        0: {
          trapName: 'Volition Denial Trap',
          whyTempting: 'Physicalist sound of avijñapti-rūpa obscures cetanā’s role.',
          refutation: 'AKBh IV.1 explicitly affirms the sūtra teaching: "cetanā cetayitvā ca karma."',
        },
        2: {
          trapName: 'Antarābhava / Ātman Confusion',
          whyTempting: 'Persisting across lifetimes sounds like avijñapti.',
          refutation: 'Avijñapti-rūpa ceases at death (except meditative ones ending earlier); it does not transmigrate across lives.',
        },
        3: {
          trapName: 'Jain Karma Confusion',
          whyTempting: 'Jainism holds unintentional physical killing produces karmic influx.',
          refutation: 'Vaibhāṣika avijñapti is generated ONLY by strong prior intentional vijñapti or samādhi—never unintentionally.',
        },
      },
    },
    {
      id: 'sv-q035',
      number: 35,
      tier: 'Advanced',
      subfield: 'causation-epistemology',
      topic: 'Sarvatraga-hetu (Universal Cause)',
      sourceAnchor: 'Abhidharmakośabhāṣya II.54, V.12',
      stem: 'Which specific dharmas function as sarvatraga-hetu ("universal cause") in Vaibhāṣika psychology?',
      options: [
        'The ten mahābhūmika caittas occurring in every mind',
        'The eleven universal latent defilements (anuśayas) abandoned by seeing the truths of suffering and origin, which pervade and infect all five categories of defilements within the same realm (bhūmi)',
        'All past wholesome karmas capable of maturing in any of the three realms',
        'Space (ākāśa) and the four great elements',
      ],
      correctIndex: 1,
      correctExplanation:
        'Sarvatraga-hetu consists specifically of the 11 universal anuśayas (the 7 under duḥkha-darśana-heya and 4 under samudaya-darśana-heya: satkāyadṛṣṭi, antagrāhadṛṣṭi, mithyādṛṣṭi, dṛṣṭiparāmarśa, śīlavrataparāmarśa, vicikitsā, avidyā; plus mithyādṛṣṭi, dṛṣṭiparāmarśa, vicikitsā, avidyā under samudaya). They act as homogeneous causes across different categories (nikāya) of defilement within their bhūmi.',
      teachingTakeaway:
        'Do not confuse sarvatraga-hetu ("universal among defilements") with kāraṇa-hetu ("universal across all dharmas") or the 10 mahābhūmikas!',
      distractorAnalysis: {
        0: {
          trapName: 'Etymological Guess Trap',
          whyTempting: '"Sarvatraga" means "going everywhere," matching "mahābhūmika."',
          refutation: 'In the six-hetu system, sarvatraga-hetu is strictly a technical kleśa-causation term.',
        },
        2: {
          trapName: 'Karmic Overgeneralization',
          whyTempting: 'Karma operates across realms.',
          refutation: 'Sarvatraga-hetu operates strictly within the SAME bhūmi (realm/stage), never across realms.',
        },
        3: {
          trapName: 'Physicalist Trap',
          whyTempting: 'Elements and space are physically ubiquitous.',
          refutation: 'Space and elements are kāraṇa-hetu, not sarvatraga-hetu.',
        },
      },
    },
    {
      id: 'sv-q036',
      number: 36,
      tier: 'Intermediate',
      subfield: 'four-masters-time',
      topic: 'Ghoṣaka’s Lakṣaṇānyathātva',
      sourceAnchor: 'Abhidharmakośabhāṣya V.25–26',
      stem: 'What is Ghoṣaka’s theory of lakṣaṇānyathātva, and why does the Mahāvibhāṣā criticize it?',
      options: [
        'A dharma changes its svabhāva completely at each instant; criticized as annihilationism',
        'A dharma in the present possesses the present temporal characteristic (lakṣaṇa) without being devoid of past and future characteristics, like a man attached to one woman yet not detached from others; criticized as temporal confusion (sāṃkarya)',
        'Past and future are mere mental projections; criticized as Sautrāntika heresy',
        'Only unconditioned dharmas enter time; criticized as illogical',
      ],
      correctIndex: 1,
      correctExplanation:
        'Ghoṣaka argued that a dharma always possesses all three temporal characteristics (lakṣaṇa), merely manifesting one predominantly while retaining the others—illustrated by a man attached to one woman without being detached from others. Vaibhāṣikas reject it for mixing all three temporal marks within every single moment (adhva-sāṃkarya).',
      teachingTakeaway:
        'Remember the four crisp labels: Dharmatrāta = bhāva (mode); Ghoṣaka = lakṣaṇa (characteristic); Vasumitra = avasthā (condition/kāritra); Buddhadeva = anyonya (relativity).',
      distractorAnalysis: {
        0: {
          trapName: 'Annihilationist Inversion',
          whyTempting: 'Sounds like standard Buddhist impermanence.',
          refutation: 'All four masters affirm sarvam asti (svabhāva persists).',
        },
        2: {
          trapName: 'Presentist Error',
          whyTempting: 'Mental projection is Sautrāntika.',
          refutation: 'Ghoṣaka is a Vaibhāṣika master defending pan-temporal realism.',
        },
        3: {
          trapName: 'Asaṃskṛta Reversal',
          whyTempting: 'Mixes up conditioned/unconditioned.',
          refutation: 'All four masters debate conditioned dharmas in the three times.',
        },
      },
    },
    {
      id: 'sv-q037',
      number: 37,
      tier: 'Advanced',
      subfield: 'samghabhadra-defense',
      topic: 'Saṃghabhadra on Prāpti and Ārya Continuity',
      sourceAnchor: 'Nyāyānusāra (T 1562, ch. 12); Abhidharmakośabhāṣya II.36',
      stem: 'When Vasubandhu (as Sautrāntika) objects that prāpti has no perceptible characteristic and should be replaced by latent mental seeds (bīja), how does Saṃghabhadra counter in the Nyāyānusāra?',
      options: [
        'He concedes that bīja is superior and merges Vaibhāṣika into Yogācāra',
        'He argues that Sautrāntika bīja cannot be coherently located: if bīja is identical with a present wholesome citta, a wholesome mind would contain unwholesome potential; if distinct, it simply reinvents prāpti under another name',
        'He admits prāpti is only a metaphor for bodily posture',
        'He claims prāpti is directly visible to the physical eye of an Arhat',
      ],
      correctIndex: 1,
      correctExplanation:
        'Saṃghabhadra turns the parsimony objection back onto Vasubandhu: the Sautrāntika "seed" (bīja / anudhātu) is either identical to the present wholesome citta (contradicting its wholesome nature by housing unwholesome defilement-potential) or distinct from it—in which case Sautrāntika has merely posited a disguised viprayukta-saṃskāra while refusing to name it!',
      teachingTakeaway:
        'This dialectical Tu Quoque ("Your bīja either corrupts wholesome mind or just IS prāpti in disguise!") is one of Saṃghabhadra’s sharpest arguments.',
      distractorAnalysis: {
        0: {
          trapName: 'Capitulation Fiction',
          whyTempting: 'Later Chinese traditions did synthesize Abhidharma and Yogācāra.',
          refutation: 'Saṃghabhadra fiercely attacks bīja throughout Nyāyānusāra.',
        },
        2: {
          trapName: 'Trivialization Trap',
          whyTempting: 'Posture is vijñapti-rūpa.',
          refutation: 'Saṃghabhadra defends prāpti as an authentic dravya-dharma.',
        },
        3: {
          trapName: 'Visibility Error',
          whyTempting: 'Direct realism prioritizes perception.',
          refutation: 'Viprayukta-saṃskāras are known via manovijñāna and causal inference from scriptural/soteriological necessity, never by the physical eye.',
        },
      },
    },
    {
      id: 'sv-q038',
      number: 38,
      tier: 'Basic',
      subfield: 'seventy-five-dharmas',
      topic: 'What Is Rūpa’s Defining Mark?',
      sourceAnchor: 'Abhidharmakośabhāṣya I.13, I.29',
      stem: 'What is the etymological and defining mark of rūpa (matter) in Sarvāstivāda Abhidharma—and why does avijñapti-rūpa pose an edge case?',
      options: [
        'Rūpa means "eternal atoms"; avijñapti is an exception because it is continuous',
        'Rūpa is defined by susceptibility to physical impingement/obstruction (rūpaṇa / pratighāta); the first 10 rūpas are sapratigha (obstructive), whereas avijñapti-rūpa is apratigha (non-obstructive) yet classified as rūpa because it depends on the four great elements',
        'Rūpa means "perceived by the eye"; avijñapti is perceived by the ear',
        'Rūpa means "mental image"; avijñapti is a mental image without color',
      ],
      correctIndex: 1,
      correctExplanation:
        'Following the Sūtra etymology ("rupyate iti rūpam" — it is deformed/impinged upon), the 10 manifest rūpas are sapratigha (spatially obstructive/resistant). Avijñapti-rūpa is apratigha (non-obstructive) and invisible (anidarśana), yet belongs to rūpa-skandha because it arises in strict dependence on the four mahābhūtas.',
      teachingTakeaway:
        'Master the three-way matrix of rūpa in AKBh I.29: visible & obstructive (only 1: rūpa-āyatana); invisible & obstructive (9: 5 faculties + 4 other objects); invisible & non-obstructive (1: avijñapti-rūpa).',
      distractorAnalysis: {
        0: {
          trapName: 'Atom-Eternality Error',
          whyTempting: 'Atoms are key to Vaibhāṣika physics.',
          refutation: 'Atoms are momentary in kāritra, and rūpa is defined by impingibility (rūpaṇa).',
        },
        2: {
          trapName: 'Visual Reduction Error',
          whyTempting: 'Rūpa-āyatana specifically means visible color/shape.',
          refutation: 'Rūpa-skandha includes sounds, odors, tastes, tangibles, and invisible avijñapti—not just visible objects.',
        },
        3: {
          trapName: 'Idealism Import',
          whyTempting: 'Confuses rūpa with ākāra.',
          refutation: 'Vaibhāṣika rūpa is genuinely mind-independent matter.',
        },
      },
    },
    {
      id: 'sv-q039',
      number: 39,
      tier: 'Intermediate',
      subfield: 'canon-vibhasa',
      topic: 'Kaśmīra vs. Gandhāra on Antarābhava',
      sourceAnchor: 'Abhidharmakośabhāṣya III.10–14; Mahāvibhāṣā ch. 69',
      stem: 'What was the orthodox Sarvāstivāda–Vaibhāṣika position on the intermediate existence (antarābhava) between death and rebirth?',
      options: [
        'They rejected antarābhava altogether, insisting rebirth occurs instantaneously without any intermediate state',
        'They affirmed antarābhava as a real subtle five-skandha existence (gandharva) bridging death-moment and conception-moment, lasting up to seven days or multiples thereof',
        'They held that only enlightened bodhisattvas enter antarābhava',
        'They described antarābhava as an unconditioned interval outside karma',
      ],
      correctIndex: 1,
      correctExplanation:
        'Against Theravāda (Vibhajyavāda) and Mahāsāṃghika denials, Sarvāstivāda–Vaibhāṣika vigorously defended antarābhava (intermediate existence) as a real conditioned state composed of subtle five skandhas (capable of crossing mountains unimpeded except by a mother’s womb) bridging death and rebirth.',
      teachingTakeaway:
        'The Sarvāstivāda defense of antarābhava in AKBh III.10–14 became the canonical foundation for later Tibetan bardo doctrines!',
      distractorAnalysis: {
        0: {
          trapName: 'Theravāda Position Swap',
          whyTempting: 'Theravāda famously rejects antarābhava in the Kathāvatthu.',
          refutation: 'Sarvāstivāda is the flagship Abhidharma champion of antarābhava.',
        },
        2: {
          trapName: 'Mahāyāna Restriction Fiction',
          whyTempting: 'Bardo texts often highlight advanced yogis.',
          refutation: 'All ordinary beings destined for kāma- or rūpa-dhātu (except those headed directly to avīci or immediate arūpya—nuance: arūpya beings have no rūpa antarābhava when reborn into arūpya from arūpya) undergo antarābhava.',
        },
        3: {
          trapName: 'Unconditioned Gap Error',
          whyTempting: 'Sounds like a pause between lives.',
          refutation: 'Antarābhava is fully conditioned, karmically propelled, and made of subtle skandhas.',
        },
      },
    },
    {
      id: 'sv-q040',
      number: 40,
      tier: 'Advanced',
      subfield: 'viprayukta-samskaras',
      topic: 'Asaṃjñi-samāpatti vs. Nirodha-samāpatti',
      sourceAnchor: 'Abhidharmakośabhāṣya II.42–44',
      stem: 'How do Vaibhāṣikas distinguish asaṃjñi-samāpatti (attainment of non-perception) from nirodha-samāpatti (attainment of cessation) among the 14 viprayukta-saṃskāras?',
      options: [
        'Asaṃjñi-samāpatti is attained by non-Buddhist/ordinary practitioners mistaking unconsciousness for liberation, whereas nirodha-samāpatti is attained exclusively by Buddhist Āryas (Anāgāmins and Arhats) seeking peaceful abiding',
        'Asaṃjñi-samāpatti stops only visual perception, whereas nirodha-samāpatti stops breathing',
        'Asaṃjñi-samāpatti is unconditioned, whereas nirodha-samāpatti is conditioned',
        'There is no doctrinal difference; they are synonyms for deep dreamless sleep',
      ],
      correctIndex: 0,
      correctExplanation:
        'Both are viprayukta-saṃskāra dharmas that block citta and caittas from arising. However, asaṃjñi-samāpatti (linked to the fourth dhyāna) is practiced by pṛthagjanas/non-Buddhists seeking "liberation" in unconsciousness (leading to rebirth among Asaṃjñisattvas), whereas nirodha-samāpatti (above bhavāgra) is exclusive to Āryas (Anāgāmins and Arhats) as tranquil meditative abiding.',
      teachingTakeaway:
        'Notice that despite its name ("non-perception"), asaṃjñi-samāpatti halts ALL citta and caittas, just like nirodha-samāpatti—they differ in practitioner status, stage, and karmic fruit.',
      distractorAnalysis: {
        1: {
          trapName: 'Literal Etymology Trap',
          whyTempting: 'Asaṃjñi literally means "without saṃjñā (perception)."',
          refutation: 'Vaibhāṣika explicitly states that saṃjñā is named as representative—all citta and caittas cease in both attainments.',
        },
        2: {
          trapName: 'Unconditioned Confusion',
          whyTempting: 'Nirodha sounds unconditioned.',
          refutation: 'Both attainments are conditioned viprayukta-saṃskāras.',
        },
        3: {
          trapName: 'Soteriological Collapse',
          whyTempting: 'Outwardly both look like mind-cessation.',
          refutation: 'The Buddha sharply distinguished non-Buddhist unconscious attainment from the Ārya attainment of cessation.',
        },
      },
    },
    {
      id: 'sv-q041',
      number: 41,
      tier: 'Expert',
      subfield: 'samghabhadra-defense',
      topic: 'Śrīlāta’s Anudhātu vs. Saṃghabhadra',
      sourceAnchor: 'Saṃghabhadra, Nyāyānusāra (T 1562, ch. 18, 50)',
      stem: 'Which Sautrāntika/Dārṣṭāntika master’s theory of "anudhātu" (subsidiary element/seed-trace) did Saṃghabhadra target alongside Vasubandhu in the Nyāyānusāra?',
      options: [
        'Nāgārjuna',
        'Sthavira Śrīlāta',
        'Buddhaghosa',
        'Dignāga',
      ],
      correctIndex: 1,
      correctExplanation:
        'Sthavira Śrīlāta (referred to in the Nyāyānusāra as "the Sthavira" / Shangzuo), a major Sautrāntika master of the 4th–5th century CE and likely teacher/influence on Vasubandhu, formulated the anudhātu (or pūrvānudhātu) model of karmic continuity that Saṃghabhadra painstakingly dismantled.',
      teachingTakeaway:
        'In the Nyāyānusāra, Saṃghabhadra fights on two fronts: against "the Sūtrakāra" (Vasubandhu) and "the Sthavira" (Śrīlāta).',
      distractorAnalysis: {
        0: {
          trapName: 'Madhyamaka Target Confusion',
          whyTempting: 'Nāgārjuna critiqued Vaibhāṣika categories.',
          refutation: 'Nāgārjuna taught śūnyatā, never anudhātu karmic seeds.',
        },
        2: {
          trapName: 'Theravāda Geographical Mix-Up',
          whyTempting: 'Buddhaghosa was roughly contemporary in Sri Lanka.',
          refutation: 'Buddhaghosa wrote in Pāli on Theravāda bhavaṅga, not Sautrāntika anudhātu.',
        },
        3: {
          trapName: 'Chronological Reversal',
          whyTempting: 'Dignāga is a major Sanskrit logician.',
          refutation: 'Dignāga came after Vasubandhu and Saṃghabhadra (late 5th–6th c. CE).',
        },
      },
    },
    {
      id: 'sv-q042',
      number: 42,
      tier: 'Intermediate',
      subfield: 'seventy-five-dharmas',
      topic: 'Apratisaṃkhyā-nirodha Mechanism',
      sourceAnchor: 'Abhidharmakośabhāṣya I.6b',
      stem: 'What classical illustration explains apratisaṃkhyā-nirodha (non-analytical cessation) in the Abhidharmakośabhāṣya?',
      options: [
        'A fire extinguished when a monk pours water over the coals through wisdom',
        'When your eye and attention are completely absorbed in a visible form, the sounds and odors occurring during that instant are permanently prevented from ever generating their corresponding present cognitions because their required condition-assembly has passed',
        'A monk entering deep dreamless sleep and waking up refreshed',
        'The complete annihilation of physical atoms at the end of a cosmic aeon',
      ],
      correctIndex: 1,
      correctExplanation:
        'AKBh I.6b explains apratisaṃkhyā-nirodha as the absolute blockage of future dharmas from ever arising due solely to the irrevocable absence of conditions—illustrated by sensory experiences missed forever while the mind is absorbed elsewhere.',
      teachingTakeaway:
        'Crucial nuance: apratisaṃkhyā-nirodha is NOT temporary delay (merely waiting for tomorrow’s sound); it is the permanent non-arising of THOSE specific missed moment-dharmas!',
      distractorAnalysis: {
        0: {
          trapName: 'Pratisaṃkhyā Confusion',
          whyTempting: 'Extinguishing fire is a classic Nirvāṇa image.',
          refutation: 'Cessation achieved via wisdom is pratisaṃkhyā-nirodha, not apratisaṃkhyā-nirodha.',
        },
        2: {
          trapName: 'Temporary Pause Error',
          whyTempting: 'Sleep temporarily pauses active awareness.',
          refutation: 'Apratisaṃkhyā-nirodha is an eternal, irreversible blockage of specific dharma-tokens, not a temporary pause.',
        },
        3: {
          trapName: 'Cosmic Dissolution Error',
          whyTempting: 'Cosmic dissolution destroys composite worlds.',
          refutation: 'Atoms (paramāṇus) are never annihilated into non-existence; they disperse as past/future dharmas or remain.',
        },
      },
    },
    {
      id: 'sv-q043',
      number: 43,
      tier: 'Basic',
      subfield: 'seventy-five-dharmas',
      topic: 'Four Great Elements and Tangibles',
      sourceAnchor: 'Abhidharmakośabhāṣya I.10, I.12',
      stem: 'In Vaibhāṣika physics, where are the four great elements (mahābhūta: earth, water, fire, wind) classified within the twelve sense-bases (āyatanas)?',
      options: [
        'As four independent āyatanas separate from the five sense objects',
        'Inside spraṣṭavya-āyatana (the tangible object-base), alongside seven derived tangibles',
        'Inside mana-āyatana as conceptual categories of space',
        'Inside dharma-āyatana alongside avijñapti-rūpa',
      ],
      correctIndex: 1,
      correctExplanation:
        'In Vaibhāṣika, spraṣṭavya-āyatana (tangible objects) comprises eleven items: the four great elements (earth/solidity, water/cohesion, fire/heat, wind/motion) plus seven derived tangibles (smoothness, roughness, heaviness, lightness, cold, hunger, thirst).',
      teachingTakeaway:
        'Remember: unlike Theravāda (which excludes water/āpo from tangibility!), Vaibhāṣika holds that all four mahābhūtas are directly tangible via kāyendriya!',
      distractorAnalysis: {
        0: {
          trapName: 'Independent Āyatana Invention',
          whyTempting: 'The 4 mahābhūtas are ontologically primary.',
          refutation: 'There are strictly 12 āyatanas; the 4 mahābhūtas belong inside spraṣṭavya-āyatana.',
        },
        2: {
          trapName: 'Conceptual Reduction',
          whyTempting: 'Sounds like a Kantian or Yogācāra move.',
          refutation: 'Vaibhāṣikas hold the four elements are directly felt physical reals.',
        },
        3: {
          trapName: 'Theravāda Āpo Over-extension',
          whyTempting: 'Theravāda places āpo-dhātu inside dhammāyatana as non-tangible.',
          refutation: 'Vaibhāṣika explicitly affirms water (cohesion) IS tangible (contrary to Theravāda), placing all four inside spraṣṭavya-āyatana.',
        },
      },
    },
    {
      id: 'sv-q044',
      number: 44,
      tier: 'Advanced',
      subfield: 'causation-epistemology',
      topic: 'Puruṣakāra-phala (Effort Fruit)',
      sourceAnchor: 'Abhidharmakośabhāṣya II.56',
      stem: 'Which two of the six Vaibhāṣika causes produce puruṣakāra-phala ("human-effort / active-agency fruit")?',
      options: [
        'Vipāka-hetu and kāraṇa-hetu',
        'Sahabhū-hetu (simultaneous cause) and saṃprayuktaka-hetu (associated cause)',
        'Sabhāga-hetu and sarvatraga-hetu',
        'Only kāraṇa-hetu operating through unconditioned space',
      ],
      correctIndex: 1,
      correctExplanation:
        'In AKBh II.56, puruṣakāra-phala is the specific fruit of sahabhū-hetu and saṃprayuktaka-hetu (analogous to immediate vigorous co-operation), whereas sabhāga and sarvatraga yield niṣyanda-phala, vipāka yields vipāka-phala, and kāraṇa yields adhipati-phala.',
      teachingTakeaway:
        'Don’t let the everyday word "puruṣakāra" (human exertion) fool you—in the technical six-hetu-to-five-phala grid, it is specifically paired with the two simultaneous causes!',
      distractorAnalysis: {
        0: {
          trapName: 'Moral Effort Confusion',
          whyTempting: '"Human effort" sounds like karmic action (vipāka-hetu).',
          refutation: 'Vipāka-hetu yields vipāka-phala; kāraṇa-hetu yields adhipati-phala.',
        },
        2: {
          trapName: 'Flow-Fruit Mix-Up',
          whyTempting: 'Both are intra-stream causes.',
          refutation: 'Sabhāga and sarvatraga yield niṣyanda-phala (outflow fruit).',
        },
        3: {
          trapName: 'Unconditioned Misattribution',
          whyTempting: 'Space allows movement.',
          refutation: 'Unconditioned dharmas never produce puruṣakāra-phala as active simultaneous agents.',
        },
      },
    },
    {
      id: 'sv-q045',
      number: 45,
      tier: 'Intermediate',
      subfield: 'seventy-five-dharmas',
      topic: 'The Two Akuśala-mahābhūmikas',
      sourceAnchor: 'Abhidharmakośabhāṣya II.26',
      stem: 'Which pair constitutes the two akuśala-mahābhūmika caittas—present in every unwholesome (akuśala) mind-moment, yet absent from merely neutral-defiled (nivṛtāvyākṛta) states?',
      options: [
        'Greed (rāga) and hatred (pratigha)',
        'Shamelessness (āhrīkya) and disregard for moral consequences/censure (anapatrāpya)',
        'Sloth (styāna) and restlessness (auddhatya)',
        'Ignorance (avidyā) and doubt (vicikitsā)',
      ],
      correctIndex: 1,
      correctExplanation:
        'Vaibhāṣika counts exactly two akuśala-mahābhūmikas: āhrīkya (lack of conscience/self-respect) and anapatrāpya (lack of moral dread/regard for others). Unlike the six kleśa-mahābhūmikas (which also appear in upper-realm neutral-defiled minds), these two accompany strictly unwholesome (akuśala) states.',
      teachingTakeaway:
        'Notice the exact symmetry with the wholesome list: hrī and apatrāpya are among the 10 kuśala-mahābhūmikas; their opposites āhrīkya and anapatrāpya are the 2 akuśala-mahābhūmikas!',
      distractorAnalysis: {
        0: {
          trapName: 'Three Poisons Guess',
          whyTempting: 'Greed and hatred are the primary unwholesome roots.',
          refutation: 'Rāga and pratigha never co-arise in the same single moment (so neither is universal to all unwholesome minds); both are classified under the 8 aniyatas.',
        },
        2: {
          trapName: 'Kleśa-mahābhūmika Substitution',
          whyTempting: 'Styāna and auddhatya are unwholesome-feeling hindrances.',
          refutation: 'Styāna and auddhatya belong to the 6 kleśa-mahābhūmikas, occurring even in nivṛtāvyākṛta minds.',
        },
        3: {
          trapName: 'Anuśaya Substitution',
          whyTempting: 'Ignorance and doubt are classic root defilements.',
          refutation: 'Avidyā/moha is a kleśa-mahābhūmika; vicikitsā is an aniyata.',
        },
      },
    },
    {
      id: 'sv-q046',
      number: 46,
      tier: 'Expert',
      subfield: 'samghabhadra-defense',
      topic: 'Saṃghabhadra on Direct Perception & Atom-Clusters',
      sourceAnchor: 'Nyāyānusāra (T 1562, ch. 4, 13)',
      stem: 'How does Saṃghabhadra counter Vasubandhu’s Sautrāntika argument that a single external atom (paramāṇu) is imperceptible and therefore an aggregate (saṃghāta) cannot be directly perceived as a real object?',
      options: [
        'He concedes that only mental representations (ākāra) are ever perceived',
        'He argues that while an isolated atom is beyond sense-capacity, a real ordered collection of paramāṇus (saṃcaya / saṃghāta) jointly functions as a real perceptual ālambana without collapsing into a single unreal projection',
        'He claims single isolated atoms ARE plainly visible to ordinary human eyes',
        'He abandons paramāṇu theory and adopts continuous fluid matter',
      ],
      correctIndex: 1,
      correctExplanation:
        'Saṃghabhadra distinguishes an isolated atom (below threshold) from an assembled spatial array (saṃcaya) of real atoms acting cooperatively (eka-kārya) as a perceptual object—defending direct realism of aggregated external reals against both Sautrāntika representationalism and early Yogācāra anti-atomism.',
      teachingTakeaway:
        'Dignāga later attacks Saṃghabhadra’s saṃcaya defense directly in the Ālambanaparīkṣā—showing that Saṃghabhadra’s Nyāyānusāra sits right at the pivot between Abhidharma and Mahāyāna epistemology!',
      distractorAnalysis: {
        0: {
          trapName: 'Representationalist Surrender',
          whyTempting: 'Matches Dignāga/Vasubandhu.',
          refutation: 'Saṃghabhadra rejects sākāra representationalism categorically.',
        },
        2: {
          trapName: 'Hyper-Empiricist Absurdity',
          whyTempting: 'Direct realism about atoms.',
          refutation: 'All Buddhist atomists agree a single paramāṇu is atīndriya (supersensible) to ordinary eyes.',
        },
        3: {
          trapName: 'Anti-Atomist Fiction',
          whyTempting: 'Avoids atomic geometry.',
          refutation: 'Paramāṇu realism is non-negotiable for Kaśmīra Vaibhāṣika.',
        },
      },
    },
    {
      id: 'sv-q047',
      number: 47,
      tier: 'Intermediate',
      subfield: 'canon-vibhasa',
      topic: 'The Mahāvibhāṣā and Kaniṣka’s Council',
      sourceAnchor: 'Xuanzang, Datang Xiyuji; Mahāvibhāṣā colophons (T 1545)',
      stem: 'According to Buddhist historical tradition (preserved by Xuanzang and Paramārtha), under which Kuṣāṇa ruler and in which region was the Abhidharmamahāvibhāṣā compiled?',
      options: [
        'Under Aśoka in Pāṭaliputra (3rd c. BCE)',
        'Under Kaniṣka I in Kaśmīra (c. 2nd c. CE), led by elders such as Vasumitra and Pārśva',
        'Under Harṣavardhana at Nālandā (7th c. CE)',
        'Under Vaṭṭagāmaṇi Abhaya in Sri Lanka (1st c. BCE)',
      ],
      correctIndex: 1,
      correctExplanation:
        'Traditional accounts connect the compilation of the Abhidharmamahāvibhāṣā (commenting on the Jñānaprasthāna) with the Kaśmīra Council sponsored by the Kuṣāṇa emperor Kaniṣka I (c. 2nd c. CE), traditionally presided over by Vasumitra and Pārśva (with Aśvaghoṣa also associated with literary polishing in some accounts).',
      teachingTakeaway:
        'This "Fourth Council" of the Sarvāstivāda tradition is completely distinct from the Theravāda Fourth Council at Āloka Vihāra in Sri Lanka!',
      distractorAnalysis: {
        0: {
          trapName: 'Aśokan Council Confusion',
          whyTempting: 'Pāṭaliputra is associated with Moggaliputta Tissa and the Kathāvatthu.',
          refutation: 'Aśoka’s council predates the Jñānaprasthāna and Mahāvibhāṣā by centuries.',
        },
        2: {
          trapName: 'Xuanzang Era Swap',
          whyTempting: 'Xuanzang translated the Mahāvibhāṣā during the 7th century.',
          refutation: 'Xuanzang translated an already ancient 2nd-century CE treatise.',
        },
        3: {
          trapName: 'Theravāda Fourth Council Mix-Up',
          whyTempting: 'Both are numbered "Fourth Council" in their respective traditions.',
          refutation: 'Vaṭṭagāmaṇi’s council wrote down the Pāli Tipiṭaka in Sri Lanka, unrelated to Kaśmīra Vaibhāṣika.',
        },
      },
    },
    {
      id: 'sv-q048',
      number: 48,
      tier: 'Basic',
      subfield: 'seventy-five-dharmas',
      topic: 'Jīvitendriya as Viprayukta-saṃskāra',
      sourceAnchor: 'Abhidharmakośabhāṣya II.45a',
      stem: 'Why do Vaibhāṣikas classify jīvitendriya (the vital faculty or life-force) as a cittaviprayukta-saṃskāra rather than as rūpa or citta?',
      options: [
        'Because sentient beings possess a permanent immortal soul',
        'Because life continues in the formless realm (ārūpya-dhātu, devoid of rūpa) and during meditative cessation (nirodha-samāpatti, devoid of citta), so life-duration cannot reduce to either matter or mind alone',
        'Because jīvitendriya is identical with breath (prāṇa)',
        'Because plants and rocks also possess jīvitendriya',
      ],
      correctIndex: 1,
      correctExplanation:
        'If life (āyus / jīvitendriya) were physical rūpa, beings in the formless realm (ārūpya-dhātu) would be dead; if it were mental citta, an Ārya in nirodha-samāpatti (where mind ceases) would die! Hence jīvitendriya must be a real dharma disjoined from both matter and mind.',
      teachingTakeaway:
        'This is one of the cleanest logical justifications for a viprayukta-saṃskāra: neither rūpa (absent in ārūpya) nor citta (absent in nirodha-samāpatti) covers all living durations!',
      distractorAnalysis: {
        0: {
          trapName: 'Ātman/Jīva Confusion',
          whyTempting: 'Jīva means soul in Jainism and Vedānta.',
          refutation: 'Vaibhāṣika jīvitendriya is an impermanent, karmically projected conditioned dharma (vipāka-phala) lasting only one lifetime.',
        },
        2: {
          trapName: 'Breath Reduction Trap',
          whyTempting: 'Breath is literally called prāṇa/vital force in Indian thought.',
          refutation: 'Breath (āśvāsa-praśvāsa) is physical wind-rūpa and ceases in the fourth dhyāna without killing the meditator.',
        },
        3: {
          trapName: 'Jain/Animist Extension',
          whyTempting: 'Modern biology considers plants alive.',
          refutation: 'Buddhist Abhidharma restricts jīvitendriya strictly to sentient beings (sattvākhya).',
        },
      },
    },
    {
      id: 'sv-q049',
      number: 49,
      tier: 'Advanced',
      subfield: 'causation-epistemology',
      topic: 'How Many Dharmas Support One Moment of Rūpa?',
      sourceAnchor: 'Abhidharmakośabhāṣya II.22',
      stem: 'In Vaibhāṣika physics, what is the minimum number of ultimate material dharmas (dravyas) bound together in any single atomic molecule (saṃghāta-paramāṇu) of non-sensory, soundless external matter in the desire realm (kāma-dhātu)?',
      options: [
        'One single pure earth-atom standing alone',
        'Eight dravya-atoms co-existing inseparably: the 4 mahābhūtas plus 4 upādāya-rūpas (color/shape, odor, taste, and tangibility)',
        'Four dravya-atoms only (earth, water, fire, wind)',
        'Eleven dravya-atoms including avijñapti-rūpa',
      ],
      correctIndex: 1,
      correctExplanation:
        'AKBh II.22 establishes the famous octad rule (aṣṭadravyaka): in kāma-dhātu, the minimal external material cluster (when devoid of sense-faculty and sound) invariably contains 8 inseparable dravyas—the 4 great elements (earth, water, fire, wind) and 4 derived qualities (rūpa, gandha, rasa, spraṣṭavya). Adding a body-faculty makes 9; adding another sense-faculty makes 10.',
      teachingTakeaway:
        'Contrast this directly with Theravāda’s suddhaṭṭhaka (pure octad): Theravāda counts 4 elements + color, odor, taste, and NUTRIMENT (ojā), whereas Vaibhāṣika counts tangibility (spraṣṭavya) instead of nutriment!',
      distractorAnalysis: {
        0: {
          trapName: 'Isolated Atom Fallacy',
          whyTempting: 'Nyāya-Vaiśeṣika allows isolated single-element atoms.',
          refutation: 'Vaibhāṣika insists no mahābhūta ever arises alone without the other three and the four sensible qualities.',
        },
        2: {
          trapName: 'Element-Only Reduction',
          whyTempting: 'Mistakenly drops sensible qualities.',
          refutation: 'Every piece of kāma-dhātu matter inherently has color, odor, taste, and touch.',
        },
        3: {
          trapName: 'Over-Counting Error',
          whyTempting: '11 is the total number of rūpa categories.',
          refutation: 'External stones do not have eyes, ears, or avijñapti-rūpa.',
        },
      },
    },
    {
      id: 'sv-q050',
      number: 50,
      tier: 'Expert',
      subfield: 'samghabhadra-defense',
      topic: 'Why Vaibhāṣikas Reject One-Moment Perception of Sound/Objects vs. Sautrāntika',
      sourceAnchor: 'Nyāyānusāra (T 1562, ch. 1–4); Abhidharmakośabhāṣya I.42',
      stem: 'Why does Saṃghabhadra insist that an object-dharma and the sensory consciousness apprehending it can co-exist in the same present moment (against the Sautrāntika premise that a cause must strictly precede its cognitive effect)?',
      options: [
        'Because he denies the principle of kṣaṇikatva (momentariness) for external objects, holding stones last for years',
        'Because under sahabhū-hetu (simultaneous causation) and saṃcaya perception, a present object and sense-faculty cooperate simultaneously at t₁ to ground direct perception (nirākāra-pratyakṣa), whereas sequential cognition of a vanished object would collapse direct perception into inference',
        'Because consciousness travels faster than time',
        'Because only past dharmas can be seen by the physical eye',
      ],
      correctIndex: 1,
      correctExplanation:
        'Saṃghabhadra affirms strict momentariness (kṣaṇikatva) of conditioned dharmas, yet deploys simultaneous causality (sahabhū-hetu / simultaneous ālambana-indriya cooperation) to explain how a present perceptual consciousness directly grasps a present external aggregate—warning that Sautrāntika’s sequential delay destroys genuine pratyakṣa (reducing all perception to inference of a dead past).',
      teachingTakeaway:
        'This pinpoints the profound epistemological stakes of simultaneous causation: without sahabhū-hetu, direct realism (pratyakṣa) collapses into representationalism!',
      distractorAnalysis: {
        0: {
          trapName: 'Duration Denial Error',
          whyTempting: 'Sthiti (duration) is one of the 4 saṃskṛta-lakṣaṇas.',
          refutation: 'Vaibhāṣika agrees all conditioned dharmas perish in one moment (one kṣaṇa); sthiti merely maintains the dharma during its single instant of kāritra.',
        },
        2: {
          trapName: 'Rhetorical Dodge',
          whyTempting: 'Sounds clever.',
          refutation: 'Purely metaphorical; Saṃghabhadra argues rigorously via sahabhū-hetu.',
        },
        3: {
          trapName: 'Sense-Time Inversion',
          whyTempting: 'Past dharmas ARE cognized by manovijñāna.',
          refutation: 'In Vaibhāṣika, the five physical senses ONLY apprehend present objects (AKBh I.29–42); only manovijñāna apprehends past and future objects.',
        },
      },
    },
  ],
};

export default suite;
