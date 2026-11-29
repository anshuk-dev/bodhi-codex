import type { PhilosophySuite } from '../../types/philosophy.ts';

const theravadaAbhidhammaSuite: PhilosophySuite = {
  id: 'theravada-abhidhamma',
  code: '06',
  title: 'Theravāda Abhidhamma & Vibhajjavāda',
  subtitle: 'Kathāvatthu, 24 Paṭṭhāna Conditions, Cittavīthi & Buddhaghosa’s Visuddhimagga',
  group: 'Sectarianism & Abhidharma',
  guideWords: 'CITTAVĪTHI — PAṬṬHĀNA',
  summary:
    'Theravāda Abhidhamma and the Vibhajjavāda ("Doctrine of Analysis") tradition represent one of world philosophy’s most rigorous attempts to construct a non-substantialist, process-relational phenomenology of experience and liberation. Emerging out of the canonical Suttapiṭaka matrices (mātikā) and reaching systematic canonical form in the seven books of the Pāli Abhidhammapiṭaka (Sattappakaraṇa), the tradition deconstructs the commonsense world of enduring persons and solid objects (paññatti, conceptual conventions) into four irreducible analytical realities (paramattha-dhamma): consciousness (citta), 52 mental factors (cetasika), 28 material phenomena (rūpa), and the unconditioned element (nibbāna). Unlike Sarvāstivāda-Vaibhāṣika realism—which affirms pan-temporal existence (sarvam asti) across past, present, and future—Theravāda Vibhajjavāda defended in the Kathāvatthu maintains strict presentism, rejects any ultimate person (puggalavāda), denies an intermediate existence (antarābhava), and asserts the irreversibility of Arahantship. In the Paṭṭhāna, linear single-cause explanations are replaced by a twenty-fourfold matrix of conditional relations (paccaya), while the post-canonical Aṭṭhakathā commentarial tradition of Buddhaghosa (Visuddhimagga, Aṭṭhasālinī) and later compendia such as Anuruddha’s Abhidhammatthasaṅgaha and Ledi Sayadaw’s Paramatthadīpanī integrate momentary sub-process ontology (uppāda-ṭhiti-bhaṅga, rūpa-kalāpas), the seventeen-moment cognitive sequence (cittavīthi) anchored in the life-continuum (bhavaṅga), and the seven stages of purification (satta visuddhi) culminating in insight knowledge (vipassanā-ñāṇa).',
  primarySources: [
    'Dhammasaṅgaṇī (Enumeration of Dhammas, Abhidhammapiṭaka Book I)',
    'Vibhaṅga (Book of Analysis, Abhidhammapiṭaka Book II)',
    'Dhātukathā (Discourse on Elements, Abhidhammapiṭaka Book III)',
    'Puggalapaññatti (Designation of Persons, Abhidhammapiṭaka Book IV)',
    'Kathāvatthu (Points of Controversy, attributed to Moggaliputta Tissa, Book V)',
    'Yamaka (Book of Pairs, Abhidhammapiṭaka Book VI)',
    'Paṭṭhāna / Mahāpakaraṇa (Book of Conditional Relations, Abhidhammapiṭaka Book VII)',
    'Visuddhimagga (The Path of Purification, Buddhaghosa, 5th c. CE)',
    'Aṭṭhasālinī (Commentary on the Dhammasaṅgaṇī, Buddhaghosa)',
    'Abhidhammāvatāra (Introduction to Abhidhamma, Buddhadatta, 5th c. CE)',
    'Abhidhammatthasaṅgaha (Compendium of Abhidhamma, Ācariya Anuruddha, c. 11th–12th c. CE)',
    'Paramatthadīpanī (Exposition of Ultimate Realities, Ledi Sayadaw, 1897)',
  ],
  etymologyLexicon: [
    {
      term: 'Paramattha-dhamma',
      transliteration: 'परमत्थ-धम्म (Pāli) / परमार्थ-धर्म (Skt.)',
      tradition: 'Theravāda Abhidhamma',
      meaning: 'Ultimate reality; phenomena irreducible by further conceptual analysis (citta, cetasika, rūpa, nibbāna), possessing an intrinsic analytical mark (sabhāva) without implying eternal substance.',
      source: 'Abhidhammatthasaṅgaha I.2; Aṭṭhasālinī 38',
      contrastTerm: 'Paññatti (conceptual designation / conventional construct)',
      teachingCue: 'Explain paramattha as "irreducible experiential event-type" rather than "eternal metaphysical substance."',
    },
    {
      term: 'Vibhajjavāda',
      transliteration: 'विभज्जवाद (Pāli) / विभज्यवाद (Skt.)',
      tradition: 'Early Theravāda / Third Council',
      meaning: 'The "Doctrine of Analysis" or "Distinctionism" (from vibhajjati, to divide/analyze); the methodological stance refusing blanket answers to ambiguous questions and distinguishing conditioned from unconditioned dhammas.',
      source: 'Kathāvatthu-aṭṭhakathā; Samantapāsādikā; MN 99 Subha Sutta',
      contrastTerm: 'Ekāṃśavāda / Sarvāstivāda (pan-temporal realism)',
      teachingCue: 'Show how Vibhajjavāda begins as a Sutta dialectical method (vibhajja-vyākaraṇa) and matures into Abhidhamma taxonomy.',
    },
    {
      term: 'Bhavaṅga',
      transliteration: 'भवङ्ग (Pāli: bhava + aṅga)',
      tradition: 'Theravāda Abhidhamma Psychology',
      meaning: 'Factor or constituent of existence; the passive, subliminal life-continuum of resultant consciousness (vipāka-citta) maintaining existential continuity between active cognitive cycles (cittavīthi) and between rebirth-linking and death.',
      source: 'Paṭṭhāna I; Visuddhimagga XIV.114; Abhidhammatthasaṅgaha IV.1–8',
      contrastTerm: 'Vīthi-citta (active cognitive-process consciousness)',
      teachingCue: 'Contrast bhavaṅga (a momentary resultant stream taking the prior death-proximate object) with a timeless Ātman or Yogācāra ālayavijñāna storehouse.',
    },
    {
      term: 'Cittavīthi',
      transliteration: 'चित्तवीथि (Pāli: citta + vīthi)',
      tradition: 'Theravāda Cognitive Theory',
      meaning: 'Lit. "street" or "course of consciousness"; the ordered, law-governed sequence of momentary mental events (usually spanning 17 mind-moments in full sense-door perception) from initial disturbance of bhavaṅga to karmic impulsion (javana) and registration.',
      source: 'Visuddhimagga XIV.115–124; Abhidhammatthasaṅgaha IV',
      contrastTerm: 'Vīthimutta-citta (process-free consciousness: paṭisandhi, bhavaṅga, cuti)',
      teachingCue: 'Use the classic mango-simile (Āmba-upamā) from Aṭṭhasālinī to map each phase from sleeping traveler to tasting the fruit.',
    },
    {
      term: 'Paccaya',
      transliteration: 'पच्चय (Pāli) / प्रत्यय (Skt.)',
      tradition: 'Paṭṭhāna Relational Ontology',
      meaning: 'Condition or supporting relation (from paṭi + i, "moving toward/depending upon"); that by which a conditioned dhamma (paccayuppanna) arises or persists in its present function.',
      source: 'Paṭṭhāna I.1 (Paccayuddesa & Paccayaniddesa)',
      contrastTerm: 'Paccayuppanna-dhamma (conditionally arisen phenomenon)',
      teachingCue: 'Emphasize that one event is simultaneously sustained by a network of distinct paccayas rather than one monolithic "cause."',
    },
    {
      term: 'Sabhāva',
      transliteration: 'सभाव (Pāli: sa + bhāva) / स्वभाव (Skt.)',
      tradition: 'Theravāda Commentarial Ontology',
      meaning: 'Intrinsic nature or unique defining characteristic (salakkhaṇa) by which a dhamma is distinguished from others (e.g., hardness of paṭhavī, experiencing of citta)—explicitly equated with emptiness of self-existence in Abhidhamma commentaries.',
      source: 'Aṭṭhasālinī 39; Visuddhimagga VIII.246; Paramatthadīpanī',
      contrastTerm: 'Parabhāva (extrinsic nature) / Sarvāstivāda dravya-svabhāva',
      teachingCue: 'Clarify why Theravāda sabhāva (epistemic/analytic specificity) is not the independent, self-sufficient svabhāva refuted by Nāgārjuna.',
    },
    {
      term: 'Paññatti',
      transliteration: 'पञ्ञत्ति (Pāli) / प्रज्ञप्ति (Skt.)',
      tradition: 'Theravāda Semantics & Two Truths',
      meaning: 'Conceptual designation, convention, or mental construct; either that which makes known (nāma-paññatti, name/term) or that which is made known as a composite/abstraction (attha-paññatti, e.g., "chariot," "person," "space").',
      source: 'Puggalapaññatti; Abhidhammatthasaṅgaha VIII.29–32; Paramatthamañjūsā',
      contrastTerm: 'Paramattha-dhamma (ultimate analytical reality)',
      teachingCue: 'Point out that paññatti is not "false illusion" in everyday speech, but lacks causal efficacy (kicca) of its own.',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Four Paramatthas, Conventional vs. Ultimate, and the Seven Books',
      competency:
        'Distinguish citta, cetasika, rūpa, and nibbāna from conventional designations (paññatti), and state the distinct subject matter of each of the seven canonical Abhidhamma treatises.',
      diagnosticCheck:
        'Given everyday nouns like "anger," "table," "time," and "heat," classify each into paramattha (which category?) or paññatti without conflating them.',
    },
    {
      tier: 'Intermediate',
      focus: 'Cittavīthi Architecture, Bhavaṅga, and Kamma-Vipāka Taxonomy',
      competency:
        'Trace the 17-moment sense-door cognitive process (pañcadvāra-vīthi), identify which moments are vipāka, kiriya, or karmically active javana, and map the 89/121 cittas and 52 cetasikas.',
      diagnosticCheck:
        'Explain why sensory perception itself (cakkhu-viññāṇa) is ethically neutral vipāka while ethical volition (cetanā) only generates new kamma in the seven javana moments.',
    },
    {
      tier: 'Advanced',
      focus: '24 Paṭṭhāna Conditions, Kalāpa Ontology, and Kathāvatthu Dialectics',
      competency:
        'Apply the 24 paccayas to simultaneous mind-body interactions (e.g., sahajāta, aññamañña, pacchājāta, vippayutta) and reconstruct Moggaliputta Tissa’s refutations of Pudgalavāda, Sarvāstivāda, and antarābhava.',
      diagnosticCheck:
        'Show how mind conditions a prior-born body via pacchājāta-paccaya, whereas a sense-organ conditions sensory consciousness via purejāta-paccaya.',
    },
    {
      tier: 'Expert',
      focus: 'Sabhāva Debates, Sub-Moment Dynamics, Visuddhimagga Insight, and Ledi Sayadaw',
      competency:
        'Evaluate Theravāda sabhāva against Vaibhāṣika svabhāva and Mādhyamika śūnyatā, trace Ledi Sayadaw’s Paramatthadīpanī critique of Sumaṅgala’s ṭīkā on ṭhiti and sabhāva, and map Satta Visuddhi onto lokuttara cittavīthi.',
      diagnosticCheck:
        'Reconstruct why Buddhaghosa and Ledi Sayadaw disagree with naive readings of khaṇa-ṭhiti and how ekacittakkhaṇika-paṭiccasamuppāda reconciles momentariness with dependent arising.',
    },
  ],
  coreConcepts: [
    {
      id: 'citta-ultimate',
      name: 'Citta (Consciousness as Pure Cognizing Event)',
      tier: 'Basic',
      subfield: 'paramattha-vs-pannatti',
      definition:
        'Citta is the first paramattha-dhamma: the bare act of cognizing or knowing an object (ārammaṇa-vijānana-lakkhaṇa). It never arises alone without cetasikas (mental factors), yet is analytically distinguished as the subjective organizer of 89 (or 121 by jhāna-division) classes.',
      intuitiveAnalogy:
        'Like clear water that takes the color of whatever dye is mixed into it—yet without water, the dyes have no medium in which to blend and act.',
      mechanism:
        'Each citta arises for a single mind-moment (cittakkhaṇa) with a single object, a single physical base (in five-sense/material planes, vatthu), and an accompanying constellation of cetasikas (ekuppāda, ekanirodha, ekālambana, ekavatthuka). It is classified by plane (kāmāvacara, rūpāvacara, arūpāvacara, lokuttara) and nature (akusala, kusala, vipāka, kiriya).',
      nuanceAndEdgeCases:
        'Unlike a Cartesian ego or enduring soul, citta is not an owner behind cognition—citta IS the momentary knowing event itself. Moreover, in arūpaloka (formless) realms, citta arises without a physical heart-base (hadayavatthu), demonstrating non-reductive dual-aspect process dependency rather than crude materialism.',
      argueAndTeachPlaybook:
        'When students equate citta with "the brain" or "a witnessing Ātman," ask: "Does the knowing occur without an object? If knowing changes every time its object or feeling changes, what remains constant besides the bare functional definition of knowing?"',
      linkedConceptIds: ['cetasika-52', 'bhavanga-continuum', 'cittavithi-17-moments'],
      linkedSuiteIds: ['buddhavacana-nikayas', 'yogacara-cittamatra'],
      primarySource: 'Dhammasaṅgaṇī (Cittuppāda-kaṇḍa); Abhidhammatthasaṅgaha Ch. I',
      recallAnchor: '89/121 classes; 4 planes (kāma, rūpa, arūpa, lokuttara); never arises without at least 7 sabbacittasādhāraṇa cetasikas.',
    },
    {
      id: 'cetasika-52',
      name: 'Cetasika (52 Mental Factors)',
      tier: 'Basic',
      subfield: 'paramattha-vs-pannatti',
      definition:
        'Cetasikas are the 52 mental concomitants (feeling, perception, volition, greed, wisdom, etc.) that co-arise, co-cease, and share the exact object and base with citta, coloring its qualitative, cognitive, and ethical character.',
      intuitiveAnalogy:
        'If citta is a royal executive who knows a document, the cetasikas are the ministers—contact opens the file, feeling registers pleasure/pain, perception tags it, and volition signs the executive order.',
      mechanism:
        'Divided into 13 ethically variable factors (aññasamāna: 7 universal sabbacittasādhāraṇa + 6 occasional pakiṇṇaka), 14 unwholesome factors (akusala: 4 universal moha/ahirika/anottappa/uddhacca + 3 greed-group + 4 hatred-group + 3 sloth/torpor/doubt), and 25 beautiful factors (sobhana: 19 universal + 3 abstinences + 2 illimitables + paññā).',
      nuanceAndEdgeCases:
        'Cetanā (volition) is present in EVERY citta (among the 7 universals), even in vipāka and kiriya moments—meaning not all cetanā produces new kamma! Only cetanā in kusala and akusala javanas is karmically generative (kammābhisaṅkhāra).',
      argueAndTeachPlaybook:
        'Use the "universal 7" (phassa, vedanā, saññā, cetanā, ekaggatā, jīvitindriya, manasikāra) to show how Theravāda deconstructs even simple sensory awareness into seven cooperative micro-functions.',
      linkedConceptIds: ['citta-ultimate', 'cetana-javana-kamma', 'ekuppada-fourfold-conascence'],
      linkedSuiteIds: ['early-buddhist-praxis', 'sarvastivada-vaibhasika'],
      primarySource: 'Abhidhammatthasaṅgaha Ch. II; Dhammasaṅgaṇī §1–§159',
      recallAnchor: '52 = 13 Aññasamāna (7+6) + 14 Akusala + 25 Sobhana (19+3+2+1).',
    },
    {
      id: 'rupa-28',
      name: 'Rūpa (28 Material Phenomena)',
      tier: 'Basic',
      subfield: 'paramattha-vs-pannatti',
      definition:
        'Rūpa is the third paramattha-dhamma: materiality defined by resistance/deformability (ruppana-lakkhaṇa), comprising 4 great primaries (mahābhūta) and 24 derived material phenomena (upādā-rūpa), categorized into 18 concretely produced (nipphanna) and 10 non-concrete (anipphanna) properties.',
      intuitiveAnalogy:
        'Think of the 4 mahābhūtas not as Greek chemistry ("bricks of dirt and puddles"), but as dynamic physical behaviors: solidity/extension (earth), cohesion (water), thermal/maturation energy (fire), and oscillation/support (wind).',
      mechanism:
        'The 4 primaries (paṭhavī, āpo, tejo, vāyo) always co-arise inseparably (avinibbhoga) within minimal material clusters (kalāpas). Only the 18 nipphanna-rūpas (4 primaries + 5 sense sensitivities + 4 sense-objects [note: tangible = earth/fire/wind] + 2 sex-faculties + heart-base + life-faculty + nutriment) have intrinsic sabhāva suitable for vipassanā contemplation; the 10 anipphanna-rūpas (space, 2 intimations, 3 mutabilities, 4 characteristics of origination/continuity/decay/impermanence) are structural modes or boundaries.',
      nuanceAndEdgeCases:
        'Crucially, "tangible object" (phoṭṭhabba) in Theravāda Abhidhamma is NOT a separate derived rūpa—it is directly three of the four primaries (paṭhavī, tejo, vāyo), whereas cohesion (āpo) cannot be touched directly and is known only by inference/mind-door! Also, sound (sadda) is not part of the basic octad (suddhaṭṭhaka), arising only in special 9-fold sound kalāpas.',
      argueAndTeachPlaybook:
        'Challenge physicalist intuitions: Theravāda rūpa is defined phenomenologically by changeability under opposing conditions (ruppati), and three of the four primaries are directly experienced in bodily touch.',
      linkedConceptIds: ['rupa-kalapa', 'sabhava-analytic', 'paramattha-vs-pannatti'],
      linkedSuiteIds: ['buddhavacana-nikayas', 'sarvastivada-vaibhasika'],
      primarySource: 'Dhammasaṅgaṇī (Rūpa-kaṇḍa); Visuddhimagga XIV.34–80; Abhidhammatthasaṅgaha Ch. VI',
      recallAnchor: '28 = 4 Mahābhūta + 24 Upādā-rūpa; 18 Nipphanna (vipassanā-eligible) + 10 Anipphanna.',
    },
    {
      id: 'nibbana-asankhata',
      name: 'Nibbāna (Unconditioned Ultimate Reality)',
      tier: 'Intermediate',
      subfield: 'paramattha-vs-pannatti',
      definition:
        'Nibbāna is the fourth paramattha-dhamma: the sole unconditioned element (asaṅkhata-dhātu), free from origination, decay, and dissolution (uppāda-ṭhiti-bhaṅga-rahita), realized directly as the object (ārammaṇa) of supramundane path and fruition consciousness (magga-phala).',
      intuitiveAnalogy:
        'Like the quiet stillness that is revealed when a roaring fire goes out—not a spatial location or a cosmic deity, yet genuinely knowable by the Noble Eightfold Path.',
      mechanism:
        'Analytically distinguished into sa-upādisesa-nibbāna (extinction of defilements while the five aggregates produced by past kamma persist in an Arahant) and an-upādisesa-nibbāna (cessation of the aggregates at the Arahant’s parinibbāna without rebirth). In the Paṭṭhāna, Nibbāna serves as an ārammaṇa-paccaya (object condition) and ārammaṇādhipati for lokuttara cittas, proving it is a genuine paramattha rather than mere non-existence (abhāva-paññatti).',
      nuanceAndEdgeCases:
        'Theravāda strongly opposes the Sautrāntika claim (critiqued via Kathāvatthu debates and Abhidhamma commentaries) that Nibbāna is merely an absence or conceptual negation (abhāva-mātra). Because magga-citta cannot take a non-existent paññatti as an experiential object to uproot anusayas, Nibbāna must be a real, positive unconditioned dhamma—yet strictly non-mind, non-matter, and non-creator.',
      argueAndTeachPlaybook:
        'Ask: "If Nibbāna were pure nothingness, how could supramundane wisdom take it as an ārammaṇa-paccaya?" Distinguish "unconditioned positive reality" from both "annihilation" and "Advaitic cosmic self."',
      linkedConceptIds: ['citta-ultimate', 'lokuttara-magga-phala', 'patthana-24-overview'],
      linkedSuiteIds: ['buddhavacana-nikayas', 'sautrantika-critique'],
      primarySource: 'Dhammasaṅgaṇī §1409–1416; Visuddhimagga XVI.64–74; Kathāvatthu I.6 / IX.2',
      recallAnchor: 'Sole asaṅkhata paramattha; object of magga/phala; sa-upādisesa vs. an-upādisesa.',
    },
    {
      id: 'pannatti-twofold',
      name: 'Paññatti (Twofold Conceptual Designation)',
      tier: 'Intermediate',
      subfield: 'paramattha-vs-pannatti',
      definition:
        'Paññatti comprises conventional concepts and linguistic designations that lack intrinsic sabhāva and causal efficacy, divided into attha-paññatti (meaning-concepts made known by convention, such as "house," "person," "time") and nāma-paññatti (the names or phonetic signs that designate them).',
      intuitiveAnalogy:
        'A "constellation" like Orion: the stars (paramatthas) shine and exert gravity, while the mythic hunter drawn connecting them (attha-paññatti) and the word "Orion" (nāma-paññatti) are real conventions useful for navigation, not extra stars.',
      mechanism:
        'Conventional concepts arise when mind-door processes synthesize sequential or spatial aggregates of paramatthas (e.g., samūha-paññatti for collections like "forest," santati-paññatti for continuities like "person," disā/kāla-paññatti for space and time). Both concepts and names are necessary for Vinaya ethics, pedagogy, and samatha meditation objects (like kasiṇas and mettā toward "beings"), yet vipassanā must penetrate through paññatti to paramattha.',
      nuanceAndEdgeCases:
        'Abhidhammatthasaṅgaha VIII.32 draws a subtle symmetry: nāma-paññatti is "that which makes known" (paññāpanato), while attha-paññatti is "that which is made known" (paññāpiyattā). Neither enters the 24 Paṭṭhāna relations as a primary causal producer—except when a concept (like a kasiṇa sign or "person") functions as an object-condition (ārammaṇa-paccaya) for a mind-door consciousness!',
      argueAndTeachPlaybook:
        'Never dismiss paññatti as "worthless illusion." Show that Puggalapaññatti devotes an entire canonical Abhidhamma book to types of persons because ethical and soteriological speech requires conventional precision.',
      linkedConceptIds: ['paramattha-vs-pannatti', 'sabhava-analytic', 'ghana-fourfold-compactness'],
      linkedSuiteIds: ['early-sectarianism', 'nagarjuna-madhyamaka'],
      primarySource: 'Puggalapaññatti-aṭṭhakathā; Abhidhammatthasaṅgaha VIII.29–32',
      recallAnchor: 'Attha-paññatti (the meant construct) vs. Nāma-paññatti (the naming expression); still serves as ārammaṇa-paccaya.',
    },
    {
      id: 'sattappakarana-overview',
      name: 'Sattappakaraṇa (The Seven Canonical Abhidhamma Books)',
      tier: 'Basic',
      subfield: 'seven-canonical-books',
      definition:
        'The canonical Theravāda Abhidhammapiṭaka consists of seven treatises—Dhammasaṅgaṇī, Vibhaṅga, Dhātukathā, Puggalapaññatti, Kathāvatthu, Yamaka, and Paṭṭhāna—forming a progressive architectural sweep from analytical taxonomy to exhaustive conditional synthesis.',
      intuitiveAnalogy:
        'Think of them as an anatomical atlas (Dhammasaṅgaṇī), physiological manual (Vibhaṅga), cross-indexing database (Dhātukathā), social-role lexicon (Puggalapaññatti), courtroom cross-examination (Kathāvatthu), formal logic validator (Yamaka), and systems-network engineering (Paṭṭhāna).',
      mechanism:
        'The first two books establish the elements and frameworks (mātikā-driven enumeration and eighteen analyses); the middle pair maps containment relations across khandhas/āyatanas/dhātus and clarifies conventional person-talk; Kathāvatthu defends Vibhajjavāda orthodoxy against rival schools; Yamaka tests logical convertibility and scope through paired positive/negative questions; and Paṭṭhāna synthesizes all dhammas in living dynamic interaction via 24 conditional relations.',
      nuanceAndEdgeCases:
        'According to the Aṭṭhasālinī, the Buddha contemplated the seven books (especially the boundless Paṭṭhāna) during the fourth week after Awakening in the Ratanaghara, preached Abhidhamma in Tāvatiṃsa heaven to his mother Māyādevī, and gave the summary method (naya) to Sāriputta, who taught it to his pupils—explaining why Kathāvatthu’s mātikā is attributed to the Buddha while its full expansion was spoken by Moggaliputta Tissa at the Third Council.',
      argueAndTeachPlaybook:
        'Students often confuse the Pāli Abhidhamma seven books with the Sarvāstivāda seven books (Jñānaprasthāna + six pādas). Point out that ONLY Kathāvatthu is shared in polemical focus—the two canons developed independently from early mātikās.',
      linkedConceptIds: ['dhammasangani-matika', 'kathavatthu-atthamukha', 'patthana-24-overview'],
      linkedSuiteIds: ['councils-and-canonization', 'sarvastivada-vaibhasika'],
      primarySource: 'Aṭṭhasālinī 1–32; Samantapāsādikā; Pāli Abhidhammapiṭaka',
      recallAnchor: 'Dhammasaṅgaṇī, Vibhaṅga, Dhātukathā, Puggalapaññatti, Kathāvatthu, Yamaka, Paṭṭhāna.',
    },
    {
      id: 'bhavanga-continuum',
      name: 'Bhavaṅga (Life-Continuum Consciousness)',
      tier: 'Intermediate',
      subfield: 'cittavithi-bhavanga',
      definition:
        'Bhavaṅga is the passive, resultant (vipāka) stream of consciousness that sustains the continuity of an individual existence whenever no active sense-door or mind-door cognitive process (cittavīthi) is occurring, such as in deep dreamless sleep or in the micro-gaps between perceptual episodes.',
      intuitiveAnalogy:
        'Like the steady idle-hum of an engine or the blank background carrier frequency between radio broadcasts—not an unchanging soul, yet keeping the biological-mental stream unbroken.',
      mechanism:
        'At the moment of conception, a kamma-produced resultant citta acts as paṭisandhi (rebirth-linking), taking as its object the kamma, kamma-sign (kammanimitta), or destiny-sign (gatinimitta) of the final death-proximate javanas of the previous life. Throughout the entire lifespan, every bhavaṅga moment is an exact replica (same citta-type, same cetasikas, same object) of that paṭisandhi, and the final moment of that life is cuti (death), also identical in type and object.',
      nuanceAndEdgeCases:
        'Because bhavaṅga is vipāka, it generates zero new kamma and does not cognize present sensory objects! Whenever a sensory stimulus strikes a sense-door, bhavaṅga vibrates (bhavaṅga-calana) and is arrested (bhavaṅgupaccheda) so an active cittavīthi can run. Note: the Aṭṭhasālinī links bhavaṅga to the Aṅguttara Nikāya’s "luminous mind" (pabhassaraṃ cittaṃ, AN 1.49), interpreted by Theravāda as the natural uncorrupted baseline of bhavaṅga prior to defiled javanas—distinct from Mahāyāna Buddha-nature.',
      argueAndTeachPlaybook:
        'Distinguish bhavaṅga sharply from Yogācāra ālayavijñāna: bhavaṅga cannot run simultaneously alongside active visual/mental consciousness (cittas occur strictly sequentially, one at a time), nor does it store karmic seeds (bīja).',
      linkedConceptIds: ['cittavithi-17-moments', 'patisandhi-bhavanga-cuti', 'pabhassara-citta-theravada'],
      linkedSuiteIds: ['early-sectarianism', 'yogacara-cittamatra'],
      primarySource: 'Visuddhimagga XIV.114–124; Aṭṭhasālinī 140; Abhidhammatthasaṅgaha IV–V',
      recallAnchor: 'Paṭisandhi = Bhavaṅga = Cuti in citta-type and object; strictly sequential, non-simultaneous with active vīthi.',
    },
    {
      id: 'patthana-24-overview',
      name: 'Paṭṭhāna Twenty-Four Paccayas (Conditional Matrix)',
      tier: 'Intermediate',
      subfield: 'patthana-24-conditions',
      definition:
        'The Paṭṭhāna ("Origination / Great Book") analyzes all conditioned dhammas not as isolated billiard balls, but as nodes within twenty-four overlapping modes of conditionality (paccaya)—ranging from root-conditioning (hetu) and object-conditioning (ārammaṇa) to conascence (sahajāta), postnascence (pacchājāta), repetition (āsevana), and non-disappearance (avigata).',
      intuitiveAnalogy:
        'Like a biological ecosystem supporting a single leaf: sunlight (prenascence), soil nutrients (support), DNA (root), and neighboring cells (mutuality) operate simultaneously—no single "cause" works in isolation.',
      mechanism:
        'Every conditional relation has three terms: the conditioning dhamma (paccaya), the conditioned dhamma (paccayuppanna), and what stands outside that relation (paccanīka). The Paṭṭhāna permutes all 24 paccayas across the 22 triplets (tikas) and 100 couplets (dukas) in four grand modes (anuloma, paccanīya, anuloma-paccanīya, paccanīya-anuloma), demonstrating that dependent arising operates simultaneously, sequentially, mind-to-mind, mind-to-matter, and matter-to-mind.',
      nuanceAndEdgeCases:
        'A common mistake is assuming all 24 paccayas must precede their effect in time. In fact, sahajāta (conascence), aññamañña (mutuality), sampayutta (association), and vipāka operate simultaneously; purejāta precedes; and pacchājāta (postnascence) operates RETROACTIVELY in the sense that a later-arisen mental state conditions and sustains earlier-arisen materiality!',
      argueAndTeachPlaybook:
        'Walk learners through a single moment of anger or mindfulness and identify at least six active paccayas (hetu, ārammaṇa, anantara, sahajāta, nissaya, atthi) to dissolve naive monocausal thinking.',
      linkedConceptIds: ['sahajata-annamanna', 'pacchajata-vs-purejata', 'patthana-4-master-synthesis'],
      linkedSuiteIds: ['buddhavacana-nikayas', 'chinese-buddhist-schools'],
      primarySource: 'Paṭṭhāna (Paccayuddesa & Paccayaniddesa); Abhidhammatthasaṅgaha Ch. VIII',
      recallAnchor: '24 Paccayas: simultaneous (sahajāta), prior (purejāta/anantara), and postnascent (pacchājāta); reducible to 4 in Ch. VIII.',
    },
    {
      id: 'satta-visuddhi-map',
      name: 'Satta Visuddhi (Seven Stages of Purification)',
      tier: 'Basic',
      subfield: 'commentarial-visuddhimagga',
      definition:
        'Adapted by Buddhaghosa from the Rathavinīta Sutta (MN 24) as the structural spine of the Visuddhimagga, the Seven Purifications map the entire Buddhist path across Morality (Sīla), Concentration (Samādhi), and Wisdom (Paññā) from ethical restraint to supramundane Awakening.',
      intuitiveAnalogy:
        'Seven relay-chariots (the simile of MN 24): no single chariot takes King Pasenadi all the way to Sāketa, yet each delivers him cleanly to the next until he reaches the palace gate (Anupādā-parinibbāna).',
      mechanism:
        'Stage 1 (Sīla-visuddhi: purification of virtue) stabilizes ethical restraint; Stage 2 (Citta-visuddhi: purification of mind) attains access concentration (upacāra) or absorption (appanā-samādhi); Stages 3–6 execute vipassanā—discerning mind-matter (Diṭṭhi-visuddhi), discerning conditions (Kaṅkhāvitaraṇa), discerning true vs. false path amid insight-corruptions (Maggāmagga-ñāṇadassana), and progressing through the nine insight knowledges (Paṭipadā-ñāṇadassana); Stage 7 (Ñāṇadassana-visuddhi) is the four supramundane paths (magga-ñāṇa).',
      nuanceAndEdgeCases:
        'Note the crucial distinction between the Rathavinīta Sutta’s structural scaffolding and Buddhaghosa’s Abhidhamma integration: Stage 3–6 systematically plug Abhidhamma paramatthas (khandha, kalāpa, 24 paccayas, 16 vipassanā-ñāṇas) directly into meditative phenomenology, turning Abhidhamma from abstract metaphysics into a practical diagnostic map.',
      argueAndTeachPlaybook:
        'Emphasize that Stage 5 (Maggāmagga) specifically guards against spiritual materialism: mistaking luminous bliss, rapture, and calm (vipassanūpakkilesa) for Enlightenment itself.',
      linkedConceptIds: ['vipassana-nana-16', 'vipassanupakkilesa-10', 'visuddhimagga-structure'],
      linkedSuiteIds: ['early-buddhist-praxis', 'buddhist-modernism-reform'],
      primarySource: 'Visuddhimagga Ch. I–XXIII; Majjhima Nikāya 24 (Rathavinīta Sutta)',
      recallAnchor: '1 Sīla, 2 Citta, 3 Diṭṭhi, 4 Kaṅkhāvitaraṇa, 5 Maggāmagga, 6 Paṭipadā, 7 Ñāṇadassana (Four Paths).',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-matika-to-patthana',
      title: 'From Sutta Mātikā to the Dynamic Matrix of the Paṭṭhāna',
      subfield: 'seven-canonical-books',
      arcSummary:
        'Traces how early mnemonic lists (mātikā) evolved across the seven Abhidhamma books from static analytical inventory to a fully interconnected relational web.',
      synthesisTakeaway:
        'Abhidhamma begins with deconstructive naming (Dhammasaṅgaṇī) only so it can reconstruct living relationality without a substantial self (Paṭṭhāna).',
      linkedConceptIds: ['sattappakarana-overview', 'patthana-24-overview'],
      steps: [
        {
          stepNumber: 1,
          label: 'Sutta Mātikā Seed',
          thinkerOrText: 'Dīgha/Majjhima Nikāya (Saṅgīti Sutta DN 33, Anupada Sutta MN 111)',
          claim: 'Numerical lists of wholesome/unwholesome factors and Sāriputta’s real-time meditative parsing of jhāna factors provide the proto-Abhidhamma template.',
          transitionWhy: 'Oral preservation required systematic cross-indexing of sutta terms without narrative ambiguity.',
        },
        {
          stepNumber: 2,
          label: 'Static Enumeration & Definition',
          thinkerOrText: 'Dhammasaṅgaṇī & Vibhaṅga',
          claim: 'Everything is sorted under 22 triplets and 100 couplets, then analyzed by Sutta, Abhidhamma, and Interrogative methods.',
          transitionWhy: 'Once phenomena are isolated into paramatthas, one must clarify how they map onto khandhas, āyatanas, dhātus, and linguistic conventions.',
        },
        {
          stepNumber: 3,
          label: 'Relational Inclusion & Logical Verification',
          thinkerOrText: 'Dhātukathā, Puggalapaññatti & Yamaka',
          claim: 'Dhātukathā tests inclusion/association, Puggalapaññatti isolates conventional person-talk, and Yamaka ensures airtight bidirectional logical precision.',
          transitionWhy: 'Static taxonomy and logic alone still tempt thinkers to reify dhammas as self-standing atoms unless causality is mapped exhaustively.',
        },
        {
          stepNumber: 4,
          label: 'Dynamic Conditional Synthesis',
          thinkerOrText: 'Paṭṭhāna (Mahāpakaraṇa)',
          claim: 'Every paramattha arises solely through 24 overlapping modes of conditionality (paccaya), turning the inventory back into interdependent process.',
          transitionWhy: 'The final book closes the circle: analysis never ends in atomism, but in conditional emptiness of self.',
        },
      ],
    },
    {
      id: 'chain-perceptual-cycle',
      title: 'The Seventeen-Moment Eye-Door Cognitive Cycle (Cakkhu-dvāra-vīthi)',
      subfield: 'cittavithi-bhavanga',
      arcSummary:
        'Follows a single visual cognition from passive subliminal life-continuum through passive reception, executive decision, karmic impulsion, and residual registration.',
      synthesisTakeaway:
        'Ethical agency (kamma) occurs only in the late javana phase, after four layers of unconscious, resultant sensory processing have already concluded.',
      linkedConceptIds: ['bhavanga-continuum', 'citta-ultimate', 'cetasika-52'],
      steps: [
        {
          stepNumber: 1,
          label: 'Subliminal Disruption (Moments 1–3)',
          thinkerOrText: 'Visuddhimagga XIV; Abhidhammatthasaṅgaha IV',
          claim: 'A visible form impacts eye-sensitivity during Atīta-bhavaṅga (1), causing Bhavaṅga-calana (2) and arresting it at Bhavaṅgupaccheda (3).',
          transitionWhy: 'The passive continuum must yield to an active orienting consciousness to register an external object.',
        },
        {
          stepNumber: 2,
          label: 'Passive Sensory Reception & Investigation (Moments 4–7)',
          thinkerOrText: 'Pañcadvārāvajjana → Cakkhu-viññāṇa → Sampaṭicchana → Santīraṇa',
          claim: 'Five-door adverting (kiriya) turns toward the eye-door, followed by bare seeing (vipāka), receiving (vipāka), and investigating (vipāka).',
          transitionWhy: 'Pure sensory reception has no moral agency; an evaluative determination must choose how to respond.',
        },
        {
          stepNumber: 3,
          label: 'Determination & Karmic Impulsion (Moments 8–14)',
          thinkerOrText: 'Voṭṭhapana → 7 Javanas',
          claim: 'Voṭṭhapana (kiriya) determines the object’s character, triggering seven identical javana moments—the sole locus where kusala or akusala kamma is forged.',
          transitionWhy: 'Why seven? The first javana conditions the second via āsevana-paccaya (repetition), building momentum up to the fourth/seventh before subsiding.',
        },
        {
          stepNumber: 4,
          label: 'Registration & Return to Continuum (Moments 15–17)',
          thinkerOrText: '2 Tadārammaṇas → Bhavaṅga',
          claim: 'For a very great kāmāvacara object, two tadārammaṇa (vipāka) moments briefly savor the object before the stream sinks back into bhavaṅga.',
          transitionWhy: 'Because the physical rūpa of the eye-base and visible object lasts exactly 17 mind-moments, the full cycle matches materiality’s lifespan.',
        },
      ],
    },
    {
      id: 'chain-insight-to-path',
      title: 'From Conceptual Reality to Supramundane Path in the Visuddhimagga',
      subfield: 'commentarial-visuddhimagga',
      arcSummary:
        'Maps the cognitive transformation by which a meditator dismantles compactness (ghana), witnesses dissolution (bhaṅga), reaches equanimity toward formations, and switches object to Nibbāna.',
      synthesisTakeaway:
        'Liberation occurs not by cultivating pleasant states forever, but by an abrupt lineage-change (gotrabhū) in a single appanā-vīthi where consciousness drops conditioned formations for Nibbāna.',
      linkedConceptIds: ['satta-visuddhi-map', 'nibbana-asankhata', 'pannatti-twofold'],
      steps: [
        {
          stepNumber: 1,
          label: 'Shattering Compactness (Diṭṭhi & Kaṅkhāvitaraṇa Visuddhi)',
          thinkerOrText: 'Visuddhimagga XVIII–XIX',
          claim: 'Analytical insight breaks down the illusion of solid self (samūha-ghana) into distinct nāma and rūpa conditioned by past ignorance, craving, and kamma.',
          transitionWhy: 'Seeing what phenomena are and what conditions them enables direct observation of their arising and passing.',
        },
        {
          stepNumber: 2,
          label: 'Rise, Fall, and Pure Dissolution (Udayabbaya → Bhaṅga-ñāṇa)',
          thinkerOrText: 'Visuddhimagga XX–XXI',
          claim: 'After overcoming the 10 pseudo-enlightenment defilements (vipassanūpakkilesa), attention sharpens exclusively on the incessant vanishing (bhaṅga) of every dhamma.',
          transitionWhy: 'Witnessing universal dissolution naturally provokes existential terror (bhaya), danger (ādīnava), and disenchantment (nibbidā).',
        },
        {
          stepNumber: 3,
          label: 'Equanimity Toward Formations (Saṅkhārupekkhā-ñāṇa)',
          thinkerOrText: 'Visuddhimagga XXI.61–73',
          claim: 'Disenchantment matures into balanced, fear-free equanimity that neither clings to nor flees conditioned saṅkhāras, preparing the mind for the three gateways of liberation.',
          transitionWhy: 'Only when the mind becomes wholly impartial toward all conditioned phenomena can it release its grip and pivot to the unconditioned.',
        },
        {
          stepNumber: 4,
          label: 'Lineage-Change & Path-Fruition (Gotrabhū → Magga → Phala)',
          thinkerOrText: 'Visuddhimagga XXII; Abhidhammatthasaṅgaha IV.23–25',
          claim: 'Within one supramundane javana series, parikamma–upacāra–anuloma take a conditioned Three-Marks object, gotrabhū crosses to Nibbāna, magga cuts fetters, and 2–3 phala moments immediately follow.',
          transitionWhy: 'This single cognitive sequence collapses centuries of samsāric habit by cutting root defilements irreversibly.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-kv-refutation-puggalavada',
      title: 'Kathāvatthu Refutation of the Ultimate Person (Puggalakathā)',
      subfield: 'kathavatthu-logic',
      proponent: 'Sakavādin (Moggaliputta Tissa / Theravāda Vibhajjavādin)',
      sourceWork: 'Kathāvatthu I.1 (Puggalakathā)',
      premises: [
        'P1: Every genuine ultimate reality (saccikaṭṭha-paramattha) is identifiable either as one of the conditioned aggregates/elements (rūpa, vedanā, saññā, saṅkhāra, viññāṇa) or as the unconditioned Nibbāna.',
        'P2: The Pudgalavādin concedes that the puggala is neither identical with the five aggregates nor wholly separate from them, nor identical with Nibbāna.',
        'P3: Whatever is known in the ultimate sense must stand in a determinate identity/difference relation to the known ultimate categories (form, feeling, etc.).',
      ],
      bridgeRule:
        'Contraposition / Exhaustive Disjunctive Elimination (anuloma-paṭikamma): If X is known as a saccikaṭṭha-paramattha, X must be apprehensible like rūpa or vedanā; denying the consequent forces denial of the antecedent.',
      conclusion:
        'Therefore, the puggala is not apprehended as a genuine ultimate reality (paramattha), and functions strictly as a conventional designation (paññatti) dependent on the aggregates.',
      steelmanVersion:
        'The Vātsīputrīya/Sammatīya Paravādin argues that the puggala is an "ineffable" (avaktavya) reality neither identical to nor different from the skandhas—like fire to fuel—needed to explain moral responsibility, memory, and samsāric continuity without falling into either eternalism (uccheda-avoidance) or annihilationism.',
      classicObjection:
        'Paravādin Reply: The Buddha repeatedly speaks of "one person arising in the world for the welfare of the many" (ekapuggalo) and "the bearer of the burden" (bhārahāra, SN 22.22); denying any real puggala turns the Buddha’s own suttas into nonsense and destroys karmic accountability.',
      counterReply:
        'Sakavādin Rejoinder: Sutta expressions like "person" and "burden-bearer" belong to conventional teaching (sammuti-desanā / vohāra-vacana), as confirmed by the Bhārahāra Sutta itself defining the "taking up of the burden" as craving (taṇhā) and the "laying down" as cessation. Moral continuity is sustained by causal-conditional succession (paccaya-santati) without positing an ineffable third entity.',
      seminarDebateMove:
        'Ask the Pudgalavādin: "Is your puggala conditioned (saṅkhata) or unconditioned (asaṅkhata)?" Since neither category admits an ineffable middle in Vibhajjavāda logic, they are forced into contradiction.',
      teachingAnalogy:
        'Like a "fist" relative to the five fingers: you cannot separate the fist from the fingers, nor is the fist a sixth finger—it is a real practical arrangement (paññatti), not a sixth ultimate substance.',
    },
    {
      id: 'arg-kv-against-sarvam-asti',
      title: 'Kathāvatthu Refutation of Pan-Temporal Existence (Sarvam Asti)',
      subfield: 'kathavatthu-logic',
      proponent: 'Sakavādin (Theravāda Vibhajjavādin)',
      sourceWork: 'Kathāvatthu I.6 (Sabbam atthī ti kathā)',
      premises: [
        'P1: The Sarvāstivādin asserts that past and future dhammas exist simultaneously right now in their intrinsic nature (atītaṃ atthi, anāgataṃ atthi).',
        'P2: Whatever exists in the present moment possesses presentness; if a past dhamma exists now, either it has abandoned its pastness (becoming present) or past and present collapse into indistinguishable coexistence.',
        'P3: By Vibhajjavāda analysis, "to exist" for a conditioned dhamma means precisely to perform present causal activity (uppāda-ṭhiti-bhaṅga in the present moment); past means "ceased/gone" (niruddha), future means "unborn" (ajātā).',
      ],
      bridgeRule:
        'Modal-Temporal Consistency Rule: A conditioned dhamma cannot simultaneously possess mutually exclusive temporal qualifiers (niruddha-ceased AND vattamāna-existing now).',
      conclusion:
        'Therefore, past and future dhammas do not exist in reality; only present conditioned dhammas and the timeless unconditioned Nibbāna exist.',
      steelmanVersion:
        'The Sarvāstivādin distinguishes a dharma’s enduring essence (svabhāva / dravya) from its fleeting causal efficacy (kāritra): a past thought no longer exercises present kāritra, yet still exists as an object of retrospective cognition and a bearer of karmic debt.',
      classicObjection:
        'Sarvāstivādin Reply: If past and future do not exist at all, how can memory (anussati) take a past object, or how can a past good/bad action bear fruit decades later? Every cognition requires an existent object (ālambana)!',
      counterReply:
        'Sakavādin Rejoinder: Memory takes a mental representation or conceptual object (paññatti / past-conditioned trace in the present stream) as its ārammaṇa-paccaya—not an actually existing past substance sitting in a temporal warehouse! Likewise, kamma operates via asynchronous kamma-condition (nānākkhaṇika-kamma-paccaya) where past volition generates present potentiality/ripening without remaining in existence.',
      seminarDebateMove:
        'Press the Sarvāstivādin on kāritra: "Does kāritra itself exist in past, present, and future?" If yes, infinite regress; if no, then something non-eternal exists outside svabhāva, breaking their system.',
      teachingAnalogy:
        'A burned-out match still explains why the kettle is hot right now—we do not need the live flame to remain hiding in an invisible "past room" for the heat to exist.',
    },
    {
      id: 'arg-no-antarabhava',
      title: 'Theravāda Rejection of the Intermediate State (Antarābhava)',
      subfield: 'cittavithi-bhavanga',
      proponent: 'Moggaliputta Tissa & Buddhaghosa',
      sourceWork: 'Kathāvatthu VIII.2 (Antarābhavakathā); Visuddhimagga XVII.163–166',
      premises: [
        'P1: Every mental moment is immediately followed by the next mental moment through proximity condition (anantara-paccaya) and contiguity condition (samanantara-paccaya) with zero temporal gap between cittas.',
        'P2: The final death-consciousness (cuti-citta) of one life is immediately succeeded in the very next cittakkhaṇa by the rebirth-linking consciousness (paṭisandhi-citta) of the next existence.',
        'P3: Canonical sutta texts declare only three/four realms of existence (kāma, rūpa, arūpa) and immediate destinies (e.g., ānantarika kamma taking effect immediately after death), leaving no ontological room for an uncounted fourth/liminal bhava.',
      ],
      bridgeRule:
        'Anantara-Paccaya Continuity Principle: Where cuti immediately conditions paṭisandhi in the next mind-moment, no multi-day or seven-week intermediate existence can intervene.',
      conclusion:
        'Therefore, there is no intermediate existence (antarābhava) between death and rebirth.',
      steelmanVersion:
        'Sarvāstivāda, Sammatīya, and Tibetan traditions cite the gandhabba (AN/MN), the seven-day antarāparinibbāyin (AN 7.52 / SN 46.3), and the Kutūhalasālā Sutta (SN 44.9: "being carried over by craving") as proof of a subtle intermediate body seeking suitable parents.',
      classicObjection:
        'Opponent Objection: If a dying person in London is instantly reborn in Tokyo—or as a hungry ghost—without traveling in an antarābhava, how do we explain the Kutūhalasālā Sutta’s claim that when a being leaves one body and has not yet arisen in another, craving is its fuel?',
      counterReply:
        'Theravāda Reply: First, citta is non-spatial—paṭisandhi does not "travel through air" from London to Tokyo; kamma-conditioned materiality arises instantaneously at the new site just as an echo arises or a seal stamps wax. Second, the Kutūhalasālā Sutta refers metaphorically to the dying moment (when craving fuels the transition to the next body), and antarāparinibbāyin means attaining parinibbāna "mid-span" within a Pure Abode lifespan, not in a post-mortem limbo.',
      seminarDebateMove:
        'Show how this debate splits Buddhist schools purely over metaphysics of mental continuity: if anantara-paccaya tolerates zero gap between cuti and paṭisandhi, antarābhava becomes structurally redundant.',
      teachingAnalogy:
        'Like a reflection appearing instantly in a mirror across the room when a lamp is held up: no little "reflection-ghost" flies through the air between the flame and the glass.',
    },
  ],
  operationalAnalysis: {
    id: 'protocol-cittavithi-paramattha-parsing',
    title: 'Four-Step Paramattha & Cittavīthi Diagnostic Protocol',
    subfield: 'paramattha-vs-pannatti',
    purpose:
      'To dissect any complex human emotional or perceptual episode ("I felt angry when insulted") into ultimate realities (paramatthas), conventional overlays (paññattis), cognitive-process phases (cittavīthi), and active Paṭṭhāna conditions.',
    steps: [
      {
        phase: '1. Strip Paññatti Overlays',
        operation: 'Separate conventional concepts ("I," "enemy," "insulting sentence," "five minutes") from raw experiential paramatthas.',
        edgeCaseFailure: 'Treating the linguistic story ("he insulted me") as an ultimate parameter rather than a mind-door conceptual construct (attha-paññatti) serving only as ārammaṇa-paccaya.',
      },
      {
        phase: '2. Parse Cittavīthi Sequence',
        operation: 'Trace the transition from ear-door hearing (sota-viññāṇa, strictly vipāka, neutral) through mind-door concept recognition (manodvāra-vīthi) to the seven dosa-rooted javanas.',
        edgeCaseFailure: 'Blaming the sensory ear-consciousness or feeling-tone for the anger, forgetting that kamma only ignites in the subsequent javana phase.',
      },
      {
        phase: '3. Inventory Citta, Cetasika & Rūpa',
        operation: 'Identify the exact citta class (e.g., domanassa-sahagata paṭigha-sampayutta asankhārika/sasaṅkhārika), its 20/22 cetasikas (including domanassa, dosa, issā/macchariya), and cittaja-rūpa shifts (heat, facial tension).',
        edgeCaseFailure: 'Confusing unpleasant bodily feeling (dukkha kāya-vedanā) with mental grief/aversion (domanassa-vedanā + dosa).',
      },
      {
        phase: '4. Map Key Paṭṭhāna Paccayas',
        operation: 'Pinpoint which conditions drove the flare-up: ārammaṇa (the remembered sound-concept), pakatūpanissaya (latent habit), āsevana (mutual reinforcement across javanas 1–7), and sahajāta/aññamañña among the dosa cetasikas.',
        edgeCaseFailure: 'Explaining the anger by a single linear cause ("he made me angry") instead of a multi-conditional matrix.',
      },
    ],
    workedCase: {
      scenario:
        'A practitioner hears a sharp critique during a seminar, feels heat in the chest, and snaps back defensively before regretting it two seconds later.',
      diagnosis:
        'The physical sound wave (sadda-rūpa) triggers an ear-door vīthi (kiriya āvajjana → neutral vipāka sota-viññāṇa). Subsequent rapid mind-door vīthis synthesize the phonetic sequence into a conventional "personal attack" (nāma/attha-paññatti). Triggered by pakatūpanissaya (pride-habit), dosa-mūla javanas erupt (dosa + domanassa + māna-adjacent memory), generating heat-element (tejo-dhātu) cittaja-rūpa in the heart-base and vocal intimation (vacī-viññatti). Regret then arises in a fresh mind-door vīthi via kukkucca (worry) still rooted in aversion—until yoniso manasikāra breaks the repetition (āsevana) chain.',
    },
    applyInDebateOrTeaching:
      'Use this 4-step protocol to prove that Abhidhamma is clinical self-knowledge rather than dry scholasticism: recognizing that "hearing" is vipāka while "snapping" is javana creates the exact cognitive wedge needed for satipaṭṭhāna.',
  },
  wisdomOutline: [
    'Paramattha is analytical irreducibility, not eternal substance: every conditioned ultimate reality vanishes in the very moment it arises.',
    'Paññatti is not error—it is a necessary map; error is mistaking the map’s borders ("person," "solid thing") for ultimate causal agents.',
    'Sensory experience (pañca-viññāṇa) is purely vipāka—resultant and ethically neutral; only the seven javana moments forge new kamma.',
    'Bhavaṅga flows so cleanly between thoughts that we hallucinate a permanent "self" sitting behind the screen.',
    'Where linear causality looks for one culprit, the Paṭṭhāna reveals twenty-four simultaneous and sequential conditions holding each moment aloft.',
    'Theravāda sabhāva distinguishes one functional process from another (hardness vs. cohesion); it never confers independent self-existence.',
    'The Visuddhimagga turns Abhidhamma taxonomy into soteriological surgery: knowing nāma-rūpa (Diṭṭhi-visuddhi) strips away the ego before insight ever faces dissolution (bhaṅga).',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Vipāka vs. Javana Ethical Bifurcation',
        subfield: 'cittavithi-bhavanga',
        mechanics:
          'Theravāda strictly separates passive karmic receipt (vipāka: paṭisandhi, bhavaṅga, pañca-viññāṇa, sampaṭicchana, santīraṇa, tadārammaṇa, cuti) from active karmic generation (kusala/akusala javanas) and ethically inert function (kiriya).',
        canonicalExamples: [
          'Painful physical touch (kāya-viññāṇa) is unwholesome-resultant vipāka, NOT akusala-kamma.',
          'An Arahant experiences painful vipāka (e.g., Moggallāna’s beating) but responds with kiriya-javanas that accrue zero future rebirth.',
        ],
        recognitionCue: 'Whenever an Abhidhamma question asks whether a sensory consciousness or bhavaṅga creates kamma, the answer is ALWAYS no.',
        teachingHook: 'Ask students: "Why doesn’t stubbing your toe create bad kamma, while swearing at the table does?"',
        linkedConceptIds: ['bhavanga-continuum', 'citta-ultimate'],
      },
      {
        name: 'Threefold Method (Suttanta, Abhidhamma, Pañhāpucchaka)',
        subfield: 'seven-canonical-books',
        mechanics:
          'Demonstrated systematically in the Vibhaṅga: first analyzing a doctrine through conventional Sutta discourse, then re-analyzing it strictly via ultimate Abhidhamma triplets/couplets, and finally cross-examining every element through exhaustive question-matrices.',
        canonicalExamples: [
          'Khandha-vibhaṅga comparing Sutta five aggregates with Abhidhamma paramattha classifications.',
          'Paṭiccasamuppāda-vibhaṅga shifting from multi-life Sutta sequence to single-moment (ekacittakkhaṇika) co-arising.',
        ],
        recognitionCue: 'Look for contrast between person/world-oriented phrasing (Suttanta) and strict dhamma-only phrasing (Abhidhamma-bhājanīya).',
        teachingHook: 'Show how Theravāda never discards Sutta teachings; it translates them across two levels of analytical resolution.',
        linkedConceptIds: ['sattappakarana-overview', 'pannatti-twofold'],
      },
      {
        name: 'Multi-Directional Conditionality (Not Just Past-to-Present)',
        subfield: 'patthana-24-conditions',
        mechanics:
          'Rather than modeling causation solely as temporal A-preceding-B, the Paṭṭhāna recognizes simultaneous mutual conditioning (sahajāta, aññamañña), prior-born support (purejāta), and later-born mental support of existing matter (pacchājāta).',
        canonicalExamples: [
          'Four mahābhūtas mutually conditioning one another via sahajāta and aññamañña.',
          'Mind-moments sustaining a living body via pacchājāta-paccaya.',
        ],
        recognitionCue: 'Questions testing whether mental factors condition each other concurrently or whether mind can condition pre-existing matter.',
        teachingHook: 'Draw a 3-column timeline (Before, Simultaneous, After) and slot purejāta, sahajāta, and pacchājāta onto it.',
        linkedConceptIds: ['patthana-24-overview'],
      },
      {
        name: 'Deconstruction of Compactness (Ghana-vinibbhoga)',
        subfield: 'sabhava-momentary-ontology',
        mechanics:
          'Everyday perception mistakes rapid sequences and clusters for singular solids due to fourfold compactness (santati, samūha, kicca, ārammaṇa). Both kalāpa theory and vipassanā dismantle compactness into momentary micro-events.',
        canonicalExamples: [
          'A "torch-circle" (alāta-cakka) appearing continuous through rapid whirling.',
          'Breaking a "hand" down into octad kalāpas and 17-moment visual processes.',
        ],
        recognitionCue: 'Appears wherever meditation or ontology explains how non-self aggregates appear as a unitary "thing" or "self."',
        teachingHook: 'Compare ghana-saññā to watching a 60fps movie and mistaking sequential frames for continuous motion.',
        linkedConceptIds: ['rupa-28', 'satta-visuddhi-map'],
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'early-sectarianism',
        targetSuiteTitle: 'Eighteen Nikāya Schools & Schisms',
        bridgeConcept: 'Kathāvatthu Polemics & Vibhajjavāda Identity',
        structuralParallel:
          'Kathāvatthu provides the earliest extant internal Theravāda record of debates with Pudgalavādins, Sarvāstivādins, and Mahāsāṃghikas over Arahant fallibility and Buddha-nature.',
        keyContrast:
          'While early sectarianism surveys the split across 18 schools sociologically and doxographically, Theravāda Abhidhamma formalizes the Vibhajjavāda refutations into a rigorous logical template (aṭṭhamukha).',
        teachingBridge:
          'Pair Mahādeva’s Five Points (Suite 05) directly with Kathāvatthu I.2 and II.1–5 to see the canonical Theravāda counter-argument.',
      },
      {
        targetSuiteId: 'sarvastivada-vaibhasika',
        targetSuiteTitle: 'Sarvāstivāda–Vaibhāṣika Realism',
        bridgeConcept: 'Sabhāva vs. Svabhāva & Conditional Matrices',
        structuralParallel:
          'Both traditions construct 7-book Abhidharma canons, classify mental factors systematically, and reject an enduring Pudgala while analyzing dharmas via intrinsic markers.',
        keyContrast:
          'Sarvāstivāda splits into 75 dharmas (including 14 citta-viprayukta-saṃskāras like prāpti), 6 hetus + 4 pratyayas, and pan-temporal trikāla existence; Theravāda keeps 4 paramatthas (89/52/28/1), 24 paccayas, rejects citta-viprayukta-saṃskāras, and holds strict presentism.',
        teachingBridge:
          'Show how Theravāda’s rejection of prāpti and sarvam asti forced it to innovate anantara/nānākkhaṇika-kamma and bhavaṅga.',
      },
      {
        targetSuiteId: 'buddhavacana-nikayas',
        targetSuiteTitle: 'Buddhavacana & Nikāya–Āgama Core',
        bridgeConcept: 'Single-Moment vs. Multi-Life Paṭiccasamuppāda',
        structuralParallel:
          'The Vibhaṅga preserves the classic Sutta twelvefold cycle (avijjā → jarāmaraṇa) while demonstrating that the identical twelve links occur simultaneously in a single mind-moment.',
        keyContrast:
          'Nikāya suttas prioritize narrative soteriology across lifetimes and personal metaphors; Abhidhamma strips out person-terms to expose momentary micro-mechanics.',
        teachingBridge:
          'Use Vibhaṅga Ch. 6 to refute the claim that Abhidhamma abandoned or contradicted the Suttapiṭaka.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-sabhava-svabhava',
      trapName: 'Conflating Theravāda Sabhāva with Nāgārjuna’s Target Svabhāva',
      subfield: 'sabhava-momentary-ontology',
      severity: 'Lethal',
      confusedPair: 'Sabhāva (analytic defining mark) vs. Metaphysical Svabhāva (independent self-existence)',
      whySmartLearnersFallForIt:
        'Because Pāli sabhāva and Sanskrit svabhāva are etymologically identical, students trained in Madhyamaka immediately assume Theravāda Abhidhamma is a naive essentialism refuted by Nāgārjuna.',
      exactDistinction:
        'In Theravāda commentaries (Aṭṭhasālinī, Visuddhimagga, Paramatthadīpanī), sabhāva simply denotes an ephemeral dhamma’s unique functional characteristic (salakkhaṇa)—e.g., hardness vs. heat—and commentators explicitly state that dhammas are empty of self-substance (parabhāva-suñña) and arise solely through 24 paccayas.',
      primarySourceDisproof: 'Aṭṭhasālinī 39 ("Attano sabhāvaṃ dhāretī ti dhammo"); Visuddhimagga VIII.246; Paramatthamañjūsā.',
      quickDiagnosticTest: 'Ask: "Does Theravāda sabhāva persist across past, present, and future independently of conditions?" No—only Vaibhāṣika dravya-svabhāva does that.',
      argueToExposeIt: 'Point out that even Buddhaghosa glosses sabhāva as contingent upon conditions (paccayāyatta-vutti), making it compatible with conditional emptiness.',
    },
    {
      id: 'dist-bhavanga-alaya',
      trapName: 'Equating Bhavaṅga with Yogācāra Ālayavijñāna',
      subfield: 'cittavithi-bhavanga',
      severity: 'Subtle',
      confusedPair: 'Theravāda Bhavaṅga vs. Yogācāra Ālayavijñāna (Storehouse Consciousness)',
      whySmartLearnersFallForIt:
        'Both function as subliminal continuities explaining karmic identity across sleep, unconsciousness, and rebirth.',
      exactDistinction:
        'Ālayavijñāna runs SIMULTANEOUSLY alongside the 6–7 active consciousnesses and acts as a repository storing karmic seeds (bīja). Bhavaṅga is strictly SEQUENTIAL—it must be arrested (bhavaṅgupaccheda) before any active cittavīthi can occur, and it holds no karmic seeds.',
      primarySourceDisproof: 'Abhidhammatthasaṅgaha IV.2–8; Visuddhimagga XIV.115 (one citta per cittakkhaṇa).',
      quickDiagnosticTest: 'Can bhavaṅga co-occur in the same mind-moment as eye-consciousness? Never in Theravāda; always in Yogācāra ālaya.',
      argueToExposeIt: 'Cite the Theravāda axiom ekacittakkhaṇika: only one citta exists at any instant, ruling out an underlying co-present storehouse.',
    },
    {
      id: 'dist-vipaka-creates-kamma',
      trapName: 'Assuming Sensory Consciousness or Feeling Generates New Kamma',
      subfield: 'cittavithi-bhavanga',
      severity: 'Classic',
      confusedPair: 'Vipāka (resultant) moments vs. Javana (kammically active) moments',
      whySmartLearnersFallForIt:
        'Because cetanā (volition) is among the 7 universal cetasikas present in every citta, learners assume every citta containing cetanā creates kamma.',
      exactDistinction:
        'Although cetanā exists in all 89 cittas as a structural coordinator, it produces new kammic potency (kammābhisaṅkhāra) ONLY in mundane kusala and akusala javanas—never in pañca-viññāṇa, bhavaṅga, or an Arahant’s kiriya javanas.',
      primarySourceDisproof: 'Abhidhammatthasaṅgaha IV.6–12; Aṭṭhasālinī 88.',
      quickDiagnosticTest: 'Check the ethical status of cakkhu-viññāṇa: it is always ahetuka vipāka (rootless resultant), never kusala or akusala.',
      argueToExposeIt: 'Remind the student that vipāka is the fruit, not the seed; otherwise suffering pain would automatically generate bad kamma in an endless trap.',
    },
    {
      id: 'dist-nibbana-abhava',
      trapName: 'Reducing Nibbāna to Conceptual Non-Existence (Abhāva-paññatti)',
      subfield: 'paramattha-vs-pannatti',
      severity: 'Lethal',
      confusedPair: 'Nibbāna as an unconditioned Paramattha vs. Nibbāna as mere absence of suffering',
      whySmartLearnersFallForIt:
        'Following Sautrāntika polemics or negative definitions ("blowing out"), readers assume Nibbāna is just the non-existence of defilements rather than a real fourth paramattha.',
      exactDistinction:
        'Theravāda insists Nibbāna is a positive, unconditioned paramattha-dhamma (asaṅkhata-dhātu) because it serves as the direct experiential object (ārammaṇa-paccaya) of supramundane magga and phala cittas—and a mere absence cannot act as the object that cuts fetters.',
      primarySourceDisproof: 'Visuddhimagga XVI.67–74; Abhidhammatthasaṅgaha VI.30–32; Dhammasaṅgaṇī §1409.',
      quickDiagnosticTest: 'Ask: "In Abhidhamma, how many paramatthas are there?" Four, not three plus a linguistic negation.',
      argueToExposeIt: 'Point out that Buddhaghosa explicitly refutes the "mere destruction/absence" thesis in Visuddhimagga XVI by citing Udāna 8.3 ("atthi bhikkhave ajātaṃ...").',
    },
    {
      id: 'dist-rupa-citta-equal-duration',
      trapName: 'Assuming Rūpa and Citta Have Equal Lifespan (1 Mind-Moment)',
      subfield: 'sabhava-momentary-ontology',
      severity: 'Subtle',
      confusedPair: 'Lifespan of Nāma (1 cittakkhaṇa) vs. Lifespan of Rūpa (17 cittakkhaṇas)',
      whySmartLearnersFallForIt:
        'Because Sautrāntika radical momentariness holds all conditioned dharmas perish immediately in one instant, readers import that rule into Theravāda.',
      exactDistinction:
        'In classical Theravāda Abhidhamma (Visuddhimagga XX.24; Abhidhammatthasaṅgaha IV.7), a citta/cetasika lasts 1 cittakkhaṇa (3 sub-moments: uppāda, ṭhiti, bhaṅga), whereas a rūpa-kalāpa lasts 17 cittakkhaṇas (51 sub-moments), enabling a single visible object to sustain an entire 17-moment cittavīthi!',
      primarySourceDisproof: 'Abhidhammatthasaṅgaha IV.7 ("Sattarasa-cittakkhaṇāni rūpadhammānam āyu"); Visuddhimagga XX.24.',
      quickDiagnosticTest: 'Why does a full sense-door cognitive process take 17 moments? Because its material base and object perish at moment 17.',
      argueToExposeIt: 'Show that if rūpa vanished in 1 mind-moment, eye-sensitivity and visible object could not outlast bhavaṅga-calana to reach pañca-viññāṇa and javana.',
    },
    {
      id: 'dist-same-seven-books',
      trapName: 'Confusing the Pāli Seven Books with the Sarvāstivāda Seven Books',
      subfield: 'seven-canonical-books',
      severity: 'Classic',
      confusedPair: 'Theravāda Sattappakaraṇa vs. Sarvāstivāda Jñānaprasthāna + Six Pādas',
      whySmartLearnersFallForIt:
        'Both canons contain exactly seven Abhidharma/Abhidhamma books, tempting students to assume they are Pāli and Sanskrit translations of the same corpus.',
      exactDistinction:
        'Apart from shared early mātikā roots and structural echoes between Dharmaskandha/Vibhaṅga or Vijñānakāya/Kathāvatthu, the two 7-book canons are completely distinct compositions in structure, terminology, and authorship.',
      primarySourceDisproof: 'Frauwallner, Studies in Abhidharma Literature; Pāli Sattappakaraṇa vs. Sarvāstivāda Ṣaṭpādābhidharma.',
      quickDiagnosticTest: 'Ask whether Vasumitra’s Prakaraṇapāda or Kātyāyanīputra’s Jñānaprasthāna appear in the Pāli canon. They do not.',
      argueToExposeIt: 'Compare Kathāvatthu (Pāli, Moggaliputta Tissa) with Vijñānakāya (Sarvāstivāda, Devaśarman) arguing opposite sides of the exact same sarvam asti dispute.',
    },
  ],
  questions: [
    {
      id: 'ta-q-001',
      number: 1,
      tier: 'Basic',
      subfield: 'paramattha-vs-pannatti',
      topic: 'Four Ultimate Realities (Paramattha-dhamma)',
      sourceAnchor: 'Abhidhammatthasaṅgaha I.2',
      stem: 'In Theravāda Abhidhamma, which exact quartet constitutes the four ultimate realities (paramattha-dhamma)?',
      options: [
        'Citta, cetasika, rūpa, and nibbāna',
        'Khandha, āyatana, dhātu, and paññatti',
        'Rūpa, vedanā, saññā, and saṅkhāra',
        'Citta, ākāśa, prāpti, and nibbāna',
      ],
      correctIndex: 0,
      correctExplanation:
        'Anuruddha opens the Abhidhammatthasaṅgaha (I.2) by classifying all ultimate realities into four irreducible categories: consciousness (citta), mental factors (cetasika), materiality (rūpa), and the unconditioned element (nibbāna).',
      teachingTakeaway:
        'Memorize the 4 paramatthas (3 conditioned: citta, cetasika, rūpa + 1 unconditioned: nibbāna) as the foundational ontology of Theravāda Abhidhamma.',
      distractorAnalysis: {
        1: {
          trapName: 'Canonical Classification Confusion',
          whyTempting: 'Khandha, āyatana, and dhātu are major analytical frameworks in the Vibhaṅga and Dhātukathā, and paññatti is the fifth category discussed in Abhidhamma.',
          refutation: 'Paññatti is specifically contrasted with paramattha as conventional designation, while khandha/āyatana/dhātu are groupings of paramatthas, not the four ultimate types themselves.',
        },
        2: {
          trapName: 'Five-Aggregate Truncation',
          whyTempting: 'Those are four of the five aggregates (khandhas) familiar from the Nikāyas.',
          refutation: 'That omits viññāṇa and nibbāna while splitting cetasika into three aggregates.',
        },
        3: {
          trapName: 'Sarvāstivāda Hybridization',
          whyTempting: 'Ākāśa (space) and prāpti (acquisition) sound authentically Abhidharmic.',
          refutation: 'Both ākāśa as an unconditioned element and prāpti as a citta-viprayukta-saṃskāra belong to Sarvāstivāda-Vaibhāṣika, not Theravāda.',
        },
      },
    },
    {
      id: 'ta-q-002',
      number: 2,
      tier: 'Basic',
      subfield: 'paramattha-vs-pannatti',
      topic: 'Tangible Object & Four Great Primaries',
      sourceAnchor: 'Dhammasaṅgaṇī Rūpa-kaṇḍa; Abhidhammatthasaṅgaha VI.4',
      stem: 'Among the four great primaries (mahābhūta), why is cohesion (āpo-dhātu) excluded from the tangible object (phoṭṭhabba) in Theravāda rūpa analysis?',
      options: [
        'Cohesion is an unconditioned element belonging to nibbāna',
        'Cohesion is a mental factor (cetasika) rather than materiality',
        'Only earth, fire, and wind are directly cognized by body-sensitivity; cohesion is inferred by mind-door',
        'Cohesion arises only in liquid substances and is absent from solid kalāpas',
      ],
      correctIndex: 2,
      correctExplanation:
        'In Theravāda Abhidhamma, phoṭṭhabba (tangible object) consists exclusively of paṭhavī (hardness/softness), tejo (heat/cold), and vāyo (pressure/motion). Āpo-dhātu (cohesion/fluidity) cannot be sensed by kāya-pasāda and is known only by the mind-door (manodvāra).',
      teachingTakeaway:
        'Theravāda lists 28 rūpas rather than 29 partly because phoṭṭhabba is already covered by three of the four primaries rather than being a separate upādā-rūpa.',
      distractorAnalysis: {
        0: {
          trapName: 'Category Transposition',
          whyTempting: 'Students know āpo is "non-tangible" and jump to associating non-tangibility with the unconditioned.',
          refutation: 'Nibbāna is the sole unconditioned paramattha; āpo-dhātu is conditioned, impermanent matter.',
        },
        1: {
          trapName: 'Nāma-Rūpa Boundary Error',
          whyTempting: 'Because āpo is cognized only by the mind-door, learners assume it must be mental.',
          refutation: 'Āpo is physical materiality binding the elements of a kalāpa together; being cognizable by mind-door does not make a phenomenon mental.',
        },
        3: {
          trapName: 'Naive Elemental Physics',
          whyTempting: 'In everyday English, "water" means liquid H2O rather than solid rock.',
          refutation: 'All four mahābhūtas are inseparably present (avinibbhoga) in every single material cluster (kalāpa), including diamond and flame.',
        },
      },
    },
    {
      id: 'ta-q-003',
      number: 3,
      tier: 'Basic',
      subfield: 'seven-canonical-books',
      topic: 'Order and Role of the Seven Books',
      sourceAnchor: 'Abhidhammapiṭaka; Aṭṭhasālinī 3–10',
      stem: 'Which canonical book of the Theravāda Abhidhammapiṭaka employs paired positive and negative questions (e.g., "Where rūpa arises, does vedanā arise?") to ensure exhaustive logical precision in understanding terminology?',
      options: [
        'Dhātukathā',
        'Yamaka',
        'Vibhaṅga',
        'Dhammasaṅgaṇī',
      ],
      correctIndex: 1,
      correctExplanation:
        'The Yamaka ("Book of Pairs") poses paired direct (anuloma) and converse (paṭiloma) as well as positive and negative (paccanīya) questions across ten chapters to verify exact conceptual distribution and co-extensiveness.',
      teachingTakeaway:
        'Yamaka functions like formal set-theoretic and modal verification for the definitions established in Dhammasaṅgaṇī and Vibhaṅga.',
      distractorAnalysis: {
        0: {
          trapName: 'Adjacent Book Swap',
          whyTempting: 'Dhātukathā also uses an intricate 14-method matrix of questions about khandhas, āyatanas, and dhātus.',
          refutation: 'Dhātukathā tests inclusion/exclusion and association among the three taxonomies (khandha-āyatana-dhātu), whereas Yamaka is named specifically for its paired direct/converse logic.',
        },
        2: {
          trapName: 'Analytical Overgeneralization',
          whyTempting: 'Vibhaṅga contains a Pañhāpucchaka (interrogative) section in each chapter.',
          refutation: 'Vibhaṅga’s interrogation classifies a topic via the mātikā triplets/couplets; it is not the paired-conversion treatise Yamaka.',
        },
        3: {
          trapName: 'First-Book Default',
          whyTempting: 'Dhammasaṅgaṇī introduces the 22 tikas and 100 dukas used throughout the canon.',
          refutation: 'Dhammasaṅgaṇī enumerates and defines dhammas rather than subjecting propositions to paired logical conversion.',
        },
      },
    },
    {
      id: 'ta-q-004',
      number: 4,
      tier: 'Basic',
      subfield: 'cittavithi-bhavanga',
      topic: 'Kammically Active Phase of Cittavīthi',
      sourceAnchor: 'Abhidhammatthasaṅgaha IV.6–12',
      stem: 'In a complete 17-moment sense-door cognitive process (pañcadvāra-vīthi) of an unawakened person, which phase alone generates new wholesome or unwholesome kamma?',
      options: [
        'Pañca-viññāṇa (bare sense-consciousness)',
        'Bhavaṅga-calana (vibration of the life-continuum)',
        'Javana (the seven impulsion moments)',
        'Tadārammaṇa (the two registration moments)',
      ],
      correctIndex: 2,
      correctExplanation:
        'Only the seven javana ("running/impulsion") moments are ethically active (kusala or akusala in ordinary beings, kiriya in Arahants) and therefore capable of accumulating new kammic potency through cetanā.',
      teachingTakeaway:
        'Knowing that sensory reception is vipāka while javana is active kamma pinpoints the exact ethical locus of mindfulness.',
      distractorAnalysis: {
        0: {
          trapName: 'Sensory Guilt Fallacy',
          whyTempting: 'People often feel morally guilty merely for seeing or hearing an appealing or offensive stimulus.',
          refutation: 'Pañca-viññāṇa is strictly rootless resultant (ahetuka vipāka), passively reaping past kamma without creating new kamma.',
        },
        1: {
          trapName: 'Subliminal Agency Myth',
          whyTempting: 'Bhavaṅga sustains life and vibrates when impacted, sounding like an active subconscious ego.',
          refutation: 'Bhavaṅga is purely resultant (vipāka) and entirely passive with respect to present sense-objects.',
        },
        3: {
          trapName: 'Residual Echo Confusion',
          whyTempting: 'Tadārammaṇa immediately follows javana and holds onto its object.',
          refutation: 'Tadārammaṇa is strictly resultant (vipāka) consciousness registering the object of the preceding javanas, generating zero new kamma.',
        },
      },
    },
    {
      id: 'ta-q-005',
      number: 5,
      tier: 'Basic',
      subfield: 'commentarial-visuddhimagga',
      topic: 'Satta Visuddhi Architecture',
      sourceAnchor: 'Visuddhimagga Ch. I–XXIII; MN 24',
      stem: 'Which canonical sutta provides the sevenfold "relay-chariot" framework of the Seven Purifications (Satta Visuddhi) organizing Buddhaghosa’s Visuddhimagga?',
      options: [
        'Brahmajāla Sutta (DN 1)',
        'Rathavinīta Sutta (MN 24)',
        'Satipaṭṭhāna Sutta (MN 10)',
        'Kālāma Sutta (AN 3.65)',
      ],
      correctIndex: 1,
      correctExplanation:
        'The Rathavinīta Sutta ("Relay Chariots," MN 24), a dialogue between Sāriputta and Puṇṇa Mantāṇiputta, lays out the exact sequence of seven purifications culminating in Anupādā-parinibbāna, which Buddhaghosa adopts as the blueprint of the Visuddhimagga.',
      teachingTakeaway:
        'Visuddhimagga is not an invention detached from the Suttapiṭaka; it integrates Nikāya path-sequence with Abhidhamma analytical tools.',
      distractorAnalysis: {
        0: {
          trapName: 'Doctrinal Prestige Distractor',
          whyTempting: 'Brahmajāla Sutta opens the Dīgha Nikāya and classifies 62 views, making it prominent in philosophical discussions.',
          refutation: 'Brahmajāla catalogs speculative views (diṭṭhi) rather than the seven stages of purification.',
        },
        2: {
          trapName: 'Meditation-Manual Association',
          whyTempting: 'Visuddhimagga is famous as a meditation manual, and MN 10 is the premier mindfulness sutta.',
          refutation: 'While satipaṭṭhāna informs Visuddhimagga’s practice, the sevenfold structural outline comes specifically from MN 24.',
        },
        3: {
          trapName: 'Popular Epistemology Confusion',
          whyTempting: 'Kālāma Sutta is widely cited in introductory Buddhist courses.',
          refutation: 'Kālāma Sutta addresses criteria for evaluating teachings, not the seven purifications.',
        },
      },
    },
    {
      id: 'ta-q-006',
      number: 6,
      tier: 'Intermediate',
      subfield: 'paramattha-vs-pannatti',
      topic: 'Universal vs. Unwholesome Cetasikas',
      sourceAnchor: 'Abhidhammatthasaṅgaha II.2–4',
      stem: 'Which mental factor (cetasika) belongs to the seven universal factors common to ALL 89 classes of consciousness (sabbacittasādhāraṇa), including an Arahant’s supramundane consciousness?',
      options: [
        'Vitakka (initial application)',
        'Saddhā (faith/confidence)',
        'Cetanā (volition)',
        'Moha (delusion)',
      ],
      correctIndex: 2,
      correctExplanation:
        'The seven universal cetasikas (sabbacittasādhāraṇa) present in every single citta are phassa (contact), vedanā (feeling), saññā (perception), cetanā (volition), ekaggatā (one-pointedness), jīvitindriya (psychic life-faculty), and manasikāra (attention).',
      teachingTakeaway:
        'Even in an Arahant’s kiriya or phala consciousness, cetanā functions as the structural coordinator of concomitant factors—without generating karmic rebirth.',
      distractorAnalysis: {
        0: {
          trapName: 'Pakiṇṇaka Mistake',
          whyTempting: 'Vitakka is part of the 13 ethically variable (aññasamāna) factors.',
          refutation: 'Vitakka is one of the 6 occasional (pakiṇṇaka) factors—absent in the five sense-consciousnesses (pañca-viññāṇa) and higher jhānas (2nd–5th).',
        },
        1: {
          trapName: 'Sobhana Universal Confusion',
          whyTempting: 'Saddhā is a universal factor within all BEAUTIFUL (sobhana) cittas.',
          refutation: 'Saddhā is absent from akusala and rootless (ahetuka) cittas, so it is not among the 7 universals.',
        },
        3: {
          trapName: 'Akusala Universal Confusion',
          whyTempting: 'Moha is one of the 4 universal UNWHOLESOME factors (akusala-sādhāraṇa).',
          refutation: 'Moha appears in all 12 akusala cittas, never in wholesome, resultant, or Arahant consciousness.',
        },
      },
    },
    {
      id: 'ta-q-007',
      number: 7,
      tier: 'Intermediate',
      subfield: 'patthana-24-conditions',
      topic: 'Postnascence Condition (Pacchājāta-paccaya)',
      sourceAnchor: 'Paṭṭhāna I.11; Abhidhammatthasaṅgaha VIII.19',
      stem: 'Which conditional relation in the Paṭṭhāna uniquely describes later-arisen consciousness and mental factors sustaining earlier-arisen materiality of the body?',
      options: [
        'Purejāta-paccaya (prenascence)',
        'Pacchājāta-paccaya (postnascence)',
        'Aññamañña-paccaya (mutuality)',
        'Nānākkhaṇika-kamma-paccaya (asynchronous kamma)',
      ],
      correctIndex: 1,
      correctExplanation:
        'Pacchājāta-paccaya ("postnascence condition") occurs when newly arisen citta and cetasikas support and preserve previously arisen bodily rūpa—like later rainfall nourishing pre-existing young crops.',
      teachingTakeaway:
        'Paṭṭhāna breaks the dogma that causation only runs from earlier to later: mind-moments actively sustain the living body that arose earlier.',
      distractorAnalysis: {
        0: {
          trapName: 'Direction Reversal',
          whyTempting: 'Purejāta also bridges matter and mind across different arrival times.',
          refutation: 'Purejāta goes in the opposite direction: previously arisen sense-bases and sense-objects condition later consciousness.',
        },
        2: {
          trapName: 'Simultaneity Confusion',
          whyTempting: 'Mind and body seem mutually interdependent in general Buddhist thought.',
          refutation: 'Aññamañña-paccaya operates only among simultaneously co-arisen dhammas (such as citta and cetasikas, or the 4 mahābhūtas), except at rebirth-linking (paṭisandhi) between hadayavatthu and nāma.',
        },
        3: {
          trapName: 'Karmic Delay Confusion',
          whyTempting: 'Asynchronous kamma operates across temporal gaps.',
          refutation: 'Nānākkhaṇika-kamma moves forward from past volition to future vipāka/kammaja-rūpa, not backward from later mind to prior-born bodily matter.',
        },
      },
    },
    {
      id: 'ta-q-008',
      number: 8,
      tier: 'Intermediate',
      subfield: 'kathavatthu-logic',
      topic: 'Kathāvatthu Refutation of Arahant Fallibility',
      sourceAnchor: 'Kathāvatthu I.2 (Parihānikathā)',
      stem: 'In Kathāvatthu I.2 (Parihānikathā), what position does the Theravādin Sakavādin defend against the Sammatīyas and certain Sarvāstivādins regarding an Arahant?',
      options: [
        'An Arahant can fall away from liberation if meditative absorption lapses',
        'An Arahant can retain latent lust (rāgānusaya) while remaining liberated in wisdom',
        'An Arahant cannot fall away from Arahantship because the fetters and latent defilements have been irreversibly uprooted by the path',
        'Only a Samyaksambuddha is irreversible, whereas śrāvaka Arahants remain reversible',
      ],
      correctIndex: 2,
      correctExplanation:
        'Against sects asserting that a "parihāna-dhamma" (falling-nature) Arahant can regress—echoing aspects of Mahādeva’s Five Points—the Sakavādin argues that the lokuttara Arahatta-magga permanently eradicates all defilements and fetters, rendering regression impossible (except loss of mundane jhāna skills if sick, which does not touch Arahantship).',
      teachingTakeaway:
        'Note the Vibhajjavāda distinction: an Arahant might lose mastery of mundane jhāna pleasure due to illness, yet never loses the supramundane eradication of defilements.',
      distractorAnalysis: {
        0: {
          trapName: 'Paravādin Position Inversion',
          whyTempting: 'This accurately states the opponent’s (Sammatīya / Sarvāstivāda) thesis debated in Kv I.2.',
          refutation: 'The Theravādin Sakavādin explicitly refutes Arahant fallibility.',
        },
        1: {
          trapName: 'Partial Extinction Confusion',
          whyTempting: 'Sarvāstivāda distinguishes prajñā-vimukta from ubhayatobhāga-vimukta, and some debates separate anusayas from manifest defilements.',
          refutation: 'Theravāda holds that Arahatta-magga eradicates all anusayas completely; none remain latent in an Arahant.',
        },
        3: {
          trapName: 'Mahāyāna / Lokottaravāda Bleed',
          whyTempting: 'Later Mahāyāna contrasts the incomplete realization of śrāvakas with Samyaksambuddhas.',
          refutation: 'Theravāda holds that the liberation (vimutti) from defilements of an Arahant and a Buddha is identical, though the Buddha’s omniscience/teaching capacities differ.',
        },
      },
    },
    {
      id: 'ta-q-009',
      number: 9,
      tier: 'Intermediate',
      subfield: 'sabhava-momentary-ontology',
      topic: 'Rūpa-Kalāpa Minimal Octad',
      sourceAnchor: 'Abhidhammatthasaṅgaha VI.16–18; Visuddhimagga XI / XIV',
      stem: 'Which eight material phenomena constitute the indivisible "pure octad" (suddhaṭṭhaka-kalāpa), the smallest unit in which materiality ever arises?',
      options: [
        '4 mahābhūtas + color, odor, taste, and sound',
        '4 mahābhūtas + color, odor, taste, and nutritive essence (ojā)',
        '4 mahābhūtas + space, life-faculty, heart-base, and nutritive essence',
        '4 mahābhūtas + eye, ear, nose, and tongue sensitivities',
      ],
      correctIndex: 1,
      correctExplanation:
        'Every minimal physical cluster (kalāpa) contains at least the eight inseparable material phenomena (avinibbhoga-rūpa): earth, water, fire, wind (4 mahābhūtas) plus color/form (vaṇṇa), odor (gandha), taste (rasa), and nutritive essence (ojā).',
      teachingTakeaway:
        'Sound (sadda) is NOT in the pure octad—it arises sporadically in sound-nonads or sound-decads when conditions clash.',
      distractorAnalysis: {
        0: {
          trapName: 'Five-Sense Symmetry Trap',
          whyTempting: 'Since sight, smell, taste, and sound are external sense objects, students assume sound replaces ojā.',
          refutation: 'Every inanimate stone contains ojā (nutritive/physical sustaining essence), whereas a silent stone is not always emitting sound (sadda).',
        },
        2: {
          trapName: 'Organic Nonad/Decad Mixture',
          whyTempting: 'Life-faculty (jīvitindriya) and heart-base are crucial in sentient organisms.',
          refutation: 'Jīvitindriya and hadayavatthu appear only in kamma-born sentient kalāpas (like the 9-fold jīvita-navaka or 10-fold vatthu-dasaka), not in utu-born inanimate matter.',
        },
        3: {
          trapName: 'Sense-Organ Compression',
          whyTempting: 'The 5 sense-sensitivities are key upādā-rūpas.',
          refutation: 'Each sense-sensitivity has its own dedicated 10-fold kalāpa (cakkhu-dasaka, sota-dasaka, etc.); they are never all bundled in a basic octad.',
        },
      },
    },
    {
      id: 'ta-q-010',
      number: 10,
      tier: 'Intermediate',
      subfield: 'cittavithi-bhavanga',
      topic: 'Object of Paṭisandhi, Bhavaṅga, and Cuti',
      sourceAnchor: 'Abhidhammatthasaṅgaha V.28–33; Visuddhimagga XVII',
      stem: 'What is the invariant relationship among a being’s rebirth-linking consciousness (paṭisandhi), subsequent life-continuum (bhavaṅga), and death-consciousness (cuti) within a single lifetime?',
      options: [
        'They are three distinct citta-types taking three progressively updated objects across the lifespan',
        'They are the exact same vipāka citta-type, sharing identical cetasikas and the exact same death-proximate object from the prior life',
        'Paṭisandhi is kusala kamma, bhavaṅga is kiriya, and cuti is akusala vipāka',
        'Bhavaṅga continuously shifts its object to mirror present sensory impressions stored in memory',
      ],
      correctIndex: 1,
      correctExplanation:
        'Paṭisandhi, bhavaṅga, and cuti in one existence are all replicas of the exact same kamma-resultant (vipāka) citta, taking the identical kamma, kammanimitta, or gatinimitta apprehended by the final javanas of the previous life.',
      teachingTakeaway:
        'The apparent "stability" of one’s personality-baseline across a lifetime rests on this recurring vipāka signature fixed at conception.',
      distractorAnalysis: {
        0: {
          trapName: 'Developmental Mutation Assumption',
          whyTempting: 'People mature, learn, and change radically from infancy to death, so it seems intuitive that bhavaṅga updates.',
          refutation: 'Development alters active javana habits (via pakatūpanissaya), NOT the foundational vipāka baseline of bhavaṅga.',
        },
        2: {
          trapName: 'Ethical Function Mismatch',
          whyTempting: 'Rebirth seems wholesome, living seems functional, and dying seems unpleasant.',
          refutation: 'All three "process-free" (vīthimutta) events are strictly resultant (vipāka).',
        },
        3: {
          trapName: 'Storehouse Memory Projection',
          whyTempting: 'This resembles how ālayavijñāna is perfumed (vāsanā) by new experiences.',
          refutation: 'Theravāda bhavaṅga never takes present sensory objects and is never perfumed by new experiences; its object remains frozen until cuti.',
        },
      },
    },
    {
      id: 'ta-q-011',
      number: 11,
      tier: 'Advanced',
      subfield: 'patthana-24-conditions',
      topic: 'Sampayutta vs. Vippayutta Paccaya',
      sourceAnchor: 'Paṭṭhāna I.19–20; Abhidhammatthasaṅgaha VIII.21',
      stem: 'In the Paṭṭhāna system, what is the precise structural boundary between Association Condition (sampayutta-paccaya) and Dissociation Condition (vippayutta-paccaya)?',
      options: [
        'Sampayutta links wholesome to wholesome dhammas; vippayutta links wholesome to unwholesome dhammas',
        'Sampayutta operates exclusively among mental phenomena (nāma-nāma) sharing base, object, arising, and ceasing; vippayutta operates exclusively between nāma and rūpa',
        'Sampayutta means causal harmony; vippayutta means causal obstruction or blocking',
        'Sampayutta applies only in the sense-sphere; vippayutta applies only in the formless sphere',
      ],
      correctIndex: 1,
      correctExplanation:
        'Sampayutta-paccaya binds nāma (citta + cetasikas) mutually because only mental dhammas share the fourfold conjunction (ekuppāda, ekanirodha, ekālambana, ekavatthuka). Vippayutta-paccaya applies exclusively between non-material nāma and material rūpa (which cannot share object or cognitive mode), functioning as conascent, prenascent, or postnascent.',
      teachingTakeaway:
        'Vippayutta is NOT "failure to connect"—it is the specific causal bridge across the mind–matter ontological boundary!',
      distractorAnalysis: {
        0: {
          trapName: 'Moral-Compatibility Guess',
          whyTempting: 'Etymologically "associated" vs. "dissociated" sounds like compatible vs. incompatible moral qualities.',
          refutation: 'Mental factors in an akusala citta (e.g., greed + delusion) are fully sampayutta with each other; moral opposition is not what vippayutta means.',
        },
        2: {
          trapName: 'Citta-Viprayukta / Obstruction Confusion',
          whyTempting: 'Learners confuse Paṭṭhāna vippayutta-paccaya with Sarvāstivāda citta-viprayukta-saṃskāras or with paccanīka (non-condition).',
          refutation: 'Vippayutta-paccaya is a positive, active causal condition specifically connecting mind and matter.',
        },
        3: {
          trapName: 'Plane-Inversion Error',
          whyTempting: 'Formless spheres lack matter, suggesting dissociation from matter.',
          refutation: 'Because the formless sphere (arūpaloka) has NO rūpa at all, vippayutta-paccaya CANNOT operate there—only in planes where both nāma and rūpa coexist!',
        },
      },
    },
    {
      id: 'ta-q-012',
      number: 12,
      tier: 'Advanced',
      subfield: 'sabhava-momentary-ontology',
      topic: 'Theravāda Sabhāva vs. Sarvāstivāda Svabhāva',
      sourceAnchor: 'Aṭṭhasālinī 39; Paramatthamañjūsā; Paramatthadīpanī',
      stem: 'Why does Theravāda commentarial philosophy affirm that each ultimate dhamma possesses sabhāva while rejecting the Sarvāstivāda doctrine of svabhāva?',
      options: [
        'Theravāda treats sabhāva as an immutable eternal essence existing only in the future, whereas Sarvāstivāda confines it to the past',
        'Theravāda defines sabhāva strictly as an ephemeral, condition-dependent defining characteristic (salakkhaṇa), rejecting an enduring substance persisting across past, present, and future',
        'Theravāda grants sabhāva only to Nibbāna, denying any sabhāva to citta, cetasika, and rūpa',
        'Theravāda identifies sabhāva with the Pudgala of the Sammatīyas',
      ],
      correctIndex: 1,
      correctExplanation:
        'For Buddhaghosa, Dhammapāla, and Ledi Sayadaw, sabhāva simply means the concrete, specific causal profile of a phenomenon when present (e.g., earth’s hardness, feeling’s experiencing) as opposed to conventional aggregates—always impermanent and condition-bound (paccayāyatta), never a permanent dravya spanning trikāla.',
      teachingTakeaway:
        'Never treat sabhāva as an uncritical translation of Nāgārjuna’s paraniṣpanna/independent svabhāva without checking whether temporal persistence is implied.',
      distractorAnalysis: {
        0: {
          trapName: 'Temporal Inversion',
          whyTempting: 'Both schools debate past, present, and future dhammas.',
          refutation: 'Theravāda rejects pan-temporal existence outright in Kathāvatthu I.6; nothing endures across past and future.',
        },
        2: {
          trapName: 'Madhyamaka Conflation',
          whyTempting: 'In Svātantrika/Prāsaṅgika debates, only ultimate emptiness or dharmatā is sometimes contrasted with conditioned emptiness.',
          refutation: 'Theravāda grants sabhāva (salakkhaṇa) to all 4 paramatthas (including conditioned citta, cetasika, rūpa) precisely to distinguish them from paññatti.',
        },
        3: {
          trapName: 'Pudgalavāda Blunder',
          whyTempting: 'Pudgala and sabhāva both sound like "self-nature."',
          refutation: 'Theravāda explicitly refutes the puggala in Kathāvatthu I.1 as mere paññatti lacking sabhāva.',
        },
      },
    },
    {
      id: 'ta-q-013',
      number: 13,
      tier: 'Advanced',
      subfield: 'kathavatthu-logic',
      topic: 'Kathāvatthu Dialectical Method (Aṭṭhamukha)',
      sourceAnchor: 'Kathāvatthu I.1; Pañcappakaraṇaṭṭhakathā',
      stem: 'In the formal refutation structure of Kathāvatthu I.1 (the Eightfold Opening / Aṭṭhamukha), what strategic move does the "Paṭikamma" (Rejoinder) execute after the Sakavādin’s Anuloma?',
      options: [
        'It concedes the opponent’s premise as conventionally true before switching to poetic metaphor',
        'The Paravādin attempts to turn the exact same conditional equivalence against the Sakavādin, testing whether the Sakavādin’s own denial is logically symmetrical',
        'It appeals to royal decree from Emperor Aśoka to settle the textual reading',
        'It enumerates all 24 Paṭṭhāna conditions to prove dependent origination',
      ],
      correctIndex: 1,
      correctExplanation:
        'In Kathāvatthu I.1’s five-part dialectical cycle (Anuloma, Paṭikamma, Niggaha, Upanayana, Niggamana), after the Sakavādin traps the Paravādin in Anuloma, the Paravādin turns the tables in Paṭikamma ("If A is not B, then is C not D?")—showing that the Sakavādin’s position survives contraposition consistently whereas the Paravādin’s collapses at Niggaha (Defeat).',
      teachingTakeaway:
        'Kathāvatthu’s prose reads repetitively only until you see it is an oral, symmetry-checked formal logic engine checking contraposition from both sides.',
      distractorAnalysis: {
        0: {
          trapName: 'Rhetorical Softening Guess',
          whyTempting: 'Sounds like polite philosophical debate.',
          refutation: 'Paṭikamma is a formal counter-attack by the opponent (Paravādin), not a poetic concession.',
        },
        2: {
          trapName: 'Historical Context Substitution',
          whyTempting: 'Aśoka patronized the Third Council where Moggaliputta Tissa compiled Kathāvatthu.',
          refutation: 'Kathāvatthu never appeals to royal authority; every refutation is strictly logical and scriptural.',
        },
        3: {
          trapName: 'Wrong Abhidhamma Book',
          whyTempting: 'Paṭṭhāna is also part of the Sattappakaraṇa.',
          refutation: 'Paṭṭhāna’s 24 paccayas are not the structural steps of Kathāvatthu’s aṭṭhamukha.',
        },
      },
    },
    {
      id: 'ta-q-014',
      number: 14,
      tier: 'Expert',
      subfield: 'commentarial-visuddhimagga',
      topic: 'Ledi Sayadaw’s Critique in Paramatthadīpanī',
      sourceAnchor: 'Paramatthadīpanī (Ledi Sayadaw, 1897)',
      stem: 'In his Paramatthadīpanī commentary on the Abhidhammatthasaṅgaha, what major critique did Ledi Sayadaw level against Sumaṅgala’s influential 12th-century Abhidhammatthavibhāvinī-ṭīkā regarding momentary reality and sabhāva?',
      options: [
        'He argued that Sumaṅgala underestimated the permanence of a subtle soul-continuum behind bhavaṅga',
        'He criticized Sumaṅgala for reifying momentary sub-phases (uppāda-ṭhiti-bhaṅga) and treating sabhāva/lakṣaṇa as quasi-entities rather than dynamic, selfless process-qualities',
        'He claimed that Sumaṅgala wrongly rejected the Sarvāstivāda doctrine of trikāla',
        'He insisted that only the Suttapiṭaka is authentic Buddhavacana and rejected the entire Abhidhammapiṭaka',
      ],
      correctIndex: 1,
      correctExplanation:
        'Ledi Sayadaw’s Paramatthadīpanī sparked a celebrated Burmese scholastic controversy by auditing 325+ points in the Vibhāvinī-ṭīkā—challenging rigid, quasi-reified readings of sabhāva, ṭhiti (presence-moment), and structural categories in favor of dynamic, processual momentariness grounded directly in the Paṭṭhāna and Yamaka.',
      teachingTakeaway:
        'Theravāda Abhidhamma was never stagnant dogma: 19th-century Burmese scholarship actively de-reified medieval scholasticism using canonical Abhidhamma itself.',
      distractorAnalysis: {
        0: {
          trapName: 'Ātman-Drift Error',
          whyTempting: 'Debates over bhavaṅga often attract eternalist misreadings.',
          refutation: 'Ledi Sayadaw was even stricter than Sumaṅgala against any reification of continuity.',
        },
        2: {
          trapName: 'Sectarian Confusion',
          whyTempting: 'Sarvāstivāda and Theravāda disagree on trikāla.',
          refutation: 'Neither Sumaṅgala nor Ledi Sayadaw accepted Sarvāstivāda trikāla.',
        },
        3: {
          trapName: 'Modernist Sutta-Only Projection',
          whyTempting: 'Some 20th-century secular modernists dismiss Abhidhamma as late scholasticism.',
          refutation: 'Ledi Sayadaw was one of Theravāda’s greatest champions of canonical Abhidhamma, authoring Paṭṭhānuddesa-dīpanī and Niyama-dīpanī.',
        },
      },
    },
    {
      id: 'ta-q-015',
      number: 15,
      tier: 'Expert',
      subfield: 'cittavithi-bhavanga',
      topic: 'Supramundane Absorption Sequence (Lokuttara Appanā-vīthi)',
      sourceAnchor: 'Abhidhammatthasaṅgaha IV.23–25; Visuddhimagga XXII.5–15',
      stem: 'During the single mind-door cognitive process (appanā-vīthi) in which a practitioner attains Stream-Entry (Sotāpatti), at which exact moment does consciousness switch its object from conditioned phenomena (anicca/dukkha/anattā) to Nibbāna?',
      options: [
        'At parikamma (preparation), four moments before the path',
        'At gotrabhū (change-of-lineage), immediately preceding the single magga moment',
        'At phala (fruition), only after magga has ceased',
        'At bhavaṅgupaccheda, before manodvārāvajjana even arises',
      ],
      correctIndex: 1,
      correctExplanation:
        'In the lokuttara appanā-vīthi, parikamma, upacāra, and anuloma still take a conditioned formation marked by the Three Characteristics (tilakkhaṇa) as object. Gotrabhū ("change-of-lineage") is the first moment to take unconditioned Nibbāna as object—though it cannot yet cut defilements—handing Nibbāna immediately to the single magga-citta (which cuts the fetters) and 2–3 phala-cittas.',
      teachingTakeaway:
        'Gotrabhū functions like stepping across the threshold onto the solid ground of Nibbāna so that magga can sever the fetters in the very next moment.',
      distractorAnalysis: {
        0: {
          trapName: 'Premature Object Shift',
          whyTempting: 'Parikamma initiates the lokuttara javana series.',
          refutation: 'Parikamma, upacāra, and anuloma remain in the mundane sphere (kāmāvacara mahākusala), still contemplating conditioned saṅkhāras.',
        },
        2: {
          trapName: 'Post-Magga Delay Trap',
          whyTempting: 'Phala is the "fruit" enjoying peace.',
          refutation: 'If magga did not already take Nibbāna as its object (via ārammaṇādhipati), it could not eradicate fetters; gotrabhū actually switches the object one moment BEFORE magga.',
        },
        3: {
          trapName: 'Pre-Vīthi Confusion',
          whyTempting: 'Bhavaṅga is sometimes romantically conflated with Nibbāna.',
          refutation: 'Bhavaṅga is conditioned vipāka taking the prior life’s death-proximate object, never Nibbāna.',
        },
      },
    },
    {
      id: 'ta-q-016',
      number: 16,
      tier: 'Basic',
      subfield: 'paramattha-vs-pannatti',
      topic: 'Conventional vs. Ultimate Truth',
      sourceAnchor: 'Puggalapaññatti-aṭṭhakathā; Aṭṭhasālinī',
      stem: 'How does Theravāda Abhidhamma characterize conventional speech (sammuti-sacca / paññatti) such as "the monk walks"?',
      options: [
        'As an outright falsehood that the Buddha never permitted himself to utter',
        'As a valid, pragmatically accurate convention that lacks ultimate irreducible ontological status (paramattha)',
        'As a fifth paramattha-dhamma equal in status to citta and nibbāna',
        'As identical to the Nāgārjunian emptiness of all dharmas',
      ],
      correctIndex: 1,
      correctExplanation:
        'Theravāda holds that conventional truth (sammuti-sacca) is genuinely true on its own conventional level without being deceptive, yet analytically resolves into ultimate paramatthas (e.g., intentions, wind-element, bodily intimations).',
      teachingTakeaway:
        'Two-truths in Theravāda means two analytical levels of discourse, not "true vs. false."',
      distractorAnalysis: {
        0: {
          trapName: 'Anti-Convention Extremism',
          whyTempting: 'Students think anything non-ultimate must be false.',
          refutation: 'The commentaries explicitly explain that the Buddha taught both sammuti-sacca and paramattha-sacca truly without lying.',
        },
        2: {
          trapName: 'Fifth-Paramattha Error',
          whyTempting: 'Abhidhammatthasaṅgaha treats paññatti in Ch. VIII right after the 4 paramatthas.',
          refutation: 'It is explicitly classified as non-paramattha (paññatti-bheda) lacking sabhāva.',
        },
        3: {
          trapName: 'Madhyamaka Projection',
          whyTempting: 'Both traditions use Two Truths terminology.',
          refutation: 'Nāgārjuna denies ultimate svabhāva to everything, whereas Theravāda affirms ultimate paramatthas (citta, cetasika, rūpa, nibbāna) as irreducible to further parts.',
        },
      },
    },
    {
      id: 'ta-q-017',
      number: 17,
      tier: 'Basic',
      subfield: 'seven-canonical-books',
      topic: 'Subject of Puggalapaññatti',
      sourceAnchor: 'Puggalapaññatti (Abhidhammapiṭaka Book IV)',
      stem: 'Why does the Abhidhammapiṭaka include the Puggalapaññatti ("Designation of Persons") despite Abhidhamma’s focus on impersonal paramatthas?',
      options: [
        'To endorse the Vātsīputrīya view that an ineffable person exists ultimately',
        'To catalog soteriological and ethical character-types (e.g., stream-enterer, once-returner) explicitly as conventional designations (paññatti) drawn from sutta pedagogy',
        'To refute the five aggregates as later interpolations',
        'To replace the Vinaya monastic code with psychological profiling',
      ],
      correctIndex: 1,
      correctExplanation:
        'Its very title—Puggala-PAÑÑATTI—signals its Theravāda thesis: types of persons (ranked numerically from 1 to 10 as in Aṅguttara Nikāya) are useful conventional designations, not ultimate realities.',
      teachingTakeaway:
        'Even the title of Book IV quietly pre-empts Pudgalavāda by naming persons paññatti before Book V (Kathāvatthu) formally refutes them.',
      distractorAnalysis: {
        0: {
          trapName: 'Title-Only Misreading',
          whyTempting: 'Seeing "Puggala" in an Abhidhamma book title suggests Pudgalavāda sympathy.',
          refutation: 'Calling it paññatti explicitly demotes personhood from paramattha to convention.',
        },
        2: {
          trapName: 'Sutta-Rejection Myth',
          whyTempting: 'Abhidhamma introduces new taxonomies.',
          refutation: 'Puggalapaññatti opens by listing six paññattis—khandha, āyatana, dhātu, sacca, indriya, puggala—preserving all sutta categories.',
        },
        3: {
          trapName: 'Institutional Replacement Myth',
          whyTempting: 'Puggalapaññatti grades moral conduct.',
          refutation: 'It supplements, never replaces, the Vinayapiṭaka.',
        },
      },
    },
    {
      id: 'ta-q-018',
      number: 18,
      tier: 'Intermediate',
      subfield: 'seven-canonical-books',
      topic: 'Vibhaṅga Threefold Method',
      sourceAnchor: 'Vibhaṅga (e.g., Khandha-vibhaṅga, Sacca-vibhaṅga)',
      stem: 'Each major chapter of the Vibhaṅga systematically analyzes its topic through which exact three sub-divisions?',
      options: [
        'Anuloma, Paccanīya, and Anuloma-paccanīya',
        'Suttanta-bhājanīya, Abhidhamma-bhājanīya, and Pañhāpucchaka',
        'Sīla, Samādhi, and Paññā',
        'Uppāda, Ṭhiti, and Bhaṅga',
      ],
      correctIndex: 1,
      correctExplanation:
        'Vibhaṅga’s eighteen chapters unfold by first giving the Sutta-based exposition (Suttanta-bhājanīya), then the strictly ultimate Abhidhamma exposition (Abhidhamma-bhājanīya), and finally an exhaustive interrogative matrix (Pañhāpucchaka) keyed to the mātikā triplets and couplets.',
      teachingTakeaway:
        'The Vibhaṅga proves Theravāda saw Suttanta and Abhidhamma as complementary lenses on the same Dhamma.',
      distractorAnalysis: {
        0: {
          trapName: 'Paṭṭhāna Mode Transfer',
          whyTempting: 'Those are real canonical Abhidhamma division terms.',
          refutation: 'They are the logical modes of the Paṭṭhāna (and Yamaka), not the three parts of a Vibhaṅga chapter.',
        },
        2: {
          trapName: 'Three Trainings Substitution',
          whyTempting: 'Sīla-Samādhi-Paññā organizes the Visuddhimagga.',
          refutation: 'Those are the three trainings of practice, not the exegetical structure of Vibhaṅga.',
        },
        3: {
          trapName: 'Sub-Moment Transfer',
          whyTempting: 'Those are the three sub-moments of a cittakkhaṇa.',
          refutation: 'They belong to khaṇavāda ontology, not Vibhaṅga’s textual divisions.',
        },
      },
    },
    {
      id: 'ta-q-019',
      number: 19,
      tier: 'Intermediate',
      subfield: 'sabhava-momentary-ontology',
      topic: 'Sub-Moments of Consciousness (Khaṇa)',
      sourceAnchor: 'Visuddhimagga XX.24; Abhidhammatthasaṅgaha IV.7',
      stem: 'In classical Theravāda Abhidhamma commentarial ontology, what are the three sub-moments (khaṇa) that compose a single mind-moment (cittakkhaṇa)?',
      options: [
        'Atīta, Paccuppanna, and Anāgata',
        'Uppāda (arising), Ṭhiti (static/presence), and Bhaṅga (dissolution)',
        'Paṭisandhi, Bhavaṅga, and Cuti',
        'Āvajjana, Javana, and Tadārammaṇa',
      ],
      correctIndex: 1,
      correctExplanation:
        'Every conditioned dhamma within a single cittakkhaṇa passes through three infinitesimally brief sub-moments: uppāda (genesis/arising), ṭhiti (presence/maturation), and bhaṅga (dissolution).',
      teachingTakeaway:
        'Notice that Theravāda posits 3 sub-moments (vs. Sarvāstivāda’s 4 saṃskṛta-lakṣaṇas: jāti, sthiti, jarā, anityatā, collapsing sthiti and jarā into ṭhiti).',
      distractorAnalysis: {
        0: {
          trapName: 'Macro-Temporal Confusion',
          whyTempting: 'Those are past, present, and future.',
          refutation: 'They refer to temporal eras, not the three micro-phases inside a single present moment.',
        },
        2: {
          trapName: 'Life-Cycle Scale Error',
          whyTempting: 'Those three also form an existential triad.',
          refutation: 'Paṭisandhi, bhavaṅga, and cuti are roles across a lifetime, each itself lasting one cittakkhaṇa.',
        },
        3: {
          trapName: 'Vīthi Sequence Mixing',
          whyTempting: 'Those are three stages of a cognitive process.',
          refutation: 'Each of those stages spans one or more complete cittakkhaṇas (e.g., 7 cittakkhaṇas for javana).',
        },
      },
    },
    {
      id: 'ta-q-020',
      number: 20,
      tier: 'Intermediate',
      subfield: 'patthana-24-conditions',
      topic: 'Conascence vs. Repetition Condition',
      sourceAnchor: 'Paṭṭhāna I.6, I.12; Abhidhammatthasaṅgaha VIII',
      stem: 'Why does the second javana moment in a 7-moment cognitive series possess greater karmic strength and momentum than the first javana moment?',
      options: [
        'Because the seventh javana sends energy backward via pacchājāta-paccaya',
        'Because each preceding javana conditions the succeeding javana through āsevana-paccaya (repetition condition)',
        'Because bhavaṅga reinforces the second javana via purejāta-paccaya',
        'Because only the second javana contains the cetasika cetanā',
      ],
      correctIndex: 1,
      correctExplanation:
        'Āsevana-paccaya ("repetition condition") applies specifically among consecutive homogeneous javana moments: the first javana strengthens the second, building intensity up to the fourth (which traditionally yields diṭṭhadhammavedanīya vs. upapajjavedanīya kamma differences across 1st and 7th).',
      teachingTakeaway:
        'Āsevana-paccaya is the Abhidhamma basis of habit formation: repeating an intention literally amplifies its psychological momentum.',
      distractorAnalysis: {
        0: {
          trapName: 'Postnascence Misapplication',
          whyTempting: 'Pacchājāta works backward in time.',
          refutation: 'Pacchājāta conditions prior-born MATTER (rūpa), never prior-born mind-moments.',
        },
        2: {
          trapName: 'Bhavaṅga Reinforcement Error',
          whyTempting: 'Bhavaṅga precedes the vīthi.',
          refutation: 'Bhavaṅga is passive vipāka and does not condition javana via purejāta (which is for physical bases/objects).',
        },
        3: {
          trapName: 'Universal-Factor Amnesia',
          whyTempting: 'Wait—maybe cetanā only arrives mid-series?',
          refutation: 'Cetanā is a sabbacittasādhāraṇa universal factor present in all seven javanas.',
        },
      },
    },
    {
      id: 'ta-q-021',
      number: 21,
      tier: 'Intermediate',
      subfield: 'patthana-24-conditions',
      topic: 'Four Master Conditions in Abhidhammatthasaṅgaha',
      sourceAnchor: 'Abhidhammatthasaṅgaha VIII.24–28',
      stem: 'In Chapter VIII of the Abhidhammatthasaṅgaha, Anuruddha condenses all twenty-four Paṭṭhāna conditions into which four primary headings?',
      options: [
        'Hetu, Sahajāta, Vipāka, and Āhāra',
        'Ārammaṇa (object), Upanissaya (decisive support), Kamma, and Atthi (presence)',
        'Anantara, Samanantara, Natthi, and Vigata',
        'Purejāta, Pacchājāta, Indriya, and Magga',
      ],
      correctIndex: 1,
      correctExplanation:
        'Abhidhammatthasaṅgaha VIII.28 summarizes the entire 24-paccaya network into four all-encompassing modes: ārammaṇa (object), upanissaya (decisive support, subsuming anantara/āsevana), kamma (volitional action), and atthi (presence, subsuming sahajāta, nissaya, purejāta, pacchājāta, avigata, etc.).',
      teachingTakeaway:
        'This fourfold synthesis makes the Paṭṭhāna memorable for practical meditation: object, decisive habit/proximity, volition, and present co-support.',
      distractorAnalysis: {
        0: {
          trapName: 'Specific-Subset Substitution',
          whyTempting: 'All four are authentic Paṭṭhāna conditions.',
          refutation: 'Hetu, vipāka, and āhāra are narrower sub-conditions subsumed under atthi/sahajāta in the Chapter VIII synthesis.',
        },
        2: {
          trapName: 'Contiguity Quartet Trap',
          whyTempting: 'Those four always cluster together in Paṭṭhāna analyses.',
          refutation: 'They represent only the single temporal contiguity cluster (anantarūpanissaya), omitting object, kamma, and simultaneous presence.',
        },
        3: {
          trapName: 'Faculty-Temporal Quartet',
          whyTempting: 'Each is an authentic paccaya.',
          refutation: 'They do not constitute Anuruddha’s fourfold summary in VIII.28.',
        },
      },
    },
    {
      id: 'ta-q-022',
      number: 22,
      tier: 'Advanced',
      subfield: 'seven-canonical-books',
      topic: 'Single-Moment Paṭiccasamuppāda',
      sourceAnchor: 'Vibhaṅga Ch. 6 (Paṭiccasamuppādavibhaṅga — Abhidhammabhājanīya)',
      stem: 'How does the Abhidhamma-bhājanīya of the Vibhaṅga reinterpret the twelve links of Dependent Origination (paṭiccasamuppāda) compared to the three-life Sutta model?',
      options: [
        'It reduces the twelve links to four unconditioned elements',
        'It demonstrates how all twelve links—from ignorance and formations to becoming, birth, and decay—co-arise simultaneously within a single mind-moment (ekacittakkhaṇika)',
        'It proves that dependent origination applies only to material kalāpas and never to consciousness',
        'It replaces ignorance (avijjā) with bhavaṅga as the root link',
      ],
      correctIndex: 1,
      correctExplanation:
        'In Vibhaṅga Ch. 6, after presenting the Suttanta three-life exposition, the Abhidhamma-bhājanīya analyzes every single unwholesome or wholesome cittakkhaṇa as containing all twelve links concurrently (e.g., moha = avijjā, cetanā = saṅkhāra, phassa, vedanā, etc., up to the arising/uppāda = jāti and ṭhiti-bhaṅga = jarāmaraṇa of those mental factors).',
      teachingTakeaway:
        'Single-moment paṭiccasamuppāda explains why liberation is possible right here and now—you do not have to wait three lifetimes to see dependent origination.',
      distractorAnalysis: {
        0: {
          trapName: 'Paramattha Conflation',
          whyTempting: 'There are four paramatthas.',
          refutation: 'Only Nibbāna is unconditioned; paṭiccasamuppāda analyzes conditioned saṅkhāras.',
        },
        2: {
          trapName: 'Matter-Only Inversion',
          whyTempting: 'Birth and death sound bodily.',
          refutation: 'The single-moment analysis applies specifically to mental moments (cittakkhaṇa), translating birth/aging/death into the uppāda-ṭhiti-bhaṅga of nāma-dhammas.',
        },
        3: {
          trapName: 'Root-Swap Fallacy',
          whyTempting: 'Bhavaṅga is the ground of life-continuity.',
          refutation: 'Avijjā remains the root link of dependent origination (in akusala analysis), never bhavaṅga.',
        },
      },
    },
    {
      id: 'ta-q-023',
      number: 23,
      tier: 'Advanced',
      subfield: 'commentarial-visuddhimagga',
      topic: 'Ten Corruptions of Insight (Vipassanūpakkilesa)',
      sourceAnchor: 'Visuddhimagga XX.105–130',
      stem: 'In the Visuddhimagga’s account of Maggāmagga-ñāṇadassana-visuddhi, why do the ten phenomena such as brilliant light (obhāsa), rapture (pīti), and equanimity become "defilements of insight" (vipassanūpakkilesa)?',
      options: [
        'Because they only occur in unwholesome states induced by greed and hatred',
        'Because they are genuine byproducts of keen insight into rise-and-fall that the meditator mistakes for attainment of the Noble Path, generating craving and conceit',
        'Because they permanently block the meditator from ever entering jhāna',
        'Because they originate from external deities interfering with meditation',
      ],
      correctIndex: 1,
      correctExplanation:
        'The ten vipassanūpakkilesas (obhāsa, ñāṇa, pīti, passaddhi, sukha, adhimokkha, paggaha, upaṭṭhāna, upekkhā, nikanti) are not bad in themselves—they arise naturally during mature tender Udayabbaya-ñāṇa—but become subtle corruptions when attachment (nikanti) tricks the practitioner into believing "I have reached the Path."',
      teachingTakeaway:
        'Even profound meditative bliss becomes a snare if it is misidentified as liberation rather than contemplated as impermanent saṅkhāra.',
      distractorAnalysis: {
        0: {
          trapName: 'Crude Defilement Confusions',
          whyTempting: 'The word upakkilesa normally denotes gross greed, hatred, or sloth.',
          refutation: 'These ten arise precisely from genuine high-level vipassanā, not from coarse akusala habits.',
        },
        2: {
          trapName: 'Samatha-Conflation Error',
          whyTempting: 'Pīti and sukha are jhāna factors.',
          refutation: 'They do not block jhāna; rather, mistaking them for magga halts insight progression until Maggāmagga-ñāṇadassana discerns "this is not the Path."',
        },
        3: {
          trapName: 'Supernatural Interference Myth',
          whyTempting: 'Visions of light (obhāsa) can feel external.',
          refutation: 'Abhidhamma explains obhāsa as cittaja-rūpa (mind-born radiant matter) generated by intensely bright insight consciousness.',
        },
      },
    },
    {
      id: 'ta-q-024',
      number: 24,
      tier: 'Basic',
      subfield: 'paramattha-vs-pannatti',
      topic: 'Fourfold Classification of Citta Planes',
      sourceAnchor: 'Abhidhammatthasaṅgaha I.3–29',
      stem: 'Into which four planes or levels (bhūmi) are the 89 classes of consciousness (citta) categorized in Theravāda Abhidhamma?',
      options: [
        'Kāmāvacara, Rūpāvacara, Arūpāvacara, and Lokuttara',
        'Sīla, Samādhi, Paññā, and Vimutti',
        'Kusala, Akusala, Vipāka, and Kiriya',
        'Pathavī, Āpo, Tejo, and Vāyo',
      ],
      correctIndex: 0,
      correctExplanation:
        'Cittas are sorted by plane (bhūmi) into sense-sphere (kāmāvacara: 54), fine-material jhāna sphere (rūpāvacara: 15), immaterial jhāna sphere (arūpāvacara: 12), and supramundane (lokuttara: 8, or 40 when multiplied by 5 jhānas) = 89 (or 121).',
      teachingTakeaway:
        'Notice the difference between plane (bhūmi: kāma/rūpa/arūpa/lokuttara) and functional nature (jāti: akusala/kusala/vipāka/kiriya).',
      distractorAnalysis: {
        1: {
          trapName: 'Path-Factor Substitution',
          whyTempting: 'Those four form a classic sutta sequence of liberation.',
          refutation: 'They are stages of practice/attainment, not the 4 planes of the 89 cittas.',
        },
        2: {
          trapName: 'Jāti vs. Bhūmi Swap',
          whyTempting: 'Kusala, akusala, vipāka, and kiriya are indeed the other fundamental quartet classifying the 89 cittas!',
          refutation: 'Those four are jāti (ethical/functional nature), whereas the question specifically asks for the four planes (bhūmi).',
        },
        3: {
          trapName: 'Material Elements Error',
          whyTempting: 'Also a foundational Abhidhamma quartet.',
          refutation: 'The four mahābhūtas classify rūpa, not citta.',
        },
      },
    },
    {
      id: 'ta-q-025',
      number: 25,
      tier: 'Intermediate',
      subfield: 'kathavatthu-logic',
      topic: 'Refutation of Mental Inertia / Latent Tendency as Dissociated',
      sourceAnchor: 'Kathāvatthu IX.4 / XI.1 (Anusayakathā)',
      stem: 'In the Kathāvatthu debates over anusaya (latent tendencies such as sensual lust and ignorance), what position does the Theravādin Sakavādin defend against Mahāsāṃghikas and Sarvāstivādins?',
      options: [
        'Anusayas are material atoms stored in the heart-base',
        'Anusayas are citta-vippayutta (dissociated from consciousness) and ethically neutral',
        'Anusayas are not separate mind-dissociated entities; as mental dispositions they are citta-sampayutta (associated with consciousness) and akusala when active, persisting only as causal proneness to arise',
        'Anusayas exist only in the intermediate state (antarābhava)',
      ],
      correctIndex: 2,
      correctExplanation:
        'Mahāsāṃghikas and some Sarvāstivādins treated anusayas as citta-viprayukta and avyākata (ethically neutral) entities lurking continuously even during wholesome thought. Theravāda rejects citta-viprayukta mental forces: defilements as actual dhammas are always mental factors (cetasika) associated with akusala citta, while their "latency" means simply that they have not yet been eradicated by the Noble Path and thus remain disposed to recur under conditions.',
      teachingTakeaway:
        'Theravāda refuses to multiply shadowy "mind-dissociated entities" (citta-vippayutta-dhammas) to explain latent habit.',
      distractorAnalysis: {
        0: {
          trapName: 'Physicalist Projection',
          whyTempting: 'Hadayavatthu is the physical base of mind.',
          refutation: 'Defilements are strictly mental cetasikas, never physical rūpa.',
        },
        1: {
          trapName: 'Opponent Position Trap',
          whyTempting: 'This is the exact opponent thesis debated in Kathāvatthu IX.4 and XI.1.',
          refutation: 'Theravāda argues vigorously AGAINST treating anusaya as citta-vippayutta.',
        },
        3: {
          trapName: 'Antarābhava Contamination',
          whyTempting: 'Both appear in Kathāvatthu debates.',
          refutation: 'Theravāda denies antarābhava altogether.',
        },
      },
    },
    {
      id: 'ta-q-026',
      number: 26,
      tier: 'Intermediate',
      subfield: 'cittavithi-bhavanga',
      topic: 'Heart-Base (Hadayavatthu) in Abhidhamma',
      sourceAnchor: 'Paṭṭhāna; Visuddhimagga XIV.60; Abhidhammatthasaṅgaha III.20',
      stem: 'Where in the Theravāda canon and commentarial corpus is the heart-base (hadayavatthu) introduced as the physical support for mind-element and mind-consciousness-element?',
      options: [
        'Explicitly named in the Dhammasaṅgaṇī Rūpa-kaṇḍa as the 28th rūpa',
        'Referred to obliquely in the Paṭṭhāna as "yaṃ rūpaṃ nissāya" ("that materiality in dependence on which mind operates") and explicitly named hadayavatthu in the commentaries and Visuddhimagga',
        'Borrowed directly from Vasubandhu’s Abhidharmakośabhāṣya',
        'Rejected by Buddhaghosa in favor of the cerebral cortex',
      ],
      correctIndex: 1,
      correctExplanation:
        'Interestingly, Dhammasaṅgaṇī does not list hadayavatthu explicitly in its Rūpa-kaṇḍa; the Paṭṭhāna carefully refers to it without naming an organ ("yaṃ rūpaṃ nissāya manodhātu ca manoviññāṇadhātu ca vattanti"), and Buddhaghosa’s Aṭṭhakathā / Visuddhimagga systematized it as hadayavatthu (bringing the total upādā-rūpas to 24 and total rūpas to 28).',
      teachingTakeaway:
        'A classic scholarly nuance: Paṭṭhāna gives the functional formula without locking in the word "hadaya," which the commentaries then specify.',
      distractorAnalysis: {
        0: {
          trapName: 'Retrojective Canon Assumption',
          whyTempting: 'Abhidhammatthasaṅgaha lists 28 rūpas including hadayavatthu, so learners assume Dhammasaṅgaṇī already listed it by name.',
          refutation: 'Dhammasaṅgaṇī’s rūpa section actually omits hadayavatthu by name.',
        },
        2: {
          trapName: 'External Borrowing Error',
          whyTempting: 'Vasubandhu was roughly contemporary with Buddhaghosa.',
          refutation: 'Sarvāstivāda/Vasubandhu actually rejects a separate physical heart-base for manovijñāna, holding manas (prior moment) as its āśraya!',
        },
        3: {
          trapName: 'Modernizing Anachronism',
          whyTempting: 'Modern Buddhist authors sometimes substitute the brain.',
          refutation: 'Buddhaghosa explicitly locates hadayavatthu in the blood inside the heart-cavity, though Ledi Sayadaw later engaged modern anatomy discussions.',
        },
      },
    },
    {
      id: 'ta-q-027',
      number: 27,
      tier: 'Basic',
      subfield: 'patthana-24-conditions',
      topic: 'Hetu-paccaya (The Six Roots)',
      sourceAnchor: 'Dhammasaṅgaṇī; Paṭṭhāna I.1; Abhidhammatthasaṅgaha III.5',
      stem: 'In the Paṭṭhāna, what does hetu-paccaya (root condition) specifically refer to?',
      options: [
        'Any physical cause whatsoever, such as fire heating water',
        'The six mental roots: greed (lobha), hatred (dosa), delusion (moha), non-greed (alobha), non-hatred (adosa), and non-delusion (amoha)',
        'The four great material elements (mahābhūtas)',
        'Only past-life kamma producing present physical birth',
      ],
      correctIndex: 1,
      correctExplanation:
        'Unlike Sanskrit Nyāya or Sarvāstivāda (where hetu has broader causal senses), Pāli Abhidhamma restricts hetu strictly to the six ethical/cognitive roots (mūla)—3 unwholesome and 3 beautiful—that anchor and stabilize their associated citta, cetasikas, and root-born rūpa.',
      teachingTakeaway:
        'In Theravāda, "rootless" (ahetuka) does NOT mean "uncaused" (ahetu-appaccaya)—it simply means lacking the 6 ethical roots (e.g., bare seeing or five-door adverting)!',
      distractorAnalysis: {
        0: {
          trapName: 'English "Cause" Dilution',
          whyTempting: 'Hetu is often casually translated as "cause."',
          refutation: 'In Abhidhamma, "cause/condition" in general is paccaya; hetu is exclusively the 6 roots.',
        },
        2: {
          trapName: 'Physical Grounding Trap',
          whyTempting: 'The 4 mahābhūtas are foundational to matter.',
          refutation: 'The mahābhūtas act via sahajāta and nissaya, never as hetu-paccaya.',
        },
        3: {
          trapName: 'Kamma-Hetu Collapse',
          whyTempting: 'Past kamma is popularly called the "cause" of present life.',
          refutation: 'Past volition operates via kamma-paccaya, not hetu-paccaya.',
        },
      },
    },
    {
      id: 'ta-q-028',
      number: 28,
      tier: 'Advanced',
      subfield: 'paramattha-vs-pannatti',
      topic: 'Eighteen Nipphanna vs. Ten Anipphanna Rūpas',
      sourceAnchor: 'Abhidhammatthasaṅgaha VI.5–8; Visuddhimagga XIV',
      stem: 'Why are the ten non-concretely produced material phenomena (anipphanna-rūpa—such as space, bodily intimation, and impermanence) excluded as direct objects of vipassanā insight into the Three Marks?',
      options: [
        'Because they are eternal and never undergo change',
        'Because they lack intrinsic causal production and individual sabhāva, being structural boundaries, modes, or phases of the 18 concretely produced (nipphanna) rūpas',
        'Because they exist only in the immaterial (arūpa) realms',
        'Because they are mental factors mistakenly classified under matter',
      ],
      correctIndex: 1,
      correctExplanation:
        'Only the 18 nipphanna-rūpas are directly produced by the four causes (kamma, citta, utu, āhāra) and possess true sabhāva that arises, ages, and breaks up. The 10 anipphanna-rūpas—space-element (ākāsa-dhātu = gaps between kalāpas), 2 intimations (kāya/vacī-viññatti), 3 mutabilities, and 4 temporal characteristics—are modes/boundaries of the 18, not separate ultimate substances.',
      teachingTakeaway:
        'Knowing the 18 vs. 10 split keeps meditators and philosophers from reifying "impermanence" (aniccatā) or "empty space" (ākāsa) into an extra thing alongside matter.',
      distractorAnalysis: {
        0: {
          trapName: 'Unconditioned Confusion',
          whyTempting: 'Space (ākāśa) IS classified as unconditioned (asaṃskṛta) in Sarvāstivāda.',
          refutation: 'Theravāda refuses to make space unconditioned; ākāsa-dhātu is merely the limiting boundary (pariccheda-rūpa) between material kalāpas.',
        },
        2: {
          trapName: 'Plane Misplacement',
          whyTempting: 'Arūpaloka begins with "infinite space."',
          refutation: 'Infinite space in jhāna is a conceptual paññatti, whereas pariccheda-ākāsa-dhātu exists only where material kalāpas exist.',
        },
        3: {
          trapName: 'Intimation Relocation Error',
          whyTempting: 'Bodily and vocal intimation express mental intention.',
          refutation: 'Intimation is a physical mode (ākāra-vikāra) of citta-born wind/earth elements, not a cetasika.',
        },
      },
    },
    {
      id: 'ta-q-029',
      number: 29,
      tier: 'Intermediate',
      subfield: 'commentarial-visuddhimagga',
      topic: 'Gotrabhū and Spiritual Lineage Shift',
      sourceAnchor: 'Visuddhimagga XXII.5–10; Puggalapaññatti I.1',
      stem: 'What is the precise function of gotrabhū-citta ("change-of-lineage consciousness") in the Visuddhimagga’s account of the first Noble Path?',
      options: [
        'It eradicates the first three fetters (sakkāyadiṭṭhi, vicikicchā, sīlabbataparāmāsa)',
        'It marks the threshold moment that leaves the worldling (puthujjana) lineage behind by taking Nibbāna as its object for the first time, immediately handing that object to magga-citta',
        'It generates wholesome worldly kamma leading to rebirth in the Brahma realms',
        'It restores sensory awareness after emerging from Nirodha-samāpatti',
      ],
      correctIndex: 1,
      correctExplanation:
        'Gotrabhū is a kāmāvacara mahākusala consciousness that stands at the exact border: it takes unconditioned Nibbāna as its object (thus transcending the puthujjana lineage), yet lacks the supramundane potency to sever defilements—that severance is executed in the immediately following magga-citta.',
      teachingTakeaway:
        'Think of gotrabhū as the gatekeeper who opens the door onto Nibbāna without walking into the throne room of fetter-eradication himself.',
      distractorAnalysis: {
        0: {
          trapName: 'Path-Function Theft',
          whyTempting: 'Gotrabhū immediately precedes Sotāpatti-magga in the same process.',
          refutation: 'Only Sotāpatti-magga (the next moment) actually uproots the first three fetters.',
        },
        2: {
          trapName: 'Mundane Rebirth Confusion',
          whyTempting: 'Gotrabhū is technically still kāmāvacara-kusala.',
          refutation: 'Its function is irreversible transition to the Noble lineage, not mundane rebirth generation.',
        },
        3: {
          trapName: 'Nirodha-Samāpatti Emergence Error',
          whyTempting: 'Nirodha-samāpatti also ends with a single special phala moment.',
          refutation: 'Emerging from Nirodha-samāpatti triggers one Anāgāmi-phala or Arahatta-phala directly before dropping into bhavaṅga, not gotrabhū.',
        },
      },
    },
    {
      id: 'ta-q-030',
      number: 30,
      tier: 'Advanced',
      subfield: 'cittavithi-bhavanga',
      topic: 'Four Origins of Materiality (Samuṭṭhāna)',
      sourceAnchor: 'Abhidhammatthasaṅgaha VI.9–15; Visuddhimagga XX.27–39',
      stem: 'Which four generative conditions produce all concretely formed materiality (rūpa) inside a living sentient organism according to Theravāda Abhidhamma?',
      options: [
        'Avijjā, Taṇhā, Upādāna, and Bhava',
        'Kamma, Citta (consciousness), Utu (temperature/fire-element), and Āhāra (nutriment)',
        'Paṭhavī, Āpo, Tejo, and Vāyo',
        'Cakkhu, Sota, Ghāṇa, and Jivhā',
      ],
      correctIndex: 1,
      correctExplanation:
        'Sentient bodily materiality originates continuously from four causes (rūpa-samuṭṭhāna): past kamma (kammaja-rūpa, e.g., eye-sensitivity and heart-base), present consciousness (cittaja-rūpa, e.g., posture and speech-intimation), internal/external temperature (utuja-rūpa), and nutritive essence (āhāraja-rūpa). Inanimate external objects arise from utu alone.',
      teachingTakeaway:
        'This fourfold etiology makes Abhidhamma psychology psychosomatic: almost every active citta literally generates fresh physical kalāpas in the body!',
      distractorAnalysis: {
        0: {
          trapName: 'Paṭiccasamuppāda Substitution',
          whyTempting: 'Those four are genuine causal links of existence.',
          refutation: 'They belong to the twelve links of dependent origination, not the four physical origins of rūpa.',
        },
        2: {
          trapName: 'Constituent vs. Generator Confusion',
          whyTempting: 'The 4 mahābhūtas are the building blocks of rūpa.',
          refutation: 'Mahābhūtas are constituents INSIDE each kalāpa, not the four causal generators (samuṭṭhāna) producing kalāpas.',
        },
        3: {
          trapName: 'Sense-Organ Selection',
          whyTempting: 'Those four are kamma-born sense sensitivities.',
          refutation: 'They are specific products of kamma, not the four general origins of matter.',
        },
      },
    },
    {
      id: 'ta-q-031',
      number: 31,
      tier: 'Intermediate',
      subfield: 'seven-canonical-books',
      topic: 'Aṭṭhasālinī Narrative on Abhidhamma Origins',
      sourceAnchor: 'Aṭṭhasālinī (Dhammasaṅgaṇī-aṭṭhakathā) 1–16',
      stem: 'According to Buddhaghosa’s Aṭṭhasālinī, how was the Abhidhammapiṭaka initially taught and transmitted to the human Saṅgha?',
      options: [
        'It was composed in Sri Lanka during the 1st century BCE by Mahinda',
        'The Buddha taught it in Tāvatiṃsa heaven to his mother (now Santusita deva) and daily transmitted the summary method (naya) to Sāriputta at Lake Anotatta, who taught it to 500 monks',
        'It was compiled exclusively by Ānanda at the First Council without any prior teaching from the Buddha',
        'It was excavated from hidden nāga-realm scrolls by Nāgārjuna',
      ],
      correctIndex: 1,
      correctExplanation:
        'The Aṭṭhasālinī relates that the Buddha contemplated the Abhidhamma in the Ratanaghara during the fourth week after Awakening, preached it during the seventh rains retreat in Tāvatiṃsa to Māyādevī and the devas, and imparted the guiding method (naya) each day to Sāriputta beside Lake Anotatta, establishing Sāriputta’s lineage as the earthly transmitter of Abhidhamma.',
      teachingTakeaway:
        'Recognize both the traditional Aṭṭhakathā legitimacy narrative (linking Abhidhamma to Tāvatiṃsa + Sāriputta) and modern historical-critical dating (gradual post-Buddha compilation culminating at the Third Council).',
      distractorAnalysis: {
        0: {
          trapName: 'Writing-Down Event Conflation',
          whyTempting: 'The Pāli Canon was committed to palm-leaf manuscripts at Aluvihāra in Sri Lanka in the 1st century BCE.',
          refutation: 'Aluvihāra wrote down an existing oral canon; Aṭṭhasālinī does not claim Abhidhamma was composed there.',
        },
        2: {
          trapName: 'Sutta-First-Council Overstretch',
          whyTempting: 'Ānanda recited the Suttas at Rājagaha.',
          refutation: 'Tradition attributes Abhidhamma’s earthly lineage to Sāriputta’s school, not Ānanda alone.',
        },
        3: {
          trapName: 'Prajñāpāramitā Legend Transfer',
          whyTempting: 'Nāga-realm retrieval is a famous Buddhist origin story.',
          refutation: 'The nāga-scroll narrative belongs to Mahāyāna accounts of the Prajñāpāramitā sūtras and Nāgārjuna.',
        },
      },
    },
    {
      id: 'ta-q-032',
      number: 32,
      tier: 'Expert',
      subfield: 'kathavatthu-logic',
      topic: 'Lokottaravāda / Transcendental Speech Debate',
      sourceAnchor: 'Kathāvatthu II.10; XVIII.1–2',
      stem: 'In Kathāvatthu debates against Mahāsāṃghika / Vetulyaka ("docetic") propositions—such as the claim that the Buddha’s speech was purely supramundane or that the Buddha never truly dwelt in the human world—what stance does the Theravādin defend?',
      options: [
        'The Buddha was a phantom emanation (nirmāṇakāya) whose real body remained in Tuṣita heaven',
        'Even the Buddha’s spoken syllables and physical body belonged to the conditioned kāmāvacara world (vipāka/cittaja-rūpa), though his mind possessed supramundane wisdom',
        'Every word spoken by the Buddha was literally an unconditioned paramattha identical to Nibbāna',
        'The Buddha lost all ability to experience physical hunger or fatigue after Awakening',
      ],
      correctIndex: 1,
      correctExplanation:
        'In Kathāvatthu II.10 and XVIII.1–2, Theravāda firmly rejects docetic/transcendentalism (Vetulyaka / Mahāsāṃghika): the Buddha was a real historical human being whose body and spoken words (sadda-rūpa) were conditioned, impermanent worldly phenomena—not an illusory projection from Tuṣita.',
      teachingTakeaway:
        'Theravāda guards strict historical realism about Gotama’s body and speech even while affirming his supramundane (lokuttara) enlightenment.',
      distractorAnalysis: {
        0: {
          trapName: 'Paravādin Vetulyaka Thesis',
          whyTempting: 'This is literally the Vetulyaka / Lokottaravāda view refuted in Kv XVIII.1.',
          refutation: 'Theravāda explicitly attacks this phantom-Buddha doctrine.',
        },
        2: {
          trapName: 'Vedic Sabda-Brahman Parallel',
          whyTempting: 'Kv II.10 debates whether the Buddha’s speech (vohāra) is lokuttara.',
          refutation: 'Theravāda argues that audible speech is conditioned sound (sadda-rūpa) and conceptual language (nāma-paññatti), never unconditioned.',
        },
        3: {
          trapName: 'Body-Transcendence Myth',
          whyTempting: 'Sounds suitably reverential toward the Buddha.',
          refutation: 'The Pāli Canon records the Buddha suffering backache, dysentery, and hunger—clear signs of conditioned vipāka materiality.',
        },
      },
    },
    {
      id: 'ta-q-033',
      number: 33,
      tier: 'Basic',
      subfield: 'cittavithi-bhavanga',
      topic: 'Process-Consciousness vs. Process-Free Consciousness',
      sourceAnchor: 'Abhidhammatthasaṅgaha III–V',
      stem: 'Which three functions of consciousness are termed "process-free" (vīthimutta) because they occur outside any active sense-door or mind-door cognitive sequence?',
      options: [
        'Āvajjana, Voṭṭhapana, and Javana',
        'Paṭisandhi (rebirth-linking), Bhavaṅga (life-continuum), and Cuti (death)',
        'Cakkhu-viññāṇa, Sampaṭicchana, and Santīraṇa',
        'Parikamma, Upacāra, and Anuloma',
      ],
      correctIndex: 1,
      correctExplanation:
        'Abhidhamma splits all existential consciousness into vīthi-citta (active cognitive process) and vīthimutta (process-free: paṭisandhi, bhavaṅga, and cuti), which sustain existence itself without cognizing present external objects.',
      teachingTakeaway:
        'Vīthimutta = existence-level continuum; Vīthi-citta = active world-facing cognition.',
      distractorAnalysis: {
        0: {
          trapName: 'Active Vīthi Selection',
          whyTempting: 'Those are core Abhidhamma mental functions.',
          refutation: 'All three are quintessential parts of an active cittavīthi.',
        },
        2: {
          trapName: 'Early Sense-Door Triad',
          whyTempting: 'All three are vipāka just like bhavaṅga.',
          refutation: 'Even though they are vipāka, they occur strictly INSIDE an active five-sense-door cognitive process.',
        },
        3: {
          trapName: 'Absorption Preliminaries',
          whyTempting: 'They occur in meditative silence.',
          refutation: 'They constitute the active preparatory javanas of a mind-door appanā-vīthi.',
        },
      },
    },
    {
      id: 'ta-q-034',
      number: 34,
      tier: 'Intermediate',
      subfield: 'patthana-24-conditions',
      topic: 'Four Nutriments (Āhāra-paccaya)',
      sourceAnchor: 'Paṭṭhāna I.15; SN 12.11; Abhidhammatthasaṅgaha VIII.20',
      stem: 'In both the Nikāyas and the Paṭṭhāna’s āhāra-paccaya (nutriment condition), which four phenomena function as "nutriments" sustaining physical and mental continuity?',
      options: [
        'Solid food, water, air, and sunlight',
        'Material food (kabaḷīkārāhāra), sensory contact (phassa), mental volition (manosañcetanā), and consciousness (viññāṇa)',
        'Faith, energy, mindfulness, and wisdom',
        'Greed, hatred, delusion, and ignorance',
      ],
      correctIndex: 1,
      correctExplanation:
        'Āhāra-paccaya comprises one material nutriment (ojā inside kabaḷīkārāhāra sustaining bodily kalāpas) and three mental nutriments: phassa (nourishing feeling), manosañcetanā (nourishing rebirth in the three realms), and viññāṇa (nourishing co-arisen nāma-rūpa).',
      teachingTakeaway:
        'Abhidhamma preserves the Nikāya psychological expansion of "food": consciousness and intention feed existence just as literally as physical calories feed the body.',
      distractorAnalysis: {
        0: {
          trapName: 'Materialist Reduction',
          whyTempting: 'Only physical sustenance sounds like "nutriment."',
          refutation: 'Buddhist āhāra explicitly includes three mental nutriments alongside material food.',
        },
        2: {
          trapName: 'Five Indriyas Confusion',
          whyTempting: 'Saddhā, viriya, sati, samādhi, paññā are nourishing spiritual faculties.',
          refutation: 'Those belong to indriya-paccaya (spiritual faculties), not āhāra-paccaya.',
        },
        3: {
          trapName: 'Unwholesome Roots Error',
          whyTempting: 'Defilements "feed" saṃsāra.',
          refutation: 'Defilements operate under hetu-paccaya or upanissaya, not the technical four āhāras.',
        },
      },
    },
    {
      id: 'ta-q-035',
      number: 35,
      tier: 'Advanced',
      subfield: 'sabhava-momentary-ontology',
      topic: 'Fourfold Compactness (Ghana)',
      sourceAnchor: 'Visuddhimagga XX; Paramatthamañjūsā; Abhidhammatthavibhāvinī',
      stem: 'Which four kinds of "compactness" (ghana) must analytical vipassanā dismantle in order to shatter the illusion of a solid, enduring self or object?',
      options: [
        'Earth, water, fire, and wind',
        'Continuity (santati-ghana), group/mass (samūha-ghana), function (kicca-ghana), and object (ārammaṇa-ghana)',
        'Sensory, verbal, mental, and supramundane',
        'Past, present, future, and timeless',
      ],
      correctIndex: 1,
      correctExplanation:
        'The sub-commentarial and commentarial insight tradition identifies four layers of deceptive compactness (ghana-saññā): mistaking rapid succession for permanence (santati-ghana), clusters of rūpa/nāma for one solid block (samūha-ghana), cooperative functions for one agent (kicca-ghana), and shared object-cognition for a single subject (ārammaṇa-ghana).',
      teachingTakeaway:
        'This fourfold ghana-vinibbhoga ("dissection of compactness") is the exact philosophical bridge between Abhidhamma ontology and lived vipassanā.',
      distractorAnalysis: {
        0: {
          trapName: 'Primary-Elements Default',
          whyTempting: 'The 4 mahābhūtas are the basic material constituents inside clusters.',
          refutation: 'They are what is uncovered AFTER samūha-ghana is dissected, not the four types of compactness themselves.',
        },
        2: {
          trapName: 'Action-Door List',
          whyTempting: 'Body, speech, and mind are the three doors of action.',
          refutation: 'They do not constitute the fourfold ghana taxonomy.',
        },
        3: {
          trapName: 'Temporal Category Error',
          whyTempting: 'Continuity involves time.',
          refutation: 'Only santati-ghana addresses temporal succession; the remaining three dissect spatial/structural, functional, and cognitive-object aggregation.',
        },
      },
    },
    {
      id: 'ta-q-036',
      number: 36,
      tier: 'Intermediate',
      subfield: 'paramattha-vs-pannatti',
      topic: 'Two Types of Nibbāna',
      sourceAnchor: 'Itivuttaka 44; Visuddhimagga XVI.64–74; Dhammasaṅgaṇī',
      stem: 'What distinguishes sa-upādisesa-nibbāna from an-upādisesa-nibbāna in Theravāda doctrine?',
      options: [
        'Sa-upādisesa is temporary jhāna bliss; an-upādisesa is permanent rebirth in Brahma heaven',
        'Sa-upādisesa is the extinction of defilements while the Arahant’s kamma-born five aggregates remain alive; an-upādisesa is the complete cessation of the aggregates at the Arahant’s parinibbāna',
        'Sa-upādisesa is attained by laypeople; an-upādisesa is restricted to monastics',
        'Sa-upādisesa is conditioned (saṅkhata); an-upādisesa is unconditioned (asaṅkhata)',
      ],
      correctIndex: 1,
      correctExplanation:
        'In both modes, Nibbāna itself is one single unconditioned dhātu. It is called sa-upādisesa ("with remainder of fuel/aggregates") while the Arahant continues living with aggregates produced by past kamma, and an-upādisesa ("without remainder") upon the final death (cuti) when no new aggregates arise.',
      teachingTakeaway:
        'Note carefully: "upādi" means the five aggregates as fuel produced by past clinging—not leftover defilements! All defilements are already extinguished in sa-upādisesa.',
      distractorAnalysis: {
        0: {
          trapName: 'Mundane Heaven Misidentification',
          whyTempting: 'Brahma worlds are high meditative destinations.',
          refutation: 'Both modes of Nibbāna transcend all thirty-one planes of rebirth entirely.',
        },
        2: {
          trapName: 'Social Status Split',
          whyTempting: 'A famous misconception maps monasticism onto higher stages.',
          refutation: 'Any Arahant experiences sa-upādisesa during remaining life and an-upādisesa at death.',
        },
        3: {
          trapName: 'Ontological Splitting Error',
          whyTempting: 'Because aggregates are conditioned, students think sa-upādisesa-nibbāna must be conditioned.',
          refutation: 'Nibbāna itself is strictly unconditioned (asaṅkhata) in both aspects; only the Arahant’s residual aggregates are conditioned.',
        },
      },
    },
    {
      id: 'ta-q-037',
      number: 37,
      tier: 'Advanced',
      subfield: 'cittavithi-bhavanga',
      topic: 'Four Intensity Grades of Sense-Door Objects',
      sourceAnchor: 'Abhidhammatthasaṅgaha IV.10–15',
      stem: 'In a five-sense-door cognitive process (pañcadvāra-vīthi), what happens when an impinging physical stimulus is "slight" (paritta) rather than "very great" (atimahanta)?',
      options: [
        'It skips pañca-viññāṇa and goes straight to javana',
        'It runs through voṭṭhapana without reaching javana or tadārammaṇa, ending in bhavaṅga (voṭṭhapana-vāra)',
        'It lasts 34 mind-moments instead of 17',
        'It enters the mind-door directly as a dream',
      ],
      correctIndex: 1,
      correctExplanation:
        'Because the sense-object lasts 17 moments total, if several moments pass in atīta-bhavaṅga before bhavaṅga is stirred (paritta object), the process completes voṭṭhapana (determination) two or three times and collapses back into bhavaṅga BEFORE javana or tadārammaṇa can arise—yielding bare subconscious noticing without karmic impulse.',
      teachingTakeaway:
        'This explains subliminal peripheral impressions: you physically registered something, yet it never reached full karmic reaction (javana) or vivid retention (tadārammaṇa).',
      distractorAnalysis: {
        0: {
          trapName: 'Sequence-Bypass Violation',
          whyTempting: 'Maybe weak objects jump directly to reaction?',
          refutation: 'Cittaniyāma (fixed law of cognitive sequence) never permits a sense-door vīthi to skip pañca-viññāṇa, sampaṭicchana, or voṭṭhapana to reach javana.',
        },
        2: {
          trapName: 'Lifespan Extension Error',
          whyTempting: 'Weak things might take longer to process.',
          refutation: 'Every sense-object’s rūpa lifespan is fixed at 17 mind-moments; delay at the start simply leaves fewer moments at the end.',
        },
        3: {
          trapName: 'Dream-Door Substitution',
          whyTempting: 'Subliminal states resemble dreams.',
          refutation: 'Dreams are pure mind-door processes (manodvāra-vīthi) with full javanas, not paritta five-sense-door processes.',
        },
      },
    },
    {
      id: 'ta-q-038',
      number: 38,
      tier: 'Basic',
      subfield: 'seven-canonical-books',
      topic: 'Dhammasaṅgaṇī Mātikā Structure',
      sourceAnchor: 'Dhammasaṅgaṇī §1 (Mātikā)',
      stem: 'How many triplets (tika) and couplets (duka) make up the Abhidhamma matrix (Abhidhamma-mātikā) that opens the Dhammasaṅgaṇī and governs the taxonomy of the entire Abhidhammapiṭaka?',
      options: [
        '12 triplets and 24 couplets',
        '22 triplets (tika) and 100 couplets (duka)',
        '37 triplets and 52 couplets',
        '89 triplets and 28 couplets',
      ],
      correctIndex: 1,
      correctExplanation:
        'The Dhammasaṅgaṇī opens with the 22 Abhidhamma triplets (beginning with the famous kusala-ttika: kusalā dhammā, akusalā dhammā, avyākatā dhammā) and 100 Abhidhamma couplets (supplemented by 42 Suttanta couplets).',
      teachingTakeaway:
        'The opening triplet (wholesome, unwholesome, indeterminate) immediately establishes Abhidhamma’s ethical-psychological lens.',
      distractorAnalysis: {
        0: {
          trapName: 'Link-and-Condition Swap',
          whyTempting: '12 links and 24 paccayas are core Abhidhamma numbers.',
          refutation: 'Those are paṭiccasamuppāda and Paṭṭhāna counts, not the mātikā counts.',
        },
        2: {
          trapName: 'Bodhipakkhiya + Cetasika Mix',
          whyTempting: '37 enlightenment factors and 52 cetasikas are classic lists.',
          refutation: 'Neither 37 nor 52 represents the tikas/dukas of Dhammasaṅgaṇī.',
        },
        3: {
          trapName: 'Citta + Rūpa Mix',
          whyTempting: '89 cittas and 28 rūpas are foundational numbers.',
          refutation: 'They are paramattha tallies, not the mātikā triplets and couplets.',
        },
      },
    },
    {
      id: 'ta-q-039',
      number: 39,
      tier: 'Intermediate',
      subfield: 'commentarial-visuddhimagga',
      topic: 'Three Gateways to Liberation (Vimokkha-mukha)',
      sourceAnchor: 'Visuddhimagga XXI.66–73; Paṭisambhidāmagga',
      stem: 'At the culmination of Equanimity Toward Formations (Saṅkhārupekkhā-ñāṇa), insight takes Nibbāna via one of three "gateways to liberation" (vimokkha-mukha) corresponding to which characteristic dominates contemplation?',
      options: [
        'Greed, Hatred, and Delusion',
        'Signless (animitta ← anicca), Desireless (appaṇihita ← dukkha), and Emptiness (suññata ← anattā)',
        'Sīla, Samādhi, and Paññā',
        'Kāmāvacara, Rūpāvacara, and Arūpāvacara',
      ],
      correctIndex: 1,
      correctExplanation:
        'Buddhaghosa (following the Paṭisambhidāmagga) correlates the Three Marks directly to the three doorways by which the path enters Nibbāna: contemplating impermanence (anicca) enters the Signless liberation (animitta-vimokkha); contemplating suffering (dukkha) enters the Desireless (appaṇihita); contemplating non-self (anattā) enters Emptiness (suññata).',
      teachingTakeaway:
        'Notice that "Emptiness" (suññata) is deeply integral to Theravāda Abhidhamma-commentarial soteriology—as the non-self doorway into Nibbāna.',
      distractorAnalysis: {
        0: {
          trapName: 'Three Poisons Inversion',
          whyTempting: 'The three poisons are standard triads.',
          refutation: 'The three poisons bind to saṃsāra; they are not vimokkha-mukhas.',
        },
        2: {
          trapName: 'Three Trainings Confusion',
          whyTempting: 'They are the path’s threefold training.',
          refutation: 'Sīla-Samādhi-Paññā organize the whole Visuddhimagga, whereas vimokkha-mukha refers specifically to the final pivot from Saṅkhārupekkhā to Magga.',
        },
        3: {
          trapName: 'Three Mundane Realms Error',
          whyTempting: 'Also a classic triad in Abhidhamma.',
          refutation: 'Those are mundane realms of existence, not gateways to supramundane liberation.',
        },
      },
    },
    {
      id: 'ta-q-040',
      number: 40,
      tier: 'Expert',
      subfield: 'patthana-24-conditions',
      topic: 'Kamma-paccaya Dual Mode',
      sourceAnchor: 'Paṭṭhāna I.13; Abhidhammatthasaṅgaha VIII.19',
      stem: 'How does the Paṭṭhāna account for the causal gap between a volitional act performed decades ago and its present karmic ripening (vipāka) without positing Sarvāstivāda pan-temporal existence or Sautrāntika mental seeds (bīja)?',
      options: [
        'By dividing kamma-paccaya into simultaneous conascent kamma (sahajāta-kamma) and asynchronous kamma (nānākkhaṇika-kamma), where past cetanā uniquely exercises causal efficacy at a later time upon meeting auxiliary conditions',
        'By claiming that the past cetanā stays preserved inside a subtle astral body (antarābhava)',
        'By invoking prāpti (possession) as a citta-viprayukta-dhamma tethering the action to the person',
        'By asserting that Nibbāna records and dispenses karmic results',
      ],
      correctIndex: 0,
      correctExplanation:
        'Paṭṭhāna distinguishes sahajāta-kamma (present cetanā shaping co-arisen mental/physical states) from nānākkhaṇika-kamma ("different-moment kamma"), wherein vanished past cetanā retains the capacity to act as kamma-paccaya for later vipāka and kammaja-rūpa when the stream reaches maturation conditions—without positing persisting past substances, prāpti, or bījas.',
      teachingTakeaway:
        'Compare the three classic Abhidharma solutions to delayed kamma: Sarvāstivāda (svabhāva + prāpti), Sautrāntika (bīja/vāsanā), and Theravāda (nānākkhaṇika-kamma-paccaya).',
      distractorAnalysis: {
        1: {
          trapName: 'Antarābhava Import',
          whyTempting: 'Subtle vehicles are invoked in other traditions.',
          refutation: 'Theravāda explicitly denies antarābhava.',
        },
        2: {
          trapName: 'Sarvāstivāda Prāpti Transplant',
          whyTempting: 'Prāpti is specifically invented for this exact problem in Vaibhāṣika!',
          refutation: 'Theravāda rejects prāpti and all citta-viprayukta-saṃskāras.',
        },
        3: {
          trapName: 'Theistic Nibbāna Distortion',
          whyTempting: 'Monotheistic karma analogies imagine an overseeing distributor.',
          refutation: 'Nibbāna is wholly inactive and never administers karmic justice.',
        },
      },
    },
    {
      id: 'ta-q-041',
      number: 41,
      tier: 'Basic',
      subfield: 'paramattha-vs-pannatti',
      topic: 'Unwholesome Roots in Cittas',
      sourceAnchor: 'Abhidhammatthasaṅgaha I.4–7',
      stem: 'How many unwholesome classes of consciousness (akusala-citta) are enumerated in Theravāda Abhidhamma, and by which three roots are they grouped?',
      options: [
        '12 akusala cittas: 8 greed-rooted (lobha), 2 hatred-rooted (dosa), and 2 delusion-rooted (moha)',
        '14 akusala cittas corresponding one-to-one with the 14 akusala cetasikas',
        '8 akusala cittas divided evenly across the four planes',
        '24 akusala cittas matching the 24 Paṭṭhāna conditions',
      ],
      correctIndex: 0,
      correctExplanation:
        'There are 12 akusala cittas: 8 lobha-mūla (combining joy/equanimity, wrong-view/no-view, unprompted/prompted), 2 dosa-mūla (always accompanied by displeasure domanassa, unprompted/prompted), and 2 moha-mūla (always accompanied by equanimity, paired with doubt vicikicchā or restlessness uddhacca).',
      teachingTakeaway:
        'Notice the asymmetry: delusion (moha) accompanies ALL 12, yet 2 cittas are "delusion-only" (moha-mūla) without greed or hatred.',
      distractorAnalysis: {
        1: {
          trapName: 'Citta-Cetasika Count Mismatch',
          whyTempting: 'There are indeed 14 akusala cetasikas!',
          refutation: '14 is the count of unwholesome mental FACTORS (cetasikas); 12 is the count of unwholesome CONSCIOUSNESSES (cittas).',
        },
        2: {
          trapName: 'Plane-Symmetry Error',
          whyTempting: '8 sounds neat across 4 planes.',
          refutation: 'Akusala cittas occur ONLY in the sense-sphere (kāmāvacara), never in jhāna or supramundane spheres.',
        },
        3: {
          trapName: 'Number-Borrowing Trap',
          whyTempting: '24 is prominent in Abhidhamma (24 sobhana kāmāvacara cittas, 24 paccayas).',
          refutation: '24 is the count of kāmāvacara-sobhana cittas (8 kusala + 8 vipāka + 8 kiriya), not akusala.',
        },
      },
    },
    {
      id: 'ta-q-042',
      number: 42,
      tier: 'Intermediate',
      subfield: 'kathavatthu-logic',
      topic: 'Third Council Historical Context',
      sourceAnchor: 'Kathāvatthu-aṭṭhakathā; Samantapāsādikā; Mahāvaṃsa V',
      stem: 'According to Theravāda historical chronicles and commentaries, under whose patronage and leadership was the Kathāvatthu compiled to resolve sectarian disputes?',
      options: [
        'King Ajātasattu and Mahākassapa at the First Council in Rājagaha',
        'Emperor Aśoka and Moggaliputta Tissa at the Third Council in Pāṭaliputta',
        'King Kaniṣka and Vasumitra at the Fourth Council in Kashmir',
        'King Vaṭṭagāmaṇī Abhaya and Buddhaghosa at Anurādhapura',
      ],
      correctIndex: 1,
      correctExplanation:
        'Moggaliputta Tissa is recorded as convening the Third Council at Pāṭaliputta (~250 BCE) under Emperor Aśoka’s patronage, reciting the Kathāvatthu to establish Vibhajjavāda orthodoxy against heretical infiltrators and rival Nikāya doctrines.',
      teachingTakeaway:
        'Remember that modern philologists identify chronological strata within Kathāvatthu expanding beyond Aśoka’s era, while Moggaliputta Tissa stands as its foundational compiler.',
      distractorAnalysis: {
        0: {
          trapName: 'First Council Confusion',
          whyTempting: 'Rājagaha is the most famous early council.',
          refutation: 'No sectarian Abhidhamma polemics like Pudgalavāda or Sarvāstivāda existed yet at the First Council.',
        },
        2: {
          trapName: 'Sarvāstivāda Council Swap',
          whyTempting: 'Kaniṣka’s council produced a major Abhidharma compendium.',
          refutation: 'Kaniṣka and Vasumitra compiled the Sarvāstivāda Mahāvibhāṣā, the rival tradition.',
        },
        3: {
          trapName: 'Sri Lankan Chronology Collapse',
          whyTempting: 'Both Vaṭṭagāmaṇī (1st c. BCE) and Buddhaghosa (5th c. CE) are Sri Lankan Theravāda landmarks.',
          refutation: 'They lived five centuries apart and centuries after Kathāvatthu’s Third Council origin.',
        },
      },
    },
    {
      id: 'ta-q-043',
      number: 43,
      tier: 'Advanced',
      subfield: 'commentarial-visuddhimagga',
      topic: 'Visuddhimagga Insight Progression at Bhaṅga-ñāṇa',
      sourceAnchor: 'Visuddhimagga XXI.10–28',
      stem: 'Why does Buddhaghosa treat Bhaṅgānupassanā-ñāṇa (Knowledge of Dissolution) as a decisive turning point in the Progress of Insight?',
      options: [
        'Because the meditator gains the psychic power to halt bodily aging',
        'Because attention lets go of tracking origination and presence, seeing exclusively the incessant breakup of both observed phenomena and the observing consciousness itself',
        'Because the meditator ceases all breathing permanently',
        'Because bhaṅga-ñāṇa eradicates all greed and hatred once and for all',
      ],
      correctIndex: 1,
      correctExplanation:
        'In mature Udayabbaya-ñāṇa, both rising and passing are seen; upon crossing into Bhaṅga-ñāṇa, the meditator sees ONLY dissolution—not merely the breakup of the object, but immediately the breakup of the knowing consciousness that observed it—dissolving the illusion of a stable observer.',
      teachingTakeaway:
        'Seeing the observer break up along with the observed cuts the cognitive root of the "witnessing ego" illusion.',
      distractorAnalysis: {
        0: {
          trapName: 'Siddhi Misinterpretation',
          whyTempting: 'Visuddhimagga Ch. XII–XIII discusses psychic powers (iddhi).',
          refutation: 'Vipassanā-ñāṇas deal with liberating insight into impermanence, not halting aging.',
        },
        2: {
          trapName: 'Nirodha-Samāpatti Transfer',
          whyTempting: 'Nirodha-samāpatti suspends mental/breathing activity.',
          refutation: 'Bhaṅga-ñāṇa is an intense, active vipassanā awareness, not cessation attainment.',
        },
        3: {
          trapName: 'Premature Liberation Claim',
          whyTempting: 'Bhaṅga-ñāṇa feels radically deconstructive.',
          refutation: 'Fetters are eradicated only at Magga-ñāṇa (Visuddhi 7), many insight knowledges after Bhaṅga.',
        },
      },
    },
    {
      id: 'ta-q-044',
      number: 44,
      tier: 'Expert',
      subfield: 'sabhava-momentary-ontology',
      topic: 'Debate Over Ṭhiti (Static Sub-Moment) in Citta',
      sourceAnchor: 'Yamaka; Kathāvatthu XXII.8; Paramatthadīpanī; Visuddhimagga XIV',
      stem: 'Why did Burmese master Ledi Sayadaw (and earlier canonical hints in Yamaka / Ānandavacana debates) question the rigid scholastic doctrine that mental citta possesses a static "ṭhiti" sub-moment analogous to material aging?',
      options: [
        'Because they claimed citta is eternal and never dissolves',
        'Because if a momentary citta had a distinct non-changing static phase (ṭhiti), it would contradict radical impermanence (uppāda-vaya) and the Sutta teaching that mental aging is purely its swift dissolution, not a static pause',
        'Because they accepted Sarvāstivāda fourfold saṃskṛta-lakṣaṇas instead',
        'Because they held that only materiality is impermanent while consciousness is permanent',
      ],
      correctIndex: 1,
      correctExplanation:
        'While the Visuddhimagga and Abhidhammatthasaṅgaha teach three sub-moments (uppāda-ṭhiti-bhaṅga) for all conditioned dhammas, the Yamaka (Nirodha-vāra) speaks of uppāda and vaya without mentioning ṭhiti for citta, and Ledi Sayadaw in Paramatthadīpanī pointed out that ṭhiti cannot mean frozen stasis—if used at all for nāma, it merely marks the transitional inflection between arising and ceasing.',
      teachingTakeaway:
        'This internal Theravāda debate shows deep sensitivity to the danger of reifying "persistence" inside a moment.',
      distractorAnalysis: {
        0: {
          trapName: 'Eternalist Inversion',
          whyTempting: 'Rejecting a sub-moment sounds like changing the time-scale.',
          refutation: 'Questioning ṭhiti actually makes impermanence MORE radical, not eternal!',
        },
        2: {
          trapName: 'Vaibhāṣika Confusion',
          whyTempting: 'Sarvāstivāda also debates saṃskṛta-lakṣaṇas.',
          refutation: 'Sarvāstivāda posits FOUR (adding sthiti AND jarā as real citta-viprayukta forces), which Theravāda rejects even more strongly.',
        },
        3: {
          trapName: 'Cartesian Mind-Permanence Trap',
          whyTempting: 'Western dualism often contrasts changeable matter with stable soul.',
          refutation: 'Buddhism holds consciousness is actually MORE fleeting (1 cittakkhaṇa) than materiality (17 cittakkhaṇas)!',
        },
      },
    },
    {
      id: 'ta-q-045',
      number: 45,
      tier: 'Intermediate',
      subfield: 'paramattha-vs-pannatti',
      topic: 'Abstinence Cetasikas (Virati)',
      sourceAnchor: 'Abhidhammatthasaṅgaha II.7–8',
      stem: 'Why are the three abstinence mental factors (virati: right speech, right action, right livelihood) counted among the "occasional" beautiful factors rather than the 19 universal beautiful factors (sobhana-sādhāraṇa)?',
      options: [
        'Because they only exist in the immaterial brahma realms',
        'Because in mundane wholesome consciousness they arise individually only when an actual occasion to refrain from a specific transgression presents itself, whereas in supramundane magga-citta all three co-arise simultaneously',
        'Because they are unwholesome factors transformed by concentration',
        'Because they belong to rūpa rather than cetasika',
      ],
      correctIndex: 1,
      correctExplanation:
        'Unlike faith or mindfulness—which are present in every beautiful citta—sammā-vācā, sammā-kammanta, and sammā-ājīva arise in mundane wholesome thoughts only singly (and only when deliberately refraining from lying, killing, wrong livelihood, etc.). Only at the moment of the Noble Path (lokuttara magga) do all three co-arise together to sever transgressions at the root.',
      teachingTakeaway:
        'This nuance explains how ethical restraint functions both situationally in daily life and unifiedly as factors of the Noble Eightfold Path at magga.',
      distractorAnalysis: {
        0: {
          trapName: 'Realm-Restriction Error',
          whyTempting: 'Brahmas are morally pure.',
          refutation: 'In rūpa and arūpa jhāna spheres there are no bodily/verbal transgressions to abstain from, so mundane viratis do not even arise there!',
        },
        2: {
          trapName: 'Tantric Alchemy Projection',
          whyTempting: 'Some later systems speak of transforming poisons.',
          refutation: 'Abhidhamma strictly forbids wholesome and unwholesome cetasikas from mixing in the same citta.',
        },
        3: {
          trapName: 'Bodily-Action Confusion',
          whyTempting: 'Speech and action seem physical.',
          refutation: 'The restraint itself (virati) is a mental cetasika of abstaining, not physical kāya-viññatti.',
        },
      },
    },
    {
      id: 'ta-q-046',
      number: 46,
      tier: 'Intermediate',
      subfield: 'patthana-24-conditions',
      topic: 'Four Adhipati (Predominance) Factors',
      sourceAnchor: 'Paṭṭhāna I.3; Vibhaṅga Ch. 9 (Iddhipāda); Abhidhammatthasaṅgaha VII / VIII',
      stem: 'Which four mental factors can serve as Conascent Predominance Condition (sahajātādhipati-paccaya), provided only one rules a given javana consciousness at a time?',
      options: [
        'Greed, hatred, delusion, and conceit',
        'Wish-to-act (chanda), energy (viriya), consciousness (citta), and investigation (vīmaṃsā / paññā)',
        'Contact, feeling, perception, and volition',
        'Earth, water, fire, and wind',
      ],
      correctIndex: 1,
      correctExplanation:
        'Identical to the four bases of spiritual power (iddhipāda), the four adhipatis—chanda, viriya, citta, and vīmaṃsā—cannot share the throne simultaneously: whichever single factor dominates a javana consciousness acts as sahajātādhipati-paccaya over its co-arisen associates.',
      teachingTakeaway:
        'Remember the royal rule of adhipati: like a monarch, only ONE of the four (chanda, viriya, citta, or vīmaṃsā) can be predominant in any single citta.',
      distractorAnalysis: {
        0: {
          trapName: 'Akusala Dominance Guess',
          whyTempting: 'Greed and anger feel intensely dominant.',
          refutation: 'Interestingly, chanda (wish-to-act), viriya, and citta CAN be dominant in akusala javanas too (never vīmaṃsā), but greed/hatred themselves are hetus, not the 4 adhipatis.',
        },
        2: {
          trapName: 'Universal-Factor Confusion',
          whyTempting: 'All four co-arise in every citta.',
          refutation: 'Because all four universal factors must operate simultaneously, they cannot serve as an exclusive sovereign adhipati.',
        },
        3: {
          trapName: 'Physical Predominance Error',
          whyTempting: 'Mahābhūtas support all matter.',
          refutation: 'Adhipati-paccaya operates solely via dominant mental leadership (or a prized ārammaṇādhipati object).',
        },
      },
    },
    {
      id: 'ta-q-047',
      number: 47,
      tier: 'Advanced',
      subfield: 'cittavithi-bhavanga',
      topic: 'Arahant’s Smile-Producing Consciousness (Hasituppāda)',
      sourceAnchor: 'Abhidhammatthasaṅgaha I.10; Aṭṭhasālinī 293',
      stem: 'What makes the 18th rootless consciousness, Hasituppāda-citta (smile-producing consciousness), unique in the Theravāda classification of the 89 cittas?',
      options: [
        'It is the only unwholesome consciousness that an Arahant can still experience',
        'It is a rootless functional (ahetuka kiriya) citta exclusive to Buddhas and Arahants when smiling cleanly at an ordinary sense-object without karmic accumulation or attachment',
        'It is the consciousness that links an Arahant to a Pure Land after parinibbāna',
        'It is the only citta that can arise without any cetasikas',
      ],
      correctIndex: 1,
      correctExplanation:
        'Ordinary beings smile with lobha-mūla or kāmāvacara-kusala cittas (or mahākusala), whereas an Arahant smiles either with sahetuka mahākiriya cittas or with the unique rootless functional hasituppāda-citta—expressing serene joy (somanassa) with zero karmic production.',
      teachingTakeaway:
        'Even an Arahant’s subtle smile has its own dedicated slot in the 89-citta taxonomy, proving liberation eliminates clinging without eliminating responsive warmth.',
      distractorAnalysis: {
        0: {
          trapName: 'Arahant Akusala Fallacy',
          whyTempting: 'Students forget Arahants have zero akusala cittas.',
          refutation: 'An Arahant has utterly eradicated all 12 akusala cittas.',
        },
        2: {
          trapName: 'Pure Land Import',
          whyTempting: 'Pure Land traditions emphasize post-mortem spiritual realms.',
          refutation: 'An Arahant enters an-upādisesa-nibbāna with zero rebirth-linking (paṭisandhi).',
        },
        3: {
          trapName: 'Bare-Citta Fallacy',
          whyTempting: 'Being "rootless" (ahetuka) sounds like having no factors.',
          refutation: 'No citta ever arises without at least the 7 universal cetasikas; hasituppāda has 12–13 cetasikas (7 universals + pakiṇṇakas including somanassa).',
        },
      },
    },
    {
      id: 'ta-q-048',
      number: 48,
      tier: 'Expert',
      subfield: 'seven-canonical-books',
      topic: 'Dhātukathā 14 Methods of Inclusion',
      sourceAnchor: 'Dhātukathā (Mātikā & Ch. 1–14)',
      stem: 'What is the defining philosophical purpose of the Dhātukathā ("Discourse on Elements"), the third book of the Pāli Abhidhammapiṭaka?',
      options: [
        'To narrate past-life Jātaka stories of Sāriputta',
        'To test exhaustively, across 14 logical methods, which dhammas are included/unincluded (saṅgaha/asaṅgaha) and associated/dissociated (sampayutta/vippayutta) with the 5 aggregates, 12 sense-bases, and 18 elements',
        'To prescribe herbal medicines for monastic illnesses',
        'To classify 24 modes of temporal persistence across past and future',
      ],
      correctIndex: 1,
      correctExplanation:
        'The Dhātukathā cross-maps all dhammas (from the mātikās and 125 items) against the khandhas, āyatanas, and dhātus via 14 methods of inclusion (saṅgaha) and mental association (sampayoga), ensuring a student knows exactly where Nibbāna, paññatti, cetasikas, and rūpa sit across every canonical framework.',
      teachingTakeaway:
        'For example, Dhātukathā proves that Nibbāna is unincluded in the 5 khandhas (khandha-vimutta) yet IS included in dhammāyatana and dhammadhātu!',
      distractorAnalysis: {
        0: {
          trapName: 'Khuddaka Nikāya Confusion',
          whyTempting: 'Jātakas and Apadāna are also canonical.',
          refutation: 'Narrative stories belong to the Suttapiṭaka, not Dhātukathā.',
        },
        2: {
          trapName: 'Vinaya Bhesajjakkhandhaka Confusion',
          whyTempting: 'Ancient elements (dhātu) are also used in Āyurveda.',
          refutation: 'Dhātukathā’s dhātus are the 18 cognitive elements (6 senses + 6 objects + 6 consciousnesses), not medical humors.',
        },
        3: {
          trapName: 'Paṭṭhāna + Sarvāstivāda Hybrid',
          whyTempting: '24 modes sounds like Paṭṭhāna.',
          refutation: 'Paṭṭhāna covers 24 conditions, and neither book teaches persistence across past and future.',
        },
      },
    },
    {
      id: 'ta-q-049',
      number: 49,
      tier: 'Advanced',
      subfield: 'commentarial-visuddhimagga',
      topic: 'Aṭṭhakathā Tradition: Buddhaghosa vs. Buddhadatta',
      sourceAnchor: 'Abhidhammāvatāra (Buddhadatta); Visuddhimagga (Buddhaghosa)',
      stem: 'Which 5th-century South Indian Theravāda scholar-monk, contemporary with Buddhaghosa, authored the Abhidhammāvatāra and Rūpārūpavibhāga, pioneering the transition from vast Aṭṭhakathā prose to concise topical Abhidhamma manuals?',
      options: [
        'Ācariya Anuruddha',
        'Ācariya Buddhadatta',
        'Dhammapāla of Badaratittha',
        'Ledi Sayadaw',
      ],
      correctIndex: 1,
      correctExplanation:
        'Buddhadatta (5th c. CE, Uragapura in the Coḷa kingdom) wrote the Abhidhammāvatāra ("Descent into Abhidhamma") and Rūpārūpavibhāga, reorganizing Abhidhamma around the fourfold scheme (citta, cetasika, rūpa, nibbāna) centuries before Anuruddha perfected the format in the Abhidhammatthasaṅgaha.',
      teachingTakeaway:
        'Buddhadatta’s fourfold reorganization (citta, cetasika, rūpa, nibbāna) paved the exact path for the Abhidhammatthasaṅgaha.',
      distractorAnalysis: {
        0: {
          trapName: 'Later Master Substitution',
          whyTempting: 'Anuruddha wrote the most famous concise manual, Abhidhammatthasaṅgaha.',
          refutation: 'Anuruddha lived around the 11th–12th century CE, roughly 600–700 years after Buddhaghosa.',
        },
        2: {
          trapName: 'Sub-Commentator Swap',
          whyTempting: 'Dhammapāla was also a brilliant South Indian Theravāda scholar.',
          refutation: 'Dhammapāla lived slightly later (c. 6th c.) and wrote the Paramatthamañjūsā ṭīkā on Visuddhimagga plus commentaries on Khuddaka texts.',
        },
        3: {
          trapName: 'Modern Era Anachronism',
          whyTempting: 'Ledi Sayadaw wrote Paramatthadīpanī.',
          refutation: 'Ledi Sayadaw lived in 19th–20th century Burma (1846–1923).',
        },
      },
    },
    {
      id: 'ta-q-050',
      number: 50,
      tier: 'Expert',
      subfield: 'paramattha-vs-pannatti',
      topic: 'Rūpa-Dhamma Excluded from Arūpaloka',
      sourceAnchor: 'Abhidhammatthasaṅgaha V.11–14; Vibhaṅga',
      stem: 'In Theravāda cosmology and Abhidhamma psychology, how many paramattha categories are instantiated in an immaterial (arūpāvacara) Brahma realm?',
      options: [
        'All four (citta, cetasika, rūpa, nibbāna)',
        'Only two conditioned categories (citta and cetasika), completely devoid of rūpa (and thus devoid of physical sense-doors and hadayavatthu), while nibbāna remains accessible as an object if the being is an Ariya',
        'Only citta alone, with zero cetasikas',
        'Only nibbāna and rūpa, without consciousness',
      ],
      correctIndex: 1,
      correctExplanation:
        'Beings reborn in the four immaterial spheres (arūpa-bhūmi) possess only the four mental aggregates (citta + cetasikas) and zero rūpa—meaning no eye, ear, nose, tongue, body, sex-faculty, or heart-base! An Ariya born there (e.g., an Anāgāmin) can still attain Arahantship by taking Nibbāna via mind-door insight, though an unawakened being cannot hear the Dhamma there for lack of ears.',
      teachingTakeaway:
        'Arūpaloka proves Theravāda Abhidhamma is NOT reductive physicalism: mind can arise without hadayavatthu in immaterial planes, yet remains strictly conditional and impermanent.',
      distractorAnalysis: {
        0: {
          trapName: 'Physicalist Universalism',
          whyTempting: 'In kāma and rūpa planes, mind always depends on a physical base.',
          refutation: 'Arūpaloka is literally defined by the complete absence of rūpa.',
        },
        2: {
          trapName: 'Bare-Consciousness Fallacy',
          whyTempting: 'The 4th formless sphere sounds almost empty of mental content.',
          refutation: 'Every citta without exception requires at least the 7 universal cetasikas (plus arūpa-jhāna factors like upekkhā and ekaggatā).',
        },
        3: {
          trapName: 'Inversion of Immateriality',
          whyTempting: 'Random option confusion.',
          refutation: 'Rūpa is precisely what is absent in arūpaloka, while consciousness is present.',
        },
      },
    },
  ],
};

export default theravadaAbhidhammaSuite;
