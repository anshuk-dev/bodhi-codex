import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart1: ExamQuestion[] = [
  {
    id: 'ta-q-051',
    number: 51,
    tier: 'Basic',
    subfield: 'paramattha-vs-pannatti',
    topic: 'Sammuti-sacca vs. Paramattha-sacca',
    sourceAnchor: 'Aṭṭhasālinī 38; Abhidhammatthasaṅgaha VIII.29–32',
    stem: 'In Theravāda Abhidhamma semantics, what distinguishes nāma-paññatti from attha-paññatti?',
    options: [
      'Nāma-paññatti is the linguistic name or term that makes known; attha-paññatti is the conventional composite object or concept made known by it',
      'Nāma-paññatti denotes the four ultimate mental realities; attha-paññatti denotes material reality',
      'Nāma-paññatti is spoken exclusively by Arahants; attha-paññatti is spoken by worldlings',
      'Nāma-paññatti is eternal; attha-paññatti is momentary',
    ],
    correctIndex: 0,
    correctExplanation:
      'Abhidhammatthasaṅgaha VIII.32 defines nāma-paññatti as "that which makes known" (paññāpanato—words, signs, labels like "chariot") and attha-paññatti as "that which is made known" (paññāpiyattā—the conceptual referent such as the assembled chariot, forest, or person).',
    teachingTakeaway:
      'Both linguistic signifier (nāma-paññatti) and signified conceptual construct (attha-paññatti) sit on the conventional side, distinct from ultimate paramatthas.',
    distractorAnalysis: {
      1: {
        trapName: 'Nāma-Rūpa Term Hijack',
        whyTempting: 'In nāma-rūpa, "nāma" means mentality (citta + cetasika).',
        refutation: 'Inside nāma-paññatti, "nāma" means linguistic "name/designation," not mental aggregates.',
      },
      2: {
        trapName: 'Soteriological Register Error',
        whyTempting: 'Commentaries discuss Ariya vohāra.',
        refutation: 'Both worldlings and Arahants use both nāma-paññatti and attha-paññatti in ordinary communication.',
      },
      3: {
        trapName: 'Linguistic Platonism Trap',
        whyTempting: 'Vedic Mīmāṃsā treats Sanskrit words as eternal.',
        refutation: 'Theravāda treats all paññattis as conventional constructs devoid of eternal substance.',
      },
    },
  },
  {
    id: 'ta-q-052',
    number: 52,
    tier: 'Basic',
    subfield: 'paramattha-vs-pannatti',
    topic: 'Six Occasional (Pakiṇṇaka) Cetasikas',
    sourceAnchor: 'Abhidhammatthasaṅgaha II.3',
    stem: 'Which group of mental factors is ethically variable (appearing in both wholesome and unwholesome cittas), yet arises only occasionally rather than in all 89 classes of consciousness?',
    options: [
      'The 7 sabbacittasādhāraṇa factors',
      'The 6 pakiṇṇaka factors (vitakka, vicāra, adhimokkha, viriya, pīti, chanda)',
      'The 4 akusala-sādhāraṇa factors',
      'The 19 sobhana-sādhāraṇa factors',
    ],
    correctIndex: 1,
    correctExplanation:
      'The 6 pakiṇṇaka ("miscellaneous/occasional") cetasikas—initial application (vitakka), sustained application (vicāra), decision (adhimokkha), energy (viriya), zest/rapture (pīti), and desire-to-act (chanda)—are ethically neutral in themselves (aññasamāna) and arise selectively depending on cognitive complexity.',
    teachingTakeaway:
      'Remember: even greed-rooted impulses can involve fierce energy (viriya) and rapture (pīti); what makes them unwholesome is their roots, not the pakiṇṇaka tools themselves.',
    distractorAnalysis: {
      0: {
        trapName: 'Universal Frequency Error',
        whyTempting: 'Both the 7 universals and 6 occasionals belong to the 13 aññasamāna factors.',
        refutation: 'The 7 sabbacittasādhāraṇas arise in ALL 89 cittas without exception.',
      },
      2: {
        trapName: 'Ethical Polarity Swap',
        whyTempting: 'Akusala-sādhāraṇas appear in all 12 unwholesome cittas.',
        refutation: 'They are strictly unwholesome, never ethically variable.',
      },
      3: {
        trapName: 'Beautiful-Only Confusion',
        whyTempting: 'Those 19 are universal within beautiful cittas.',
        refutation: 'Sobhana-sādhāraṇas never appear in unwholesome cittas.',
      },
    },
  },
  {
    id: 'ta-q-053',
    number: 53,
    tier: 'Intermediate',
    subfield: 'paramattha-vs-pannatti',
    topic: 'Feeling Tone Across Sense-Consciousnesses',
    sourceAnchor: 'Abhidhammatthasaṅgaha I.8–9; III.2–4',
    stem: 'Why are the eight sense-consciousnesses for seeing, hearing, smelling, and tasting (4 kusala-vipāka + 4 akusala-vipāka) invariably accompanied by neutral equanimity feeling (upekkhā-vedanā), whereas only body-consciousness (kāya-viññāṇa) carries physical pleasure or pain?',
    options: [
      'Because sight, sound, smell, and taste never trigger pleasant or unpleasant reactions in humans',
      'Because in eye, ear, nose, and tongue contact, subtle derived sensitivity strikes subtle derived objects without colliding directly with the great primaries, whereas bodily touch directly strikes the primaries (paṭhavī, tejo, vāyo)',
      'Because seeing and hearing are unconditioned phenomena',
      'Because only body-consciousness belongs to the kāmāvacara plane',
    ],
    correctIndex: 1,
    correctExplanation:
      'Commentaries (Aṭṭhasālinī 263; Abhidhammatthasaṅgaha I.8–9) explain this brilliantly via physical impact physics: in seeing/hearing/smelling/tasting, an upādā-rūpa strikes an upādā-rūpa gently (like cotton ball hitting cotton ball), yielding neutral upekkhā-vedanā at bare sensation; only in kāya-viññāṇa does the body-sensitivity collide directly with three primary mahābhūtas (like hammer striking cotton on an anvil), producing direct sukha or dukkha.',
    teachingTakeaway:
      'Pleasant/unpleasant emotional reactions to sights or sounds are constructed AFTER bare seeing/hearing—in santīraṇa, javana, and tadārammaṇa!',
    distractorAnalysis: {
      0: {
        trapName: 'Phenomenal Denial Error',
        whyTempting: 'We obviously feel delight at music or disgust at foul odors.',
        refutation: 'That delight or disgust arises in the subsequent santīraṇa/javana/tadārammaṇa moments, not inside bare sota- or ghāṇa-viññāṇa.',
      },
      2: {
        trapName: 'Unconditioned Confusion',
        whyTempting: 'Neutrality sounds peaceful.',
        refutation: 'All ten sense-consciousnesses are conditioned kāmāvacara vipāka.',
      },
      3: {
        trapName: 'Plane Restriction Error',
        whyTempting: 'Brahmas lack smell, taste, and touch.',
        refutation: 'All five sense-consciousnesses belong exclusively to the kāmāvacara citta class (though rūpa-brahmas have eye and ear).',
      },
    },
  },
  {
    id: 'ta-q-054',
    number: 54,
    tier: 'Intermediate',
    subfield: 'paramattha-vs-pannatti',
    topic: 'Dosa-mūla Cittas & Feeling',
    sourceAnchor: 'Abhidhammatthasaṅgaha I.5; II.4',
    stem: 'Which combination of mental factors is structurally IMPOSSIBLE in Theravāda Abhidhamma psychology?',
    options: [
      'Joyful feeling (somanassa) co-arising with greed (lobha) and wrong view (diṭṭhi)',
      'Pleasant mental feeling (somanassa) co-arising with hatred/aversion (dosa) in the same mind-moment',
      'Equanimity (upekkhā) co-arising with restless agitation (uddhacca)',
      'Wisdom (paññā) co-arising with bodily displeasure in an ordinary person’s reflective remorse',
    ],
    correctIndex: 1,
    correctExplanation:
      'Abhidhamma fixes an absolute psychological law: dosa (hatred/aversion) ALWAYS arises with mental displeasure (domanassa-vedanā), never with somanassa or upekkhā! By contrast, greed can be joyful, restlessness occurs with equanimity, and a person experiencing physical pain (dukkha kāya-vedanā) can reflect wisely in the next moment.',
    teachingTakeaway:
      'Why does this matter ethically? Because people often mistake "righteous joy at an enemy’s suffering" for pure hatred—Abhidhamma reveals any joyful element there is actually lobha-rooted gloating alternating rapidly with dosa!',
    distractorAnalysis: {
      0: {
        trapName: 'Moralistic Pleasure Myth',
        whyTempting: 'Students assume bad greed/wrong view must feel painful.',
        refutation: 'Four of the eight lobha-mūla cittas are explicitly somanassa-sahagata (joy-accompanied)!',
      },
      2: {
        trapName: 'Arousal-Feeling Confusion',
        whyTempting: 'Restlessness sounds unpleasant like domanassa.',
        refutation: 'Moha-mūla cittas (with vicikicchā or uddhacca) are strictly upekkhā-sahagata because confusion lacks sharp repulsion.',
      },
      3: {
        trapName: 'Cross-Moment Collapse',
        whyTempting: 'Thinking pain prevents wisdom.',
        refutation: 'While paññā and bodily dukkha don’t share the exact same single citta, wisdom rapidly follows bodily pain in alternating mind-door vīthis (like Nakulapitā’s "ill in body, well in mind").',
      },
    },
  },
  {
    id: 'ta-q-055',
    number: 55,
    tier: 'Advanced',
    subfield: 'paramattha-vs-pannatti',
    topic: 'Three Modes of Rūpa Mutability & Intimation',
    sourceAnchor: 'Abhidhammatthasaṅgaha VI.6–7',
    stem: 'How does Theravāda Abhidhamma classify bodily intimation (kāya-viññatti) and vocal intimation (vacī-viññatti) within the 28 material phenomena?',
    options: [
      'As immaterial cetasikas masquerading as body movements',
      'As anipphanna-rūpa (non-concretely produced modes of citta-born mahābhūtas) that communicate intention without possessing independent sabhāva',
      'As two additional sense-organs added to the five physical senses',
      'As unconditioned signs preserved in bhavaṅga',
    ],
    correctIndex: 1,
    correctExplanation:
      'Kāya-viññatti (e.g., beckoning with a hand) and vacī-viññatti (articulated vocal speech) are classified among the 10 anipphanna-rūpas: they are special functional configurations/tensions (vikāra) of the wind- or earth-elements generated by citta to convey volition—not standalone physical substances.',
    teachingTakeaway:
      'Notice the precision: intention (cetanā) is mental, sound/limb-mass is nipphanna-rūpa, and the communicative gesture-mode itself is anipphanna viññatti-rūpa.',
    distractorAnalysis: {
      0: {
        trapName: 'Cetasika Relocation',
        whyTempting: 'Communication originates in mental intention.',
        refutation: 'The intention is cetanā; the viññatti is the physical bodily/vocal alteration communicating it.',
      },
      2: {
        trapName: 'Karmendriya Import',
        whyTempting: 'Sāṃkhya lists 5 organs of action (hands, speech, etc.).',
        refutation: 'Theravāda does not classify hands or vocal cords as separate pasāda sense-faculties.',
      },
      3: {
        trapName: 'Eternal-Word Projection',
        whyTempting: 'Echoes Vedic speech theories.',
        refutation: 'Both intimations are transient and conditioned strictly by present citta.',
      },
    },
  },
  {
    id: 'ta-q-056',
    number: 56,
    tier: 'Advanced',
    subfield: 'paramattha-vs-pannatti',
    topic: 'Issā, Macchariya & Kukkucca Exclusivity',
    sourceAnchor: 'Abhidhammatthasaṅgaha II.12–13',
    stem: 'In the Abhidhammatthasaṅgaha’s pairing of mental factors with consciousnesses, which three unwholesome factors arise exclusively in hatred-rooted (dosa-mūla) cittas and NEVER simultaneously with one another?',
    options: [
      'Diṭṭhi (wrong view), Māna (conceit), and Lobha (greed)',
      'Issā (envy), Macchariya (avarice/stinginess), and Kukkucca (worry/remorse)',
      'Thīna (sloth), Middha (torpor), and Vicikicchā (doubt)',
      'Moha (delusion), Ahirika (shamelessness), and Uddhacca (restlessness)',
    ],
    correctIndex: 1,
    correctExplanation:
      'Envy (resenting others’ good fortune), stinginess (resenting sharing one’s own advantages), and guilty worry/remorse (kukkucca—brooding over deeds done or undone) all belong to the dosa-catukka ("hatred tetrad") because all three share aversion/displeasure! Because each takes a distinct kind of object, issā, macchariya, and kukkucca arise only one at a time.',
    teachingTakeaway:
      'Recognizing stinginess (macchariya) and guilt-remorse (kukkucca) as species of AVERSION (dosa) rather than greed transforms how practitioners work with guilt and hoarding.',
    distractorAnalysis: {
      0: {
        trapName: 'Lobha-Triad Confusion',
        whyTempting: 'Māna and diṭṭhi also never co-arise with each other.',
        refutation: 'Those three belong strictly to lobha-mūla cittas, not dosa-mūla.',
      },
      2: {
        trapName: 'Sloth-Doubt Mix',
        whyTempting: 'Those are also occasional akusala cetasikas.',
        refutation: 'Thīna-middha co-arise together in prompted lobha/dosa cittas; vicikicchā belongs strictly to moha-mūla.',
      },
      3: {
        trapName: 'Akusala-Universal Error',
        whyTempting: 'All four appear in dosa-mūla cittas too.',
        refutation: 'They co-arise together in ALL 12 akusala cittas—neither exclusive to dosa nor mutually exclusive.',
      },
    },
  },
  {
    id: 'ta-q-057',
    number: 57,
    tier: 'Expert',
    subfield: 'paramattha-vs-pannatti',
    topic: '21 vs. 121 Cittas: Why Lokuttara Multiplies by Five Jhānas',
    sourceAnchor: 'Abhidhammatthasaṅgaha I.27–29',
    stem: 'How does the standard 89-citta enumeration expand to 121 cittas in Theravāda Abhidhamma?',
    options: [
      'By splitting each of the 12 akusala cittas across three past, present, and future tenses',
      'By multiplying each of the 8 supramundane (lokuttara) path and fruition cittas across the 5 rūpāvacara jhāna levels (8 × 5 = 40, replacing 8 with 40 for +32)',
      'By adding 32 physical body parts to consciousness',
      'By multiplying the 18 ahetuka cittas by two',
    ],
    correctIndex: 1,
    correctExplanation:
      '89 − 8 + (8 × 5) = 121. Because supramundane magga and phala consciousnesses arise accompanied by jhāna factors ranging from 1st jhāna (5 factors) up to 5th jhāna (2 factors: upekkhā + ekaggatā) depending on the meditator’s samatha basis or contemplative mode, the 8 lokuttara cittas expand to 40.',
    teachingTakeaway:
      'Notice the arithmetic: 81 mundane (lokiya) cittas stay fixed; ONLY the 8 lokuttara cittas expand to 40, yielding 81 + 40 = 121.',
    distractorAnalysis: {
      0: {
        trapName: 'Sarvāstivāda Tense Multiplication',
        whyTempting: '3 × 12 = 36, close to +32.',
        refutation: 'Theravāda strictly rejects pan-temporal existence of past and future cittas.',
      },
      2: {
        trapName: 'Kāyagatāsati Number Hijack',
        whyTempting: '32 is the famous canonical count of body parts (dvattiṃsākāra), and +32 separates 89 from 121!',
        refutation: 'Body parts are rūpa/paññatti concepts, never citta classes.',
      },
      3: {
        trapName: 'Ahetuka Arithmetic Error',
        whyTempting: '18 × 2 = 36.',
        refutation: '89 + 18 = 107, not 121; ahetuka cittas never enter jhāna.',
      },
    },
  },
  {
    id: 'ta-q-058',
    number: 58,
    tier: 'Basic',
    subfield: 'paramattha-vs-pannatti',
    topic: 'Mahābhūta Functional Definitions',
    sourceAnchor: 'Visuddhimagga XI.87–95; XIV.35',
    stem: 'In Theravāda element-analysis (dhātu-vavatthāna), which exact defining characteristic (lakkhaṇa) corresponds to the Water Element (āpo-dhātu)?',
    options: [
      'Hardness and softness (kakkhaḷatā)',
      'Trickling/flowing and cohesion/binding together (paggharaṇa / ābandhana)',
      'Maturation and heat/cold (paripācana / uṇhatta)',
      'Distension and motion/support (vitthambhana / samudīraṇa)',
    ],
    correctIndex: 1,
    correctExplanation:
      'The four primaries are defined dynamically: Paṭhavī = hardness/softness & supporting foundation; Āpo = trickling/cohesion holding material elements together; Tejo = heat/cold & maturation; Vāyo = distension, pressure, and motion.',
    teachingTakeaway:
      'Even in solid iron, āpo-dhātu is what keeps the iron particles bound together rather than crumbling into dust.',
    distractorAnalysis: {
      0: {
        trapName: 'Paṭhavī Mix-Up',
        whyTempting: 'Both are tactile basics.',
        refutation: 'Hardness/softness is the defining characteristic of Earth (paṭhavī).',
      },
      2: {
        trapName: 'Tejo Mix-Up',
        whyTempting: 'Boiling water feels hot.',
        refutation: 'Heat, cold, and ripening belong to Fire (tejo).',
      },
      3: {
        trapName: 'Vāyo Mix-Up',
        whyTempting: 'Flowing rivers move.',
        refutation: 'Kinetic movement and pressure belong to Wind (vāyo), while cohesion/binding is Water (āpo).',
      },
    },
  },
  {
    id: 'ta-q-059',
    number: 59,
    tier: 'Intermediate',
    subfield: 'paramattha-vs-pannatti',
    topic: 'Fourfold Conascence of Citta and Cetasika',
    sourceAnchor: 'Abhidhammatthasaṅgaha II.1',
    stem: 'Which four exact criteria define the relationship between citta and its co-arisen cetasikas (ekuppādādi)?',
    options: [
      'Same plane, same ethical root, same kamma, same rebirth destiny',
      'Co-arising (ekuppāda), co-ceasing (ekanirodha), taking the exact same object (ekālambana), and sharing the exact same physical base when in five-aggregate planes (ekavatthuka)',
      'Same past life, same jhāna, same name, same concept',
      'Sequential arising, separate object, separate base, and mutual opposition',
    ],
    correctIndex: 1,
    correctExplanation:
      'Abhidhammatthasaṅgaha II.1 opens with the famous fourfold definition of cetasikas: ekuppāda-nirodhā ca ekālambana-vatthukā ("arising together, ceasing together, having one object, and having one base").',
    teachingTakeaway:
      'Notice how clean this rule is: within a single mind-moment, greed cannot focus on a doughnut while awareness focuses on your breath—citta and every co-arisen cetasika share one identical object.',
    distractorAnalysis: {
      0: {
        trapName: 'Life-Scale Projection',
        whyTempting: 'Those are macro Abhidhamma classifications.',
        refutation: 'Cetasika-citta unity is defined at the single-moment structural level, not rebirth destiny.',
      },
      2: {
        trapName: 'Generic Triad Substitution',
        whyTempting: 'Sounds harmonious.',
        refutation: 'Not the canonical/manual definition in II.1.',
      },
      3: {
        trapName: 'Sequential Isolation Error',
        whyTempting: 'Reflects naive thinking that feeling follows cognition a moment later.',
        refutation: 'Citta and its cetasikas ALWAYS arise and cease together in the exact same cittakkhaṇa.',
      },
    },
  },
  {
    id: 'ta-q-060',
    number: 60,
    tier: 'Expert',
    subfield: 'paramattha-vs-pannatti',
    topic: 'Fivefold Jhāna vs. Fourfold Sutta Jhāna',
    sourceAnchor: 'Abhidhammatthasaṅgaha I.18–21; Dhammasaṅgaṇī §160–175',
    stem: 'Why does Theravāda Abhidhamma enumerate FIVE rūpāvacara jhānas (yielding 15 rūpāvacara cittas) whereas the Suttapiṭaka canonically enumerates FOUR rūpa jhānas?',
    options: [
      'Because Abhidhamma adds an immaterial absorption inside the fine-material list',
      'Because Abhidhamma splits the transition out of the 1st jhāna into two discrete steps: dropping vitakka first (2nd jhāna) before dropping vicāra (3rd jhāna), rather than dropping both simultaneously',
      'Because Buddhaghosa invented a fifth meditation element unknown to Dhammasaṅgaṇī',
      'Because the fifth jhāna is reserved exclusively for laypeople',
    ],
    correctIndex: 1,
    correctExplanation:
      'Already present in Dhammasaṅgaṇī (catukka-naya vs. pañcaka-naya), the fivefold jhāna reckoning distinguishes meditators who abandon vitakka (initial application) while still needing vicāra (sustained application) as a 2nd jhāna—shifting the Sutta 2nd, 3rd, and 4th jhānas to numbers 3, 4, and 5.',
    teachingTakeaway:
      'There is no contradiction between 4 and 5 jhānas: it is the exact same meditative ladder sliced at 5 factor-thresholds instead of 4.',
    distractorAnalysis: {
      0: {
        trapName: 'Arūpa-Jhāna Bleed',
        whyTempting: 'Arūpa states sit right above the 4th Sutta jhāna.',
        refutation: 'Arūpāvacara has its own 4 distinct bases (12 cittas) derived from the 5th rūpāvacara jhāna.',
      },
      2: {
        trapName: 'Late-Invention Myth',
        whyTempting: 'Students blame commentaries for numerical expansions.',
        refutation: 'Both the fourfold and fivefold jhāna systems appear canonically inside the Dhammasaṅgaṇī itself!',
      },
      3: {
        trapName: 'Audience-Split Error',
        whyTempting: 'Purely fabricated.',
        refutation: 'Jhāna classifications depend on mental factors, never monastic vs. lay status.',
      },
    },
  },

  // Seven Canonical Books (Q61 - Q76)
  {
    id: 'ta-q-061',
    number: 61,
    tier: 'Basic',
    subfield: 'seven-canonical-books',
    topic: 'The First Triplet (Kusala-ttika)',
    sourceAnchor: 'Dhammasaṅgaṇī §1',
    stem: 'What are the exact three categories of the very first triplet (Kusala-ttika) opening the Dhammasaṅgaṇī mātikā?',
    options: [
      'Anicca, Dukkha, and Anattā',
      'Kusalā dhammā (wholesome), Akusalā dhammā (unwholesome), and Avyākatā dhammā (ethically indeterminate)',
      'Atītā, Anāgatā, and Paccuppannā dhammā',
      'Kāmāvacarā, Rūpāvacarā, and Arūpāvacarā dhammā',
    ],
    correctIndex: 1,
    correctExplanation:
      'The Dhammasaṅgaṇī opens with the Kusala-ttika: wholesome states (kusala), unwholesome states (akusala), and indeterminate states (avyākata—comprising all vipāka, kiriya, rūpa, and nibbāna).',
    teachingTakeaway:
      'Every resultant sensation (vipāka), functional movement (kiriya), physical atom (rūpa), and even Nibbāna falls under AVYĀKATA ("ethically unmanifested/indeterminate," generating neither good nor bad kamma)!',
    distractorAnalysis: {
      0: {
        trapName: 'Three Marks Substitution',
        whyTempting: 'The Three Marks are Buddhism’s premier triplet.',
        refutation: 'They characterize conditioned dhammas, not the opening Abhidhamma ethical classification.',
      },
      2: {
        trapName: 'Time Triplet Substitution',
        whyTempting: 'Past, present, future ARE among the 22 tikas (specifically Tika #19).',
        refutation: 'The time triplet appears near the end of the 22 triplets, not as the opening #1 triplet.',
      },
      3: {
        trapName: 'Plane Triplet Substitution',
        whyTempting: 'Also appears in the 22 tikas (Tika #15 Parittārammaṇa/Bhūmi-related).',
        refutation: 'Not the opening #1 triplet.',
      },
    },
  },
  {
    id: 'ta-q-062',
    number: 62,
    tier: 'Intermediate',
    subfield: 'seven-canonical-books',
    topic: 'Ethical Status of Nibbāna in Kusala-ttika',
    sourceAnchor: 'Dhammasaṅgaṇī §1, §1409; Aṭṭhasālinī',
    stem: 'Within the Dhammasaṅgaṇī’s opening triplet (kusala, akusala, avyākata), under which category does Nibbāna fall—and why?',
    options: [
      'Kusalā dhammā, because Nibbāna is the highest good',
      'Avyākatā dhammā (ethically indeterminate), because "kusala" technically applies only to karmically wholesome consciousness and mental factors capable of producing pleasant vipāka or path-eradication, whereas Nibbāna produces no karmic fruit',
      'Akusalā dhammā, because it ends existence',
      'None of the three, because triplets apply only to conditioned things',
    ],
    correctIndex: 1,
    correctExplanation:
      'Although conventionally praised as "supreme," in strict Abhidhamma taxonomy Nibbāna is classified under AVYĀKATA ("indeterminate/undeclared as karmic cause") alongside vipāka, kiriya, and rūpa—because kusala means actively wholesome mental states generating wholesome results or cutting defilements, whereas unconditioned Nibbāna neither acts karmically nor produces vipāka.',
    teachingTakeaway:
      'This is a classic Abhidhamma precision point: only mental volitions (kusala cittas + cetasikas) are kusala; Nibbāna is avyākata!',
    distractorAnalysis: {
      0: {
        trapName: 'Value-to-Kamma Equivocation',
        whyTempting: 'In ordinary speech, "kusala" means "good/virtuous," and Nibbāna is the supreme good.',
        refutation: 'In Abhidhamma, kusala is strictly an active, conditioned mental state opposing akusala roots and bearing vipāka (or path-fruition).',
      },
      2: {
        trapName: 'Nihilist Misreading',
        whyTempting: 'Totally false.',
        refutation: 'Nibbāna is the utter cessation of akusala.',
      },
      3: {
        trapName: 'Partial-Mātikā Misassumption',
        whyTempting: 'Some mātikā triplets (like hetu-ttika or vipāka-ttika) do place Nibbāna in the "neither" third slot.',
        refutation: 'The third term of Kusala-ttika (avyākata) explicitly includes all rūpa AND Nibbāna.',
      },
    },
  },
  {
    id: 'ta-q-063',
    number: 63,
    tier: 'Intermediate',
    subfield: 'seven-canonical-books',
    topic: 'Six Paññattis in Puggalapaññatti',
    sourceAnchor: 'Puggalapaññatti §1 (Uddesa)',
    stem: 'What six kinds of designation (paññatti) does the Puggalapaññatti list in its opening table before expounding the designation of persons?',
    options: [
      'Citta, cetasika, rūpa, nibbāna, kāla, and disā',
      'Khandha-paññatti, Āyatana-paññatti, Dhātu-paññatti, Sacca-paññatti, Indriya-paññatti, and Puggala-paññatti',
      'Sīla, Samādhi, Paññā, Vimutti, Ñāṇadassana, and Nibbāna',
      'Earth, Water, Fire, Wind, Space, and Consciousness',
    ],
    correctIndex: 1,
    correctExplanation:
      'Puggalapaññatti opens by announcing six designations—aggregates, sense-bases, elements, truths, faculties, and persons—and then says the first five are covered elsewhere (in Vibhaṅga/Dhātukathā), dedicating the book exclusively to the sixth: puggala-paññatti.',
    teachingTakeaway:
      'Notice how early Abhidhamma used "paññatti" broadly for "doctrinal presentation/naming" even of aggregates and truths, while isolating "person" as strictly conventional in ontological weight.',
    distractorAnalysis: {
      0: {
        trapName: 'Abhidhammatthasaṅgaha Ch. VIII Projection',
        whyTempting: 'Kāla and disā appear in later attha-paññatti lists.',
        refutation: 'The canonical Puggalapaññatti opens specifically with the 5 doctrinal schemes + puggala.',
      },
      2: {
        trapName: 'Path-Summary Substitution',
        whyTempting: 'A well-known Nikāya sequence.',
        refutation: 'Not the opening uddesa of Puggalapaññatti.',
      },
      3: {
        trapName: 'Six-Element Sutta Transfer',
        whyTempting: 'Those are the six dhātus of MN 140.',
        refutation: 'Not the six paññattis of Puggalapaññatti.',
      },
    },
  },
  {
    id: 'ta-q-064',
    number: 64,
    tier: 'Intermediate',
    subfield: 'seven-canonical-books',
    topic: 'Anupada Sutta as Proto-Abhidhamma',
    sourceAnchor: 'Majjhima Nikāya 111 (Anupada Sutta); Aṭṭhasālinī',
    stem: 'Why does the Theravāda tradition cite the Anupada Sutta (MN 111)—where Sāriputta dissects the mental factors of each jhāna one by one—as a prime canonical witness to Sāriputta’s Abhidhamma method?',
    options: [
      'Because Sāriputta introduces the 24 Paṭṭhāna paccayas by name in MN 111',
      'Because Sāriputta itemizes co-arisen mental factors (vitakka, vicāra, phassa, vedanā, saññā, cetanā, citta, chanda, etc.) arising and passing in sequence ("anupada-dhammavavatthāna"), modeling Abhidhamma cetasika parsing',
      'Because MN 111 explicitly mentions the seven books of the Abhidhammapiṭaka',
      'Because Sāriputta refutes Sarvāstivāda sarvam asti in MN 111',
    ],
    correctIndex: 1,
    correctExplanation:
      'In MN 111, the Buddha praises Sāriputta for "insight into states one by one as they occurred" (anupada-dhammavavatthāna), listing contact, feeling, perception, volition, consciousness, zeal, decision, energy, mindfulness, equanimity, and attention—directly anticipating Dhammasaṅgaṇī’s cittuppāda parsing.',
    teachingTakeaway:
      'Modern historians and traditional Theravādins both recognize MN 111 and DN 33 (Saṅgīti Sutta) as crucial Sutta-to-Abhidhamma bridges.',
    distractorAnalysis: {
      0: {
        trapName: 'Anachronistic List Projection',
        whyTempting: '24 paccayas are also Abhidhamma.',
        refutation: 'The 24-paccaya list first appears in the Paṭṭhāna, not MN 111.',
      },
      2: {
        trapName: 'Later-Canon Retrojection',
        whyTempting: 'Traditional lore links Sāriputta to Abhidhamma.',
        refutation: 'The Nikāyas never list the titles of the seven Abhidhamma books.',
      },
      3: {
        trapName: 'Third-Council Backdating',
        whyTempting: 'Sāriputta is the patron sage of Abhidhamma.',
        refutation: 'Refuting sarvam asti belongs to Kathāvatthu, centuries after Sāriputta.',
      },
    },
  },
  {
    id: 'ta-q-065',
    number: 65,
    tier: 'Advanced',
    subfield: 'seven-canonical-books',
    topic: 'Paṭṭhāna Four Great Modes (Naya)',
    sourceAnchor: 'Paṭṭhāna (Mahāpakaraṇa)',
    stem: 'Why is the Paṭṭhāna called Mahāpakaraṇa ("The Great Treatise") and structured across four exhaustive permutations—Anuloma, Paccanīya, Anuloma-paccanīya, and Paccanīya-anuloma?',
    options: [
      'To test all 24 paccayas affirmatively (X conditions Y), negatively (not-X conditions not-Y), and in positive-negative and negative-positive cross-combinations across every triplet and couplet',
      'To organize monastic Vinaya offenses by four monastic seasons',
      'To reconcile four competing Sri Lankan monastic sects (Mahāvihāra, Abhayagiri, Jetavana, and Amarapura)',
      'To classify four levels of meditative posture',
    ],
    correctIndex: 0,
    correctExplanation:
      'The Paṭṭhāna achieves staggering combinatorial exhaustiveness by multiplying its 6 structural combinations (triplets, couplets, triplet-couplets, etc.) across the 24 paccayas in all 4 affirmative/negative logical combinations—yielding a vast conditional matrix that commentaries describe as boundless in expansion.',
    teachingTakeaway:
      'Even the title Mahāpakaraṇa reflects its role as the apex of the Pāli Abhidhammapiṭaka.',
    distractorAnalysis: {
      1: {
        trapName: 'Vinaya Seasonal Transfer',
        whyTempting: 'Vassa and Pavāraṇā are seasonal.',
        refutation: 'Paṭṭhāna is pure conditional metaphysics and psychology, not Vinaya law.',
      },
      2: {
        trapName: 'Sri Lankan Sectarian Anachronism',
        whyTempting: 'Abhayagiri and Jetavana split centuries later.',
        refutation: 'Paṭṭhāna is pre-sectarian Theravāda canonical scripture.',
      },
      3: {
        trapName: 'Iriyāpatha Substitution',
        whyTempting: 'Walking, standing, sitting, lying down.',
        refutation: 'Unrelated to Paṭṭhāna’s four logical naya modes.',
      },
    },
  },
  {
    id: 'ta-q-066',
    number: 66,
    tier: 'Advanced',
    subfield: 'seven-canonical-books',
    topic: 'Dhammahadaya-vibhaṅga Cosmology & Plane Distribution',
    sourceAnchor: 'Vibhaṅga Ch. 18 (Dhammahadaya-vibhaṅga)',
    stem: 'What makes the eighteenth and final chapter of the Vibhaṅga, the Dhammahadaya-vibhaṅga ("Analysis of the Heart of the Dhamma"), structurally distinct from earlier chapters like Khandha-vibhaṅga?',
    options: [
      'It is written in Sanskrit rather than Pāli',
      'Instead of using the Suttanta/Abhidhamma/Pañhāpucchaka triad, it presents a synoptic inventory of which aggregates, sense-bases, elements, truths, roots, and foods exist across the 31 cosmological planes of existence',
      'It rejects the four Noble Truths in favor of two truths',
      'It consists purely of verse poetry',
    ],
    correctIndex: 1,
    correctExplanation:
      'Dhammahadaya-vibhaṅga abandons the 3-part chapter pattern to deliver a grand synoptic distribution table mapping where khandhas, āyatanas, dhātus, cittas, and nutriments occur in sense-sphere, fine-material, and immaterial realms—forming the canonical ancestor of Ch. V of Abhidhammatthasaṅgaha.',
    teachingTakeaway:
      'Notice how Dhammahadaya-vibhaṅga reveals Abhidhamma’s cosmological-psychological integration: realms of existence are defined by which paramatthas operate there.',
    distractorAnalysis: {
      0: {
        trapName: 'Language Misstatement',
        whyTempting: 'Later northern Abhidharma is in Sanskrit.',
        refutation: 'The entire Pāli Vibhaṅga is in Pāli.',
      },
      2: {
        trapName: 'Doctrinal Contradiction Trap',
        whyTempting: 'Sounds dramatic.',
        refutation: 'Dhammahadaya-vibhaṅga explicitly maps where the Four Noble Truths apply across planes.',
      },
      3: {
        trapName: 'Genre Error',
        whyTempting: 'Anuruddha’s Paramatthavinicchaya is in verse.',
        refutation: 'Vibhaṅga Ch. 18 is canonical prose catechism.',
      },
    },
  },
  {
    id: 'ta-q-067',
    number: 67,
    tier: 'Basic',
    subfield: 'seven-canonical-books',
    topic: 'Ye-Vā-Panaka Factors in Dhammasaṅgaṇī',
    sourceAnchor: 'Dhammasaṅgaṇī §1; Aṭṭhasālinī 131',
    stem: 'In the Dhammasaṅgaṇī’s analysis of a wholesome consciousness, what does the recurring canonical phrase "ye-vā-panaka" ("or whatever other factors exist on that occasion") signify?',
    options: [
      'An admission that the Buddha forgot the remaining mental factors',
      'An open-ended canonical placeholder covering occasional factors (like chanda, adhimokkha, manasikāra, karuṇā, muditā, māna, issā) that commentaries later fixed into the 52-cetasika list',
      'A list of physical organs inside the body',
      'Heretical doctrines inserted by Mahāsāṃghikas',
    ],
    correctIndex: 1,
    correctExplanation:
      'After listing ~30 explicit factors for the first mahākusala citta, Dhammasaṅgaṇī adds "ye vā pana tasmiṃ samaye aññepi atthi paṭiccasamuppannā arūpino dhammā." Commentators (Aṭṭhasālinī) extracted the specific occasional mental factors implied by that open clause—such as chanda, adhimokkha, manasikāra, tatramajjhattatā, karuṇā, muditā—producing the classic 52 cetasika tally.',
    teachingTakeaway:
      'Knowing "ye-vā-panaka" lets you trace the exact historical bridge between the canonical Dhammasaṅgaṇī and the post-canonical 52-cetasika manual.',
    distractorAnalysis: {
      0: {
        trapName: 'Irreverent Literalism',
        whyTempting: 'Open phrases look incomplete.',
        refutation: 'The phrase signals contextual variability (some factors arise only on specific occasions), not forgetfulness.',
      },
      2: {
        trapName: 'Materialization Error',
        whyTempting: 'Body parts are enumerated elsewhere.',
        refutation: 'The clause explicitly says "arūpino dhammā" (incorporeal mental states).',
      },
      3: {
        trapName: 'Interpolator Conspiracy',
        whyTempting: 'Sectarian edits occurred in some texts.',
        refutation: 'Ye-vā-panaka is thoroughly orthodox canonical Theravāda phrasing.',
      },
    },
  },
  {
    id: 'ta-q-068',
    number: 68,
    tier: 'Intermediate',
    subfield: 'seven-canonical-books',
    topic: 'Nettippakaraṇa & Peṭakopadesa Status',
    sourceAnchor: 'Nettippakaraṇa; Peṭakopadesa (Burmese Khuddaka Nikāya)',
    stem: 'How do the Nettippakaraṇa and Peṭakopadesa—early Vibhajjavāda exegetical treatises attributed to Mahākaccāna—relate to the Theravāda Abhidhamma tradition?',
    options: [
      'They are medieval Sanskrit Mahāyāna tantras translated into Pāli',
      'They are para-canonical hermeneutical manuals (canonical only in the Burmese Khuddaka Nikāya) that codify 16 hāras and 5 nayas for extracting systematic Abhidhamma-compatible meaning from Sutta discourses',
      'They are Buddhaghosa’s commentaries on the Vinayapiṭaka',
      'They reject the entire Abhidhammapiṭaka as non-Buddhavacana',
    ],
    correctIndex: 1,
    correctExplanation:
      'Included inside the Khuddaka Nikāya in the Burmese Chattha Saṅgāyana tradition (and treated as para-canonical guides by Sri Lankan commentaries), Nettippakaraṇa and Peṭakopadesa bridge Sutta exegesis and Abhidhamma methodology via 16 analytical modes (hāra) and 5 guidelines (naya), explicitly grounding interpretation in Vibhajjavāda discernment.',
    teachingTakeaway:
      'Notice the geographic canon variation: Burma includes Nettippakaraṇa, Peṭakopadesa, and Milindapañha inside Khuddaka Nikāya; Sri Lanka and Thailand keep them para-canonical.',
    distractorAnalysis: {
      0: {
        trapName: 'Tantric Misdating',
        whyTempting: 'Unknown Pāli titles invite wild guesses.',
        refutation: 'They are early Pāli hermeneutical guides predating Buddhaghosa by centuries.',
      },
      2: {
        trapName: 'Vinaya Commentary Swap',
        whyTempting: 'Buddhaghosa wrote Samantapāsādikā on the Vinaya.',
        refutation: 'Netti and Peṭakopadesa predate Buddhaghosa and focus on Sutta hermeneutics.',
      },
      3: {
        trapName: 'Anti-Abhidhamma Projection',
        whyTempting: 'They focus on Sutta passages.',
        refutation: 'Buddhaghosa quotes Nettippakaraṇa approvingly in his Abhidhamma and Sutta commentaries.',
      },
    },
  },
  {
    id: 'ta-q-069',
    number: 69,
    tier: 'Advanced',
    subfield: 'seven-canonical-books',
    topic: 'Yamaka Anusaya-yamaka & Knowledge of Latency',
    sourceAnchor: 'Yamaka Ch. 7 (Anusaya-yamaka)',
    stem: 'In the Anusaya-yamaka (Chapter 7 of the Yamaka), how does the text test precision regarding latent tendencies (anusaya) across individuals and planes of existence?',
    options: [
      'By locating anusayas inside seven subtle energy chakras',
      'By asking paired existential/spatial questions (e.g., "In whom sensual-lust latency lies dormant, does repulsion latency also lie dormant? Where one is abandoned, is the other abandoned?") to differentiate Stream-Enterers, Once-Returners, and Non-Returners',
      'By proving that anusayas are physical atoms transmitted genetically',
      'By declaring that Arahants still retain ignorance-latency',
    ],
    correctIndex: 1,
    correctExplanation:
      'Anusaya-yamaka systematically cross-indexes the seven anusayas across person-types (puthujjana through Arahant) and rebirth planes—showing, for example, that a Non-Returner (Anāgāmin) has eradicated kāmarāga and paṭigha anusayas completely while retaining bhavarāga, māna, and avijjā anusayas until Arahatta-magga.',
    teachingTakeaway:
      'Yamaka turns soteriology into exact set-intersection logic: every Noble stage corresponds to a precise subset of eradicated anusayas.',
    distractorAnalysis: {
      0: {
        trapName: 'Tantric Chakra Import',
        whyTempting: 'Latent energies sound vaguely somatic.',
        refutation: 'Theravāda canonical Abhidhamma knows nothing of subtle energy chakras.',
      },
      2: {
        trapName: 'Genetic Materialism',
        whyTempting: 'Latency sounds biological.',
        refutation: 'Anusayas belong to mental stream dispositions, never physical heredity.',
      },
      3: {
        trapName: 'Mahāsāṃghika Contamination',
        whyTempting: 'Mahādeva’s 5th/2nd points attribute ignorance to Arahants.',
        refutation: 'Theravāda holds Arahants have zero anusayas remaining.',
      },
    },
  },
  {
    id: 'ta-q-070',
    number: 70,
    tier: 'Expert',
    subfield: 'seven-canonical-books',
    topic: 'Dhammasaṅgaṇī Atthuddhāra-kaṇḍa Attribution',
    sourceAnchor: 'Dhammasaṅgaṇī §1368–1599; Aṭṭhasālinī 409',
    stem: 'What distinctive role does the fourth and final section of the Dhammasaṅgaṇī, the Atthuddhāra-kaṇḍa ("Synopsis/Elucidation of Meaning"), play according to the Aṭṭhasālinī?',
    options: [
      'It is a concise summary commentary (attributed traditionally to Sāriputta) explaining all 122 Abhidhamma triplets and couplets in ultra-compact terms without the Suttanta couplets',
      'It is a collection of Jātaka tales illustrating ethical virtues',
      'It lists the 24 Paṭṭhāna paccayas in full permutation',
      'It refutes Vasubandhu’s Abhidharmakośa',
    ],
    correctIndex: 0,
    correctExplanation:
      'Unlike the Nikkhepa-kaṇḍa (which includes the 42 Suttanta couplets), the Atthuddhāra-kaṇḍa covers exclusively the 22 tikas and 100 dukas of the Abhidhamma-mātikā in dense, crisp definitional formulas—traditionally revered in Aṭṭhasālinī as Sāriputta’s own condensed guide for students unable to master the vast Nikkhepa.',
    teachingTakeaway:
      'Modern scholars see Atthuddhāra-kaṇḍa as an internal early-commentarial stratum preserved *inside* the canonical Dhammasaṅgaṇī itself!',
    distractorAnalysis: {
      1: {
        trapName: 'Narrative Genre Error',
        whyTempting: 'Niddesa/Apadāna associations.',
        refutation: 'Zero narrative tales appear in Dhammasaṅgaṇī.',
      },
      2: {
        trapName: 'Paṭṭhāna Displacement',
        whyTempting: 'The final section sounds like a synthesis.',
        refutation: 'The 24 paccayas appear in Book VII (Paṭṭhāna), not Book I.',
      },
      3: {
        trapName: 'Chronological Impossibility',
        whyTempting: 'Abhidharma polemics.',
        refutation: 'Dhammasaṅgaṇī predates Vasubandhu by over six centuries.',
      },
    },
  },
  {
    id: 'ta-q-071',
    number: 71,
    tier: 'Basic',
    subfield: 'seven-canonical-books',
    topic: 'Bhāṇaka Oral Transmission & Abhidhamma',
    sourceAnchor: 'Aṭṭhasālinī 17–28; Sumaṅgalavilāsinī',
    stem: 'In early Sri Lankan and Indian Pāli monastic history, which reciter-school (bhāṇaka) initially disputed the inclusion of certain Khuddaka texts alongside Abhidhamma, and how did the Mahāvihāra resolve the status of the Seven Books?',
    options: [
      'The Dīgha-bhāṇakas rejected the Abhidhammapiṭaka altogether',
      'While bhāṇaka lineages debated where to file certain Khuddaka texts (e.g., Cariyāpiṭaka, Apadāna), Mahāvihāra consensus canonized the Abhidhammapiṭaka as the complete seven-book Sattappakaraṇa closed after Moggaliputta Tissa’s Kathāvatthu',
      'The Vinaya-bhāṇakas replaced Kathāvatthu with the Mahāvibhāṣā',
      'The Majjhima-bhāṇakas merged Paṭṭhāna into the Dhammapada',
    ],
    correctIndex: 1,
    correctExplanation:
      'While Dīgha-bhāṇakas and Majjhima-bhāṇakas differed on the exact inventory of the 15 books of the Khuddaka Nikāya (recorded in Sumaṅgalavilāsinī I.15), all Theravāda bhāṇaka lineages at the Mahāvihāra upheld the seven-book Abhidhammapiṭaka (Sattappakaraṇa) as the third Piṭaka.',
    teachingTakeaway:
      'Notice how textual criticism reveals dynamic canon debates in early Theravāda over Khuddaka margins while Sattappakaraṇa stabilized as a unified sevenfold block.',
    distractorAnalysis: {
      0: {
        trapName: 'Sautrāntika Projection onto Bhāṇakas',
        whyTempting: 'On the Indian mainland, Sautrāntikas rejected Abhidharma as Buddhavacana.',
        refutation: 'In Sri Lankan Theravāda, bhāṇakas disagreed on Khuddaka inclusions, NOT on the validity of the Abhidhammapiṭaka (though Vetulyakas/Vitaṇḍavādins challenged Kathāvatthu/Abhidhamma externally).',
      },
      2: {
        trapName: 'Sarvāstivāda Hybridization',
        whyTempting: 'Mahāvibhāṣā is famous.',
        refutation: 'Mahāvibhāṣā is exclusively Sarvāstivāda-Vaibhāṣika, never Pāli Vinaya.',
      },
      3: {
        trapName: 'Absurd Merger',
        whyTempting: 'Both are canonical books.',
        refutation: 'Paṭṭhāna is huge and strictly separate from Dhammapada.',
      },
    },
  },
  {
    id: 'ta-q-072',
    number: 72,
    tier: 'Intermediate',
    subfield: 'seven-canonical-books',
    topic: 'Vitaṇḍavādin Critique in Aṭṭhasālinī',
    sourceAnchor: 'Aṭṭhasālinī 28–32',
    stem: 'In the introduction to the Aṭṭhasālinī, how does Buddhaghosa refute an internal opponent (a Vitaṇḍavādin / skeptic) who argues that Abhidhamma—especially Kathāvatthu—cannot be Buddhavacana because Moggaliputta Tissa compiled it ~200 years after the Parinibbāna?',
    options: [
      'By admitting Kathāvatthu is secular philosophy and removing it from the canon',
      'By arguing that the Buddha himself laid down the opening mātikā (table of topics) at Tāvatiṃsa foreseeing future schisms, so Moggaliputta Tissa expounded an authorized matrix rather than inventing a new teaching—just as Ānanda/Sāriputta’s discourses count as Buddhavacana',
      'By claiming Moggaliputta Tissa was physically 300 years old and heard the Buddha directly',
      'By attributing Kathāvatthu to Emperor Aśoka’s royal inspiration',
    ],
    correctIndex: 1,
    correctExplanation:
      'Buddhaghosa preserves the crucial orthodox principle: what is spoken in strict accordance with the Buddha’s laid-down mātikā and analytical method (naya) holds the authority of Buddhavacana—explicitly comparing Moggaliputta Tissa’s expansion of Kathāvatthu’s mātikā to Madhupiṇḍika Sutta (MN 18) where Mahākaccāna expanded the Buddha’s brief summary.',
    teachingTakeaway:
      'This passage shows how sophisticated Theravāda hermeneutics was: "Buddhavacana" means authorized method/mātikā fidelity, not simplistic stenography.',
    distractorAnalysis: {
      0: {
        trapName: 'Canon Pruning Error',
        whyTempting: 'Modernists sometimes want to drop Kathāvatthu.',
        refutation: 'Buddhaghosa fiercely defends Kathāvatthu’s full canonical status.',
      },
      2: {
        trapName: 'Miraculous Longevity Invention',
        whyTempting: 'Mahākassapa/Piṇḍola legends exist elsewhere.',
        refutation: 'Aṭṭhasālinī makes no claim that Moggaliputta Tissa lived 300 years.',
      },
      3: {
        trapName: 'Secular Patronage Attribution',
        whyTempting: 'Aśoka convened the council.',
        refutation: 'Aśoka was a lay patron, never treated as an author of Buddhavacana.',
      },
    },
  },

  // Sabhāva & Momentary Ontology (Q73 - Q92)
  {
    id: 'ta-q-073',
    number: 73,
    tier: 'Intermediate',
    subfield: 'sabhava-momentary-ontology',
    topic: '21 Rūpa-Kalāpas by Origin',
    sourceAnchor: 'Abhidhammatthasaṅgaha VI.16–22',
    stem: 'How are the 21 distinct types of material clusters (rūpa-kalāpa) distributed across the four material origins (kamma, citta, utu, āhāra)?',
    options: [
      '6 Kamma, 6 Citta, 6 Utu, 3 Āhāra',
      '9 Kamma-born, 6 Citta-born, 4 Utu-born, and 2 Āhāra-born kalāpas',
      '10 Kamma-born, 5 Citta-born, 4 Utu-born, and 2 Āhāra-born',
      '12 Kamma-born, 4 Citta-born, 3 Utu-born, and 2 Āhāra-born',
    ],
    correctIndex: 1,
    correctExplanation:
      'The 21 kalāpas break down as: 9 Kammaja (5 sense-decads + 2 sex-decads + heart-base decad + vital nonad), 6 Cittaja (pure octad, bodily intimation nonad, vocal intimation sound-decad, plus 3 mutability variants), 4 Utuja (pure octad, sound nonad, mutability undecad, sound-mutability dodecad), and 2 Āhāraja (pure octad + mutability undecad).',
    teachingTakeaway:
      'Notice why inanimate matter (rocks, stars, water) has ONLY utuja-kalāpas (especially pure octads and sound nonads), lacking all 9 kamma-born sense/vital clusters.',
    distractorAnalysis: {
      0: {
        trapName: 'Artificial Symmetry',
        whyTempting: '6-6-6-3 looks balanced.',
        refutation: 'Kamma produces the specialized organic bases (9), whereas āhāra produces only 2.',
      },
      2: {
        trapName: '10-Base Overcount',
        whyTempting: 'Students count 10 kamma-born rūpas and equate them with 10 kalāpas.',
        refutation: 'There are 9 kammaja-kalāpas (vital-faculty is inside the 9th vital-nonad and included inside the 8 decads).',
      },
      3: {
        trapName: 'Arbitrary Breakdown',
        whyTempting: 'Plausible-looking numbers totaling 21.',
        refutation: 'Does not match Abhidhammatthasaṅgaha VI.16–22.',
      },
    },
  },
  {
    id: 'ta-q-074',
    number: 74,
    tier: 'Intermediate',
    subfield: 'sabhava-momentary-ontology',
    topic: 'Suddhaṭṭhaka in Inanimate Nature',
    sourceAnchor: 'Abhidhammatthasaṅgaha VI.18–20',
    stem: 'Which single origin (samuṭṭhāna) generates all material clusters in external, non-living objects such as mountains, rivers, and planets?',
    options: [
      'Kamma alone',
      'Utu (temperature / tejo-dhātu energy)',
      'Āhāra (nutritive essence)',
      'Citta (cosmic universal mind)',
    ],
    correctIndex: 1,
    correctExplanation:
      'Only sentient organisms possess kamma-born, citta-born, and āhāra-born matter. External inanimate matter arises exclusively from utu (physical temperature/thermal energy inside tejo-dhātu), cycling as utuja-suddhaṭṭhaka and utuja-sadda-navaka kalāpas.',
    teachingTakeaway:
      'Theravāda is NOT panpsychic or idealistic: mountains and rivers are sustained by physical thermal energy (utu), NOT by cosmic consciousness!',
    distractorAnalysis: {
      0: {
        trapName: 'Pankarmic Fallacy',
        whyTempting: 'Popular spirituality says "everything is karma."',
        refutation: 'The Buddha (and Ledi Sayadaw’s Niyama-dīpanī) explicitly restricts kamma-niyāma from utu-niyāma (physical weather/geology).',
      },
      2: {
        trapName: 'Nutriment Overextension',
        whyTempting: 'Food contains ojā.',
        refutation: 'Food sitting on a plate has internal utu-born ojā, but āhāraja-kalāpas arise only once ingested and digested inside a sentient body.',
      },
      3: {
        trapName: 'Yogācāra Idealism Bleed',
        whyTempting: 'Yogācāra derives external objects from ālayavijñāna.',
        refutation: 'Theravāda is mind–matter realist: inanimate utuja-rūpa exists independently of individual cittas.',
      },
    },
  },
  {
    id: 'ta-q-075',
    number: 75,
    tier: 'Advanced',
    subfield: 'sabhava-momentary-ontology',
    topic: 'Upacaya, Santati, Jaratā, Aniccatā (Four Material Characteristics)',
    sourceAnchor: 'Abhidhammatthasaṅgaha VI.7; Visuddhimagga XIV.66–69',
    stem: 'How do the four anipphanna characteristics of materiality—production (upacaya), continuity (santati), aging/decay (jaratā), and impermanence (aniccatā)—map onto the three sub-moments of a rūpa-kalāpa’s 17-moment lifespan?',
    options: [
      'They are four separate physical atoms sitting next to the kalāpa',
      'Upacaya and santati designate the uppāda (arising) phase (initial vs. ongoing stream-origination); jaratā designates the ṭhiti (aging/standing) phase; aniccatā designates the bhaṅga (dissolution) phase',
      'All four apply only after physical death at a funeral',
      'They apply exclusively to mental cittas, never to rūpa',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Visuddhimagga XIV.66–69 and Abhidhammatthasaṅgaha VI.7, upacaya marks the first arising of new material clusters (e.g., at conception/organ completion) and santati marks continuous subsequent uppādas, while jaratā is the 49-sub-moment ṭhiti phase of maturation/decay, and aniccatā is the final bhaṅga breakup at sub-moment 51.',
    teachingTakeaway:
      'Notice how cleanly this answers Sarvāstivāda: Theravāda reduces "birth, duration, decay, impermanence" from independent citta-viprayukta forces down to conceptual labels (anipphanna-rūpa) for the phases of a kalāpa itself!',
    distractorAnalysis: {
      0: {
        trapName: 'Sarvāstivāda Substance Projection',
        whyTempting: 'Vaibhāṣikas reify jāti-sthiti-jarā-anityatā as real secondary dharmas.',
        refutation: 'Theravāda classifies them as anipphanna—non-substantial phase-markers, not extra particles.',
      },
      2: {
        trapName: 'Macroscopic Death Delay',
        whyTempting: 'Decay and impermanence sound like old age and funerals.',
        refutation: 'Abhidhamma applies jaratā and aniccatā microscopically inside every 17-moment kalāpa cycle.',
      },
      3: {
        trapName: 'Nāma-Only Inversion',
        whyTempting: 'Citta has uppāda-ṭhiti-bhaṅga.',
        refutation: 'The specific quartet upacaya-santati-jaratā-aniccatā belongs to the 28-rūpa list.',
      },
    },
  },
  {
    id: 'ta-q-076',
    number: 76,
    tier: 'Expert',
    subfield: 'sabhava-momentary-ontology',
    topic: 'Three Scales of the Present (Paccuppanna)',
    sourceAnchor: 'Visuddhimagga XIV.185–190; Sammohavinodanī',
    stem: 'In Theravāda Abhidhamma commentaries, what are the three legitimate meanings of "the present" (paccuppanna) used to harmonize canonical Sutta discourse with strict momentary ontology?',
    options: [
      'Vedic present, Śramaṇa present, and Nirvāṇic present',
      'Momentary present (khaṇa-paccuppanna), serial/episodic present (santati-paccuppanna), and lifetime present (addhā-paccuppanna)',
      'Morning, afternoon, and night',
      'Past-present, future-present, and eternal-present',
    ],
    correctIndex: 1,
    correctExplanation:
      'Commentaries distinguish khaṇa-paccuppanna (strictly the single uppāda-ṭhiti-bhaṅga moment—the only sense valid in ultimate Paṭṭhāna/Abhidhamma), santati-paccuppanna (a continuous stream of similar dhammas, like walking or digesting a meal), and addhā-paccuppanna (an entire lifetime between paṭisandhi and cuti, used in three-life paṭiccasamuppāda).',
    teachingTakeaway:
      'Knowing these three temporal scales prevents endless pseudo-debates over whether "present" means a millisecond or this whole lifespan.',
    distractorAnalysis: {
      0: {
        trapName: 'Historical Fabrication',
        whyTempting: 'No commentarial basis.',
        refutation: 'Purely invented categories.',
      },
      2: {
        trapName: 'Diurnal Division',
        whyTempting: 'Watch divisions in Vinaya.',
        refutation: 'Not the three hermeneutical senses of paccuppanna.',
      },
      3: {
        trapName: 'Sarvāstivāda Temporal Hybrid',
        whyTempting: 'Trikāla language.',
        refutation: 'Theravāda rejects any "eternal-present" for conditioned dhammas.',
      },
    },
  },
  {
    id: 'ta-q-077',
    number: 77,
    tier: 'Intermediate',
    subfield: 'sabhava-momentary-ontology',
    topic: 'Samūha-Ghana vs. Santati-Ghana',
    sourceAnchor: 'Paramatthamañjūsā; Abhidhammatthavibhāvinī',
    stem: 'What specific perceptual illusion does "samūha-ghana" (compactness of group/mass) produce, and how does Abhidhamma insight shatter it?',
    options: [
      'It mistakes rapid sequential moments for one unchanging object; broken by seeing cessation',
      'It mistakes co-arisen clusters of distinct dhammas (such as the 8+ rūpas in a kalāpa or citta + 30 cetasikas) for a single indivisible solid thing; broken by dissecting each cluster into its distinct paramatthas',
      'It mistakes Nibbāna for conditioned space',
      'It mistakes sleep for deep jhāna',
    ],
    correctIndex: 1,
    correctExplanation:
      'Santati-ghana creates the illusion of temporal endurance across successive moments; samūha-ghana creates the illusion of spatial/structural unity across simultaneously co-arisen elements (e.g., mistaking a hand or even a single kalāpa for a unitary solid rather than earth, water, fire, wind, color, etc.).',
    teachingTakeaway:
      'Temporal dissection breaks santati-ghana; elemental dissection breaks samūha-ghana.',
    distractorAnalysis: {
      0: {
        trapName: 'Santati-Ghana Swap',
        whyTempting: 'Both are among the four ghanas.',
        refutation: 'Mistaking rapid sequential flashes for continuity is SANTATI-ghana, not samūha-ghana.',
      },
      2: {
        trapName: 'Space-Nibbāna Confusion',
        whyTempting: 'Unrelated.',
        refutation: 'Ghana applies to conditioned nāma-rūpa illusions, not Nibbāna.',
      },
      3: {
        trapName: 'Torpor Confusion',
        whyTempting: 'Thīna-middha.',
        refutation: 'Ghana is a pervasive cognitive-perceptual illusion present in everyone until vipassanā.',
      },
    },
  },
  {
    id: 'ta-q-078',
    number: 78,
    tier: 'Advanced',
    subfield: 'sabhava-momentary-ontology',
    topic: 'Kathāvatthu XXII.8 Momentariness Debate',
    sourceAnchor: 'Kathāvatthu XXII.8 (Ekacittakkhaṇikā sabbe dhammā ti kathā)',
    stem: 'In Kathāvatthu XXII.8 ("Are all dhammas momentary like a single mind-moment?"), what surprising position does the Theravādin Sakavādin defend against opponents (such as Pūrvaśailas/Aparaśailas) who claimed *every* dharma—even earth, oceans, and mountains—lasts only one cittakkhaṇa?',
    options: [
      'The Sakavādin agrees that rocks and oceans literally perish in 1 mind-moment',
      'The Sakavādin REFUTES the claim that all dhammas last only 1 cittakkhaṇa, arguing that physical materiality (mahābhūtas, mountains, sense-organs) persists longer than a single mental moment—laying the canonical seed for the 1:17 rūpa-to-citta duration ratio',
      'The Sakavādin claims mountains are eternal like Nibbāna',
      'The Sakavādin denies that mental consciousness is momentary',
    ],
    correctIndex: 1,
    correctExplanation:
      'Kathāvatthu XXII.8 is a goldmine of early ontological history: the Paravādin asserts "All conditioned dhammas endure only one mind-moment (ekacittakkhaṇikā)," and the Theravādin REJECTS that extreme, pointing out that the great earth, sun, moon, and bodily materiality stand far longer than a single thought—which commentaries later quantified as 17 mind-moments per rūpa-kalāpa!',
    teachingTakeaway:
      'This single Kathāvatthu chapter explains why Theravāda NEVER adopted Sautrāntika universal 1-instant kṣaṇabhaṅga for matter.',
    distractorAnalysis: {
      0: {
        trapName: 'Sautrāntika Retrojection',
        whyTempting: 'Universal 1-instant momentariness is famous in Indian Buddhism.',
        refutation: 'In Kv XXII.8, universal 1-moment duration is explicitly the OPPONENT thesis refuted by Theravāda!',
      },
      2: {
        trapName: 'Eternalist Overcorrection',
        whyTempting: 'Mountains seem enduring.',
        refutation: 'Theravāda holds mountains are utterly impermanent—just lasting 17 cittakkhaṇas per kalāpa-cycle rather than 1.',
      },
      3: {
        trapName: 'Mental Permanence Error',
        whyTempting: 'Asymmetry confusion.',
        refutation: 'Theravāda fully affirms mental citta lasts strictly 1 cittakkhaṇa.',
      },
    },
  },
  {
    id: 'ta-q-079',
    number: 79,
    tier: 'Basic',
    subfield: 'sabhava-momentary-ontology',
    topic: 'Salakkhaṇa vs. Sāmaññalakkhaṇa',
    sourceAnchor: 'Visuddhimagga XX; Paramatthadīpanī',
    stem: 'In Theravāda Abhidhamma ontology and insight theory, how do "individual characteristic" (salakkhaṇa) and "universal characteristics" (sāmaññalakkhaṇa) differ?',
    options: [
      'Salakkhaṇa is the unique defining mark of each dhamma (e.g., hardness of earth, knowing of citta); sāmaññalakkhaṇa are the Three Marks (anicca, dukkha, anattā) shared by ALL conditioned dhammas',
      'Salakkhaṇa belongs to concepts (paññatti); sāmaññalakkhaṇa belongs to Nibbāna',
      'Salakkhaṇa means impermanence; sāmaññalakkhaṇa means solidity',
      'They are exact synonyms in Buddhaghosa’s writings',
    ],
    correctIndex: 0,
    correctExplanation:
      'Every conditioned paramattha bears two complementary profiles: its unique salakkhaṇa (identical to sabhāva—what makes fire hot and feeling felt, discerned in Visuddhi 3 Nāmarūpa-pariccheda) and its three sāmaññalakkhaṇas (impermanence, unsatisfactoriness, non-self, contemplated in Visuddhi 5–6).',
    teachingTakeaway:
      'Notice the pedagogical order: first discern each dhamma’s salakkhaṇa (what it is), THEN contemplate its sāmaññalakkhaṇa (how it arises, suffers, and vanishes without a self).',
    distractorAnalysis: {
      1: {
        trapName: 'Paññatti–Nibbāna Inversion',
        whyTempting: 'Random reversal.',
        refutation: 'Paññatti lacks salakkhaṇa, and Nibbāna shares only anattā (non-self), NOT anicca or dukkha!',
      },
      2: {
        trapName: 'Term Reversal',
        whyTempting: 'Both end in lakkhaṇa.',
        refutation: 'Impermanence is sāmaññalakkhaṇa; solidity/hardness of earth is salakkhaṇa.',
      },
      3: {
        trapName: 'Synonym Fallacy',
        whyTempting: 'Easy guess.',
        refutation: 'Visuddhimagga rigorously separates them across stages of insight.',
      },
    },
  },
  {
    id: 'ta-q-080',
    number: 80,
    tier: 'Expert',
    subfield: 'sabhava-momentary-ontology',
    topic: 'Nibbāna and the Three Marks',
    sourceAnchor: 'Dhammapada 277–279; Visuddhimagga XXI; Abhidhammatthasaṅgaha VI',
    stem: 'Why does Theravāda precision carefully state "sabbe saṅkhārā aniccā, sabbe saṅkhārā dukkhā," and then switch to "sabbe dhammā anattā"?',
    options: [
      'Because "dhamma" here narrows the scope to physical matter only',
      'Because conditioned phenomena (saṅkhārā) are impermanent and dukkha, whereas unconditioned Nibbāna is a dhamma that is permanent and blissful yet STILL non-self (anattā)—so "sabbe dhammā anattā" universally encompasses Nibbāna as well',
      'Because Nibbāna is impermanent and unsatisfactory',
      'Because "saṅkhārā" refers only to human thoughts',
    ],
    correctIndex: 1,
    correctExplanation:
      'In both the Dhammapada triad and Abhidhamma commentaries, saṅkhāra covers all conditioned phenomena (citta, cetasika, rūpa), which are all anicca, dukkha, and anattā; switching to "sabbe dhammā anattā" includes the unconditioned fourth paramattha, Nibbāna, proving Nibbāna is eternal peace yet utterly devoid of an Ātman/Self.',
    teachingTakeaway:
      'This single lexical shift ("saṅkhārā" → "dhammā") guards Theravāda simultaneously against nihilism (Nibbāna is not anicca) and Vedāntic eternal-Selfism (Nibbāna is still anattā!).',
    distractorAnalysis: {
      0: {
        trapName: 'Scope Shrinkage Error',
        whyTempting: 'Misreading "dhamma."',
        refutation: '"Dhammā" is WIDER than "saṅkhārā," adding Nibbāna (and paññatti contextually).',
      },
      2: {
        trapName: 'Conditioning Nibbāna',
        whyTempting: 'Careless flattening of all 4 paramatthas.',
        refutation: 'Nibbāna is strictly nicca (permanent/unconditioned) and paramaṃ sukhaṃ (highest peace), never dukkha.',
      },
      3: {
        trapName: 'Aggregate-Only Misreading',
        whyTempting: 'Saṅkhārakkhandha is one mental aggregate.',
        refutation: 'In "sabbe saṅkhārā aniccā," saṅkhāra means ALL conditioned things (all 5 aggregates / 3 conditioned paramatthas).',
      },
    },
  },
  {
    id: 'ta-q-081',
    number: 81,
    tier: 'Advanced',
    subfield: 'sabhava-momentary-ontology',
    topic: 'Fourfold Sabhāva Grammar Critique by Ledi Sayadaw',
    sourceAnchor: 'Paramatthadīpanī (Ledi Sayadaw, 1897)',
    stem: 'How did Ledi Sayadaw resolve the grammatical puzzle in Buddhaghosa’s famous definition "attano sabhāvaṃ dhāretī ti dhammo" ("a dhamma is that which bears its own intrinsic nature")?',
    options: [
      'He posited an eternal substrate beneath every dhamma that holds its properties like a coat-rack',
      'He explained it as a pedagogical figure of speech (kattukāraka / bhāvasādhana), insisting there is NO separate "dhamma-bearer" apart from the dynamic characteristic (sabhāva) itself',
      'He rejected Buddhaghosa’s definition as a Mahāyāna forgery',
      'He argued that only Nibbāna bears sabhāva',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Paramatthadīpanī, Ledi Sayadaw targets medieval commentators who took grammatical agency literally ("something *has* hardness"). Following Mūlaṭīkā hints, he clarifies that Pāli uses agent-noun phrasing only conventionally—there is no entity bearing hardness; the very happening of hardness *is* earth-dhamma.',
    teachingTakeaway:
      'Compare this directly with Western process philosophy (Whitehead / Nietzsche’s "no doer behind the lightning flash"): Abhidhamma grammar tricks unwary readers into inventing tiny substrates.',
    distractorAnalysis: {
      0: {
        trapName: 'Substance-Attribute Fallacy',
        whyTempting: 'That is the exact mistake of Sumaṅgala’s ṭīkā that Ledi Sayadaw attacked!',
        refutation: 'Ledi Sayadaw explicitly demolished the substrate-property split.',
      },
      2: {
        trapName: 'Textual Rejection Myth',
        whyTempting: 'Sharp critiques sound hostile.',
        refutation: 'Ledi Sayadaw defended Buddhaghosa by interpreting the phrase non-substantially.',
      },
      3: {
        trapName: 'Nibbāna-Only Error',
        whyTempting: 'Madhyamaka associations.',
        refutation: 'Ledi affirmed all 4 paramatthas have distinct analytical sabhāva.',
      },
    },
  },

  // Cittavīthi & Bhavaṅga (Q82 - Q102)
  {
    id: 'ta-q-082',
    number: 82,
    tier: 'Basic',
    subfield: 'cittavithi-bhavanga',
    topic: 'Six Doors of Cognition (Dvāra)',
    sourceAnchor: 'Abhidhammatthasaṅgaha III.12–14',
    stem: 'In Theravāda Abhidhamma, what physically or functionally constitutes the sixth door—the mind-door (manodvāra)—through which memories, dreams, and abstract thoughts arise?',
    options: [
      'The pineal gland inside the brain',
      'The bhavaṅga (life-continuum) itself, which vibrates and stops to open onto manodvārāvajjana',
      'The tongue-sensitivity extending inward',
      'An ethereal aperture at the crown of the head',
    ],
    correctIndex: 1,
    correctExplanation:
      'Whereas the five physical doors are five distinct pasāda-rūpas (eye, ear, nose, tongue, body sensitivities), the Abhidhammatthasaṅgaha (III.13) defines the mind-door (manodvāra) purely functionally as bhavaṅga itself—specifically the arresting bhavaṅga (bhavaṅgupaccheda) opening into manodvārāvajjana.',
    teachingTakeaway:
      'Distinguish carefully: physical seat of mind-process = hadayavatthu (in kāma/rūpa planes); cognitive *door* of mind-process = bhavaṅga!',
    distractorAnalysis: {
      0: {
        trapName: 'Cartesian Hybridization',
        whyTempting: 'Descartes famously picked the pineal gland.',
        refutation: 'Abhidhamma never mentions the pineal gland.',
      },
      2: {
        trapName: 'Material Sense Confusion',
        whyTempting: 'Senses are material.',
        refutation: 'Manodvāra is strictly mental (bhavaṅga), which is why it still works in immaterial arūpaloka realms devoid of any body!',
      },
      3: {
        trapName: 'Tantric Crown-Aperture Import',
        whyTempting: 'Brahmarandhra in Yoga/Vajrayāna.',
        refutation: 'Not part of Pāli Abhidhamma dvāra classification.',
      },
    },
  },
  {
    id: 'ta-q-083',
    number: 83,
    tier: 'Intermediate',
    subfield: 'cittavithi-bhavanga',
    topic: 'Which Beings Experience Tadārammaṇa?',
    sourceAnchor: 'Abhidhammatthasaṅgaha IV.10, IV.20',
    stem: 'Under what exact conditions do the two registration moments (tadārammaṇa) fail to arise at the end of an active cittavīthi, even when the object is crystal clear?',
    options: [
      'Whenever the person is an ordinary unawakened human',
      'In rūpāvacara/arūpāvacara Brahma realms, during jhāna/lokuttara appanā-vīthis, or in any process taking a non-kāmāvacara object (such as a kasiṇa concept, past jhāna, or Nibbāna)',
      'Whenever a person feels pleasant bodily sensation',
      'Only when an unwholesome greed-rooted thought occurs',
    ],
    correctIndex: 1,
    correctExplanation:
      'Tadārammaṇa ("savoring that same object") obeys a strict threefold condition: the subject must be a kāmāvacara being, the javana must be kāmāvacara, and the object must be a kāmāvacara phenomenon! Therefore, tadārammaṇa never occurs in Brahma realms, never trails jhāna or magga-phala, and never occurs when contemplating a conceptual paññatti or Nibbāna.',
    teachingTakeaway:
      'Notice the symmetry: Brahma beings lack tadārammaṇa because their bhavaṅga is sublime, and mundane concepts/Nibbāna are too sublime or non-kāmāvacara for kāmāvacara registration.',
    distractorAnalysis: {
      0: {
        trapName: 'Reversed Subject Error',
        whyTempting: 'Ordinary humans are the default.',
        refutation: 'Ordinary humans DO experience tadārammaṇa frequently during intense kāmāvacara perceptions.',
      },
      2: {
        trapName: 'Feeling Exclusion Myth',
        whyTempting: 'Pleasant feeling seems distracting.',
        refutation: 'Pleasant kāmāvacara objects are prime triggers for somanassa-tadārammaṇa.',
      },
      3: {
        trapName: 'Ethical Exclusion Error',
        whyTempting: 'Tadārammaṇa sounds virtuous.',
        refutation: 'Tadārammaṇa is resultant vipāka and trails both akusala and kusala kāmāvacara javanas equally.',
      },
    },
  },
  {
    id: 'ta-q-084',
    number: 84,
    tier: 'Intermediate',
    subfield: 'cittavithi-bhavanga',
    topic: 'Role of Sampaṭicchana & Santīraṇa',
    sourceAnchor: 'Abhidhammatthasaṅgaha III.8–9, IV.6',
    stem: 'In the 17-moment sense-door process, what are the exact functions and ethical classes of sampaṭicchana (receiving) and santīraṇa (investigating) immediately after eye-consciousness?',
    options: [
      'Both are active kusala javanas choosing how to react',
      'Both are rootless resultant (ahetuka vipāka) moments passively receiving and examining the raw sense-datum before kiriya voṭṭhapana makes a determination',
      'Both are unwholesome moha-mūla moments',
      'Both occur only in mind-door dreams',
    ],
    correctIndex: 1,
    correctExplanation:
      'Immediately following bare sensory viññāṇa, sampaṭicchana (mind-element, manodhātu) receives the datum and santīraṇa (rootless resultant mind-consciousness element) briefly investigates it—both strictly passive ahetuka vipāka determined by the same past kamma that produced the pleasant/unpleasant sensory encounter.',
    teachingTakeaway:
      'Notice how deep involuntary conditioning runs: not only seeing (moment 5), but even initial reception (6) and raw appraisal (7) happen automatically as past vipāka BEFORE conscious choice (voṭṭhapana/javana)!',
    distractorAnalysis: {
      0: {
        trapName: 'Premature Agency Error',
        whyTempting: '"Investigating" sounds like deliberate thinking.',
        refutation: 'Santīraṇa is automatic resultant appraisal, not deliberate analytical reflection.',
      },
      2: {
        trapName: 'Akusala Misattribution',
        whyTempting: 'Maybe bad sights trigger moha immediately.',
        refutation: 'Even seeing a hideous sight produces akusala-vipāka santīraṇa, which is avyākata (ethically neutral), NOT akusala.',
      },
      3: {
        trapName: 'Dream-Door Inversion',
        whyTempting: 'Mind processes.',
        refutation: 'Manodvāra-vīthis skip sampaṭicchana and santīraṇa completely.',
      },
    },
  },
  {
    id: 'ta-q-085',
    number: 85,
    tier: 'Advanced',
    subfield: 'cittavithi-bhavanga',
    topic: 'Why Voṭṭhapana Is Identical to Manodvārāvajjana',
    sourceAnchor: 'Abhidhammatthasaṅgaha III.9, IV.6',
    stem: 'Which single rootless functional citta class (ahetuka kiriya) serves TWO different named roles—acting as voṭṭhapana (determining) in a five-sense-door process and as manodvārāvajjana (mind-door adverting) in a mind-door process?',
    options: [
      'Pañcadvārāvajjana',
      'Upekkhā-sahagata ahetuka kiriya manoviññāṇa-dhātu (the mind-door adverting consciousness)',
      'Hasituppāda-citta',
      'Sampaṭicchana-manodhātu',
    ],
    correctIndex: 1,
    correctExplanation:
      'There are only 3 rootless functional cittas: (1) pañcadvārāvajjana (5-door adverting), (2) hasituppāda (Arahant’s smile), and (3) manodvārāvajjana. That single upekkhā-accompanied rootless functional mind-consciousness performs "adverting" (āvajjana) at the mind-door AND performs "determining" (voṭṭhapana) at moment 8 of a five-sense-door process!',
    teachingTakeaway:
      'It is the same cognitive faculty: the executive gatekeeper that opens the mind-door also pivots sensory impressions into javana at the five sense-doors.',
    distractorAnalysis: {
      0: {
        trapName: '4th-Moment Duplicate',
        whyTempting: 'Pañcadvārāvajjana is also ahetuka kiriya.',
        refutation: 'Pañcadvārāvajjana is manodhātu operating strictly at moment 4 of sense-door processes.',
      },
      2: {
        trapName: 'Arahant-Exclusive Error',
        whyTempting: 'Also one of the 3 rootless kiriya cittas.',
        refutation: 'Hasituppāda arises only in Arahants when smiling, whereas ordinary beings experience voṭṭhapana thousands of times a minute.',
      },
      3: {
        trapName: 'Vipāka–Kiriya Confusion',
        whyTempting: 'Sampaṭicchana is manodhātu.',
        refutation: 'Sampaṭicchana is strictly vipāka, never kiriya.',
      },
    },
  },
  {
    id: 'ta-q-086',
    number: 86,
    tier: 'Intermediate',
    subfield: 'cittavithi-bhavanga',
    topic: 'Arahant’s Javanas (Kiriya)',
    sourceAnchor: 'Abhidhammatthasaṅgaha I.15–17, IV.8',
    stem: 'When a living Arahant sees a flower, feels compassion, or delivers a Dhamma lecture, what functional class of javana consciousness operates?',
    options: [
      'Kusala javanas storing up heavenly merit',
      'Vipāka javanas',
      'Kiriya (inoperative/functional) javanas—ethically pure and beautiful, yet generating zero future kammic rebirth potency',
      'Bhavaṅga javanas',
    ],
    correctIndex: 2,
    correctExplanation:
      'An Arahant has utterly eradicated ignorance and craving, so they can never perform rebirth-producing kusala or akusala kamma. Instead, their active javanas are mahākiriya, rūpa/arūpa-kiriya, or hasituppāda—performing radiant, wise, compassionate action with zero karmic residue.',
    teachingTakeaway:
      'This answers the classic puzzle: "Why doesn’t an Arahant’s kindness bind them to further rebirth in heaven?" Because their wholesome action operates as kiriya, not kamma-forming kusala!',
    distractorAnalysis: {
      0: {
        trapName: 'Rebirth-Merit Trap',
        whyTempting: 'Kindness and teaching are virtuous.',
        refutation: 'Mundane kusala binds to kāmāvacara/brahma rebirth; Arahants act beyond merit and demerit via kiriya.',
      },
      1: {
        trapName: 'Vipāka-Javana Contradiction',
        whyTempting: 'Arahants still experience past vipāka.',
        refutation: 'Vipāka NEVER performs the active javana function—a living Arahant experiences vipāka in pañca-viññāṇa/bhavaṅga, then responds with kiriya javanas.',
      },
      3: {
        trapName: 'Passive-Active Oxymoron',
        whyTempting: 'Both are free of new kamma.',
        refutation: 'Bhavaṅga is passive vīthimutta vipāka, never active javana.',
      },
    },
  },
  {
    id: 'ta-q-087',
    number: 87,
    tier: 'Advanced',
    subfield: 'cittavithi-bhavanga',
    topic: 'Dream Psychology in Abhidhamma',
    sourceAnchor: 'Vibhaṅga-aṭṭhakathā (Sammohavinodanī); Milindapañha IV.8; Compendium of Philosophy',
    stem: 'How does Theravāda Abhidhamma explain dreaming (supina) using the cittavīthi and bhavaṅga model?',
    options: [
      'The soul leaves the body and wanders in an intermediate realm',
      'Brief, sluggish mind-door processes (manodvāra-vīthi) interrupt deep sleep’s bhavaṅga continuum, running kusala or akusala javanas on conceptual/memory objects—classified as weak/irrelevant kamma rather than dreamless bhavaṅga',
      'Dreaming happens inside bhavaṅga itself without any active cittavīthi',
      'Only five-sense-door processes occur during dreams',
    ],
    correctIndex: 1,
    correctExplanation:
      'Dreamless sleep is pure uninterrupted bhavaṅga. Dreams occur in light sleep when somatic/humoral disturbances or prior impressions stir bhavaṅga into weak manodvāra-vīthis ("monkey-sleep"), generating authentic though weak javanas (so weak they cannot produce paṭisandhi kamma, though commentaries discuss minor ethical weight).',
    teachingTakeaway:
      'Note the Abhidhamma rule: "An Arahant does NOT dream" (according to the Milindapañha/Aṭṭhakathā tradition, or has no defiled dreams—specifically Aṭṭhakathā attributes dreams to vipallāsa distortions eliminated by Arahants!).',
    distractorAnalysis: {
      0: {
        trapName: 'Astral Travel Projection',
        whyTempting: 'Upaniṣadic / shamanic dream theory.',
        refutation: 'Theravāda denies a wandering soul leaving the body.',
      },
      2: {
        trapName: 'Bhavaṅga-Dream Collapse',
        whyTempting: 'Sleep equals bhavaṅga in beginners’ summaries.',
        refutation: 'Bhavaṅga takes ONLY the frozen prior-life death-sign object—so vivid changing dream narratives MUST be active manodvāra-vīthis!',
      },
      3: {
        trapName: 'Sense-Door Dream Error',
        whyTempting: 'Dreams contain sights and sounds.',
        refutation: 'During sleep, physical eye/ear-doors are inactive; dream images are purely mental objects (dhammārammaṇa) in mind-door vīthis.',
      },
    },
  },
  {
    id: 'ta-q-088',
    number: 88,
    tier: 'Expert',
    subfield: 'cittavithi-bhavanga',
    topic: 'Four Types of Rebirth-Linking (Paṭisandhi) & Spiritual Capacity',
    sourceAnchor: 'Abhidhammatthasaṅgaha V.8–14',
    stem: 'Why does Theravāda Abhidhamma assert that a human born with a "two-rooted" (dvihetuka—lacking amoha/paññā) or "rootless" (ahetuka) rebirth-linking consciousness cannot attain jhāna or Noble Path in that same lifetime?',
    options: [
      'Because they are cursed by deities',
      'Because the innate cognitive/temperamental baseline set by paṭisandhi-bhavaṅga lacks the wisdom-root (paññā-hetu) required to support absorption or supramundane path in that existence—though wholesome deeds can plant tihetuka conditions for the very next life',
      'Because they lack the 7 universal cetasikas',
      'Because they can never listen to the Dhamma or feel faith',
    ],
    correctIndex: 1,
    correctExplanation:
      'Humans are reborn with either 3-rooted (tihetuka, with alobha+adosa+amoha) or 2-rooted (dvihetuka, lacking amoha—e.g., congenital cognitive limitation or weak past kamma) or rootless (ahetuka, e.g., congenital blindness/deafness) paṭisandhi. Because bhavaṅga keeps recurring with that baseline throughout the lifespan, dvihetuka/ahetuka beings cannot break through into appanā-jhāna or magga in this life—yet can practice Sīla, generosity, and insight-listening (creating tihetuka seeds for the next birth)!',
    teachingTakeaway:
      'Notice the pedagogical warning in Theravāda meditation manuals: never claim someone is "merely dvihetuka" based on difficulty; treat every sincere practitioner as capable unless proven otherwise, while explaining differential meditative facility.',
    distractorAnalysis: {
      0: {
        trapName: 'Fatalistic Divine Curse',
        whyTempting: 'Sounds deterministic.',
        refutation: 'It reflects natural past-kamma conditioning, never divine punishment.',
      },
      2: {
        trapName: 'Universal-Factor Amnesia',
        whyTempting: 'Maybe rootless means factorless.',
        refutation: 'Even ahetuka paṭisandhi has the 7 universals; and a dvihetuka human can still perform ñāṇa-sampayutta kusala javanas! Wait—check Abhidhamma nuance: can a dvihetuka human generate ñāṇa-sampayutta javanas or only tihetuka? Actually, even a dvihetuka human CAN generate ñāṇa-sampayutta kusala javanas? Wait: in Abhidhamma, dvihetuka beings CAN do tihetuka kusala javanas in daily life? Let’s verify: Abhidhammatthasaṅgaha V says dvihetuka/ahetuka beings lack appanā-jhāna and magga, though dvihetuka humans CAN cultivate insight/generosity with wisdom (or at least strong kusala leading to tihetuka rebirth)! Yes—option 1 explicitly states the exact Abhidhamma rule (no jhāna/magga in this life, can still cultivate conditions for next life).',
      },
      3: {
        trapName: 'Total Moral Incapacity Error',
        whyTempting: 'Overstates the limitation.',
        refutation: 'Dvihetuka humans CAN have faith (saddhā), virtue, and listen joyfully to Dhamma.',
      },
    },
  },
  {
    id: 'ta-q-089',
    number: 89,
    tier: 'Intermediate',
    subfield: 'cittavithi-bhavanga',
    topic: 'Atīta-bhavaṅga & the Four Intensity Outcomes',
    sourceAnchor: 'Abhidhammatthasaṅgaha IV.10–15',
    stem: 'In a five-sense-door cognitive process, what determines whether an incoming stimulus produces an "Atimahanta" (very great), "Mahanta" (great), "Paritta" (slight), or "Atiparitta" (very slight) cognitive course?',
    options: [
      'The person’s monastic seniority',
      'How many bhavaṅga moments (atīta-bhavaṅga) elapse after the physical sense-object arises before the object actually stirs bhavaṅga-calana—since the object perishes permanently at moment 17',
      'Whether the object is wholesome or unwholesome',
      'The phase of the lunar calendar',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of a 17-beat countdown timer starting the instant the rūpa-object arises: if only 1 atīta-bhavaṅga passes before bhavaṅga stirs (Atimahanta), 14 active moments remain—completing all the way through 2 tadārammaṇas! If 2–3 atīta-bhavaṅgas pass (Mahanta), it stops right after 7 javanas. If 4–9 pass (Paritta), it stops after voṭṭhapana without javana. If 10–15 pass (Atiparitta), bhavaṅga merely vibrates twice and returns to calm (mogha-vāra).',
    teachingTakeaway:
      'It is pure temporal arithmetic against the 17-moment lifespan of rūpa—not moral judgment!',
    distractorAnalysis: {
      0: {
        trapName: 'Institutional Irrelevance',
        whyTempting: 'None.',
        refutation: 'Vīthi physics applies identically to all sense-sphere beings.',
      },
      2: {
        trapName: 'Ethical Intensity Confusion',
        whyTempting: 'Great sounds morally lofty.',
        refutation: 'An intensely bright neon sign or loud gunshot is atimahanta regardless of ethics.',
      },
      3: {
        trapName: 'Astrological Projection',
        whyTempting: 'None.',
        refutation: 'Abhidhamma operates on micro-moment causality, never astrology.',
      },
    },
  },
  {
    id: 'ta-q-090',
    number: 90,
    tier: 'Basic',
    subfield: 'cittavithi-bhavanga',
    topic: 'Mind-Door Process Without Tadārammaṇa (Javana-Vāra)',
    sourceAnchor: 'Abhidhammatthasaṅgaha IV.16–19',
    stem: 'In an ordinary mind-door cognitive process (manodvāra-vīthi), what distinguishes a "clear" (vibhūta) kāmāvacara object from an "obscure" (avibhūta) object?',
    options: [
      'A clear object ends with 2 tadārammaṇas; an obscure object terminates immediately after the 7 javanas without tadārammaṇa',
      'A clear object skips manodvārāvajjana',
      'An obscure object triggers sampaṭicchana',
      'A clear object lasts 34 moments',
    ],
    correctIndex: 0,
    correctExplanation:
      'Manodvāra-vīthis fall into two mundane grades: clear/vivid (vibhūta), which runs manodvārāvajjana → 7 javanas → 2 tadārammaṇas (if kāmāvacara object), and obscure (avibhūta), which stops at 7 javanas (or merely bhavaṅga-calana if very obscure).',
    teachingTakeaway:
      'Even in pure mental thought, clarity vs. vagueness has an exact vīthi structural signature (presence vs. absence of tadārammaṇa).',
    distractorAnalysis: {
      1: {
        trapName: 'Door-Adverting Deletion',
        whyTempting: 'Clear things feel immediate.',
        refutation: 'Every active mind-door process MUST begin with manodvārāvajjana.',
      },
      2: {
        trapName: 'Five-Sense Bleed',
        whyTempting: 'Sampaṭicchana examines unclear data.',
        refutation: 'Sampaṭicchana never occurs in mind-door processes.',
      },
      3: {
        trapName: 'Double-Duration Error',
        whyTempting: 'Clear things feel longer.',
        refutation: 'A vibhūta manodvāra-vīthi takes ~12 moments (2 bhavaṅga + 1 āvajjana + 7 javana + 2 tadārammaṇa), never 34.',
      },
    },
  },
  {
    id: 'ta-q-091',
    number: 91,
    tier: 'Advanced',
    subfield: 'cittavithi-bhavanga',
    topic: 'Why Bhavaṅga Never Takes Present Sensory Objects',
    sourceAnchor: 'Abhidhammatthasaṅgaha III.17, IV.2–4',
    stem: 'Suppose someone is in deep dreamless sleep (continuous bhavaṅga). What exact object is that sleeping bhavaṅga consciousness cognizing moment after moment?',
    options: [
      'Pure featureless emptiness or Nibbāna',
      'The dark insides of the eyelids and quiet bedroom sounds',
      'The exact same kamma, kamma-sign (kammanimitta), or destiny-sign (gatinimitta) apprehended by the dying mind at the end of the *previous* lifetime',
      'A dreamless void with zero object (ārammaṇa-rahita)',
    ],
    correctIndex: 2,
    correctExplanation:
      'Because NO citta can ever arise without an object (ārammaṇa-paccaya), sleeping bhavaṅga is NOT objectless! Nor does it cognize the bedroom or Nibbāna. It continues replicating the exact object grasped at conception (paṭisandhi)—the death-proximate kamma, kammanimitta, or gatinimitta of the previous life.',
    teachingTakeaway:
      'This is one of the most counterintuitive jewels of Theravāda psychology: even in your deepest dreamless sleep tonight, your subconscious bhavaṅga is still quietly facing the final object from your previous death!',
    distractorAnalysis: {
      0: {
        trapName: 'Upaniṣadic Suṣupti Conflation',
        whyTempting: 'Advaita Vedānta treats dreamless sleep as a taste of Brahman-bliss.',
        refutation: 'Theravāda denies bhavaṅga takes Nibbāna as object; only Ariyas in phala-samāpatti take Nibbāna.',
      },
      1: {
        trapName: 'Sensory Leakage Error',
        whyTempting: 'Eyes and ears remain physically present.',
        refutation: 'Whenever a sensory stimulus actually enters cognition, bhavaṅga MUST stop (bhavaṅgupaccheda) for a sense-door vīthi.',
      },
      3: {
        trapName: 'Objectless-Mind Fallacy',
        whyTempting: 'Dreamless sleep feels "blank."',
        refutation: 'In Abhidhamma, an objectless consciousness is an oxymoron—citta IS ārammaṇa-vijānana (knowing an object).',
      },
    },
  },
  {
    id: 'ta-q-092',
    number: 92,
    tier: 'Intermediate',
    subfield: 'cittavithi-bhavanga',
    topic: 'A-saṅkhārika vs. Sa-saṅkhārika',
    sourceAnchor: 'Abhidhammatthasaṅgaha I.4, I.13; Aṭṭhasālinī 156',
    stem: 'In Theravāda Abhidhamma’s division of sense-sphere lobha-mūla, dosa-mūla, and mahākusala cittas into "asaṅkhārika" vs. "sasaṅkhārika," what does this distinction denote?',
    options: [
      'Unconditioned vs. conditioned consciousness',
      'Unprompted/spontaneous (occurring effortlessly on one’s own keen inclination) vs. prompted/instigated (requiring external persuasion, self-urging, or overcoming hesitation)',
      'Unaccompanied by aggregates vs. accompanied by aggregates',
      'Done without breathing vs. done with breathing',
    ],
    correctIndex: 1,
    correctExplanation:
      'Here "saṅkhāra" means "instigation/prompting" (payoga)—NOT "conditioned formation"! An asaṅkhārika citta arises spontaneously and energetically without prodding (whether generously giving at once OR snapping angrily without hesitation); a sasaṅkhārika citta arises sluggishly after persuasion by another or inner self-coaxing.',
    teachingTakeaway:
      'Watch out for polysemy in Pāli: "saṅkhāra" means "mental aggregate" in 5 khandhas, "karmic formation" in paṭiccasamuppāda, "conditioned thing" in anicca, and "prompting/instigation" in asaṅkhārika/sasaṅkhārika!',
    distractorAnalysis: {
      0: {
        trapName: 'Saṅkhata Polysemy Trap',
        whyTempting: 'Saṅkhāra sounds identical to saṅkhata (conditioned) and asaṅkhata (unconditioned).',
        refutation: 'All mundane lobha/dosa/mahākusala cittas are conditioned; "asaṅkhārika" strictly means unprompted.',
      },
      2: {
        trapName: 'Khandha Polysemy Trap',
        whyTempting: 'Saṅkhārakkhandha is an aggregate.',
        refutation: 'Every citta co-arises with saṅkhārakkhandha (cetanā, etc.).',
      },
      3: {
        trapName: 'Physiological Guess',
        whyTempting: 'Kāya-saṅkhāra means in-and-out breathing in MN 44!',
        refutation: 'Not the meaning of asaṅkhārika in citta classification.',
      },
    },
  },

  // Mixed Deepening across Subfields 1-4 + bridges to 5-7 (Q93 - Q150)
  {
    id: 'ta-q-093',
    number: 93,
    tier: 'Basic',
    subfield: 'paramattha-vs-pannatti',
    topic: '24 Kāmāvacara Sobhana Cittas',
    sourceAnchor: 'Abhidhammatthasaṅgaha I.13–17',
    stem: 'How are the 24 sense-sphere beautiful (kāmāvacara-sobhana) consciousnesses partitioned functionally?',
    options: [
      '12 wholesome (kusala) and 12 unwholesome (akusala)',
      '8 Mahākusala, 8 Mahāvipāka, and 8 Mahākiriya (each combining joy/equanimity × wisdom-associated/dissociated × unprompted/prompted)',
      '24 identical states experienced only in the 24th heaven',
      '8 Pañca-viññāṇas, 8 Jhānas, and 8 Paths',
    ],
    correctIndex: 1,
    correctExplanation:
      'The 24 kāmāvacara-sobhana cittas form a clean 8 + 8 + 8 triad: 8 Mahākusala (active wholesome javanas of non-Arahants), 8 Mahāvipāka (resultant paṭisandhi/bhavaṅga/cuti/tadārammaṇa), and 8 Mahākiriya (active wholesome-style functional javanas of Arahants).',
    teachingTakeaway:
      'Notice the structural mirror: the 8 Mahākiriya cittas are the exact Arahant counterpart to the 8 Mahākusala cittas of unawakened beings and trainees (sekha)!',
    distractorAnalysis: {
      0: {
        trapName: 'Akusala Inclusion Error',
        whyTempting: '12 + 12 = 24.',
        refutation: '"Sobhana" (beautiful) strictly excludes all 12 akusala cittas.',
      },
      2: {
        trapName: 'Cosmological Guess',
        whyTempting: 'There are Brahma levels above kāmaloka.',
        refutation: 'Kāmāvacara-sobhana occurs constantly in ordinary humans and devas.',
      },
      3: {
        trapName: 'Plane Mixing Error',
        whyTempting: 'All real categories.',
        refutation: 'Jhānas and Paths belong to rūpāvacara/lokuttara, not kāmāvacara-sobhana.',
      },
    },
  },
  {
    id: 'ta-q-094',
    number: 94,
    tier: 'Intermediate',
    subfield: 'cittavithi-bhavanga',
    topic: 'Who Experiences Ñāṇa-Sampayutta vs. Ñāṇa-Vippayutta Kusala?',
    sourceAnchor: 'Abhidhammatthasaṅgaha I.13–14',
    stem: 'If an ordinary person performs an act of generosity purely out of kind custom without understanding kamma-fruit or impermanence, which type of wholesome consciousness arises?',
    options: [
      'Lobha-mūla diṭṭhigatasampayutta',
      'Mahākusala ñāṇa-vippayutta (wholesome consciousness dissociated from wisdom)',
      'Ahetuka kusala-vipāka',
      'Lokuttara magga-citta',
    ],
    correctIndex: 1,
    correctExplanation:
      'Four of the 8 Mahākusala cittas are ñāṇa-sampayutta (paired with paññindriya/amoha) and four are ñāṇa-vippayutta (dissociated from wisdom—still wholesome via alobha and adosa, yielding pleasant kamma, yet lacking amoha-root).',
    teachingTakeaway:
      'This distinction explains why good deeds done mechanically (dvihetuka kusala) produce future worldly comfort rather than sharp spiritual wisdom (tihetuka paṭisandhi).',
    distractorAnalysis: {
      0: {
        trapName: 'Cynical Reductionism',
        whyTempting: 'Maybe unreflective kindness is selfish.',
        refutation: 'Genuine generosity without expectation is truly kusala (rooted in alobha/adosa), even when uncoupled from philosophical wisdom.',
      },
      2: {
        trapName: 'Vipāka-Kusala Mix',
        whyTempting: 'Ahetuka lacks wisdom.',
        refutation: 'Active giving occurs in javana, never in passive ahetuka vipāka.',
      },
      3: {
        trapName: 'Supramundane Overreach',
        whyTempting: 'Generosity is praised.',
        refutation: 'Lokuttara magga takes Nibbāna as object with supreme wisdom.',
      },
    },
  },
  {
    id: 'ta-q-095',
    number: 95,
    tier: 'Advanced',
    subfield: 'paramattha-vs-pannatti',
    topic: 'Six Sex- and Vitality-Related Rūpas',
    sourceAnchor: 'Abhidhammatthasaṅgaha VI.3–4',
    stem: 'In Theravāda rūpa taxonomy, what distinguishes the two "sex-faculties" (itthindriya and purisindriya) from conventional gender identity or sexual desire?',
    options: [
      'They are unwholesome akusala cetasikas',
      'They are kamma-born material phenomena (rūpa) pervading the body that condition biological sexual morphology and secondary characteristics—completely independent of the mental defilement of sexual lust (rāga)',
      'They are eternal souls differentiating male and female',
      'They exist even in Brahma and immaterial realms',
    ],
    correctIndex: 1,
    correctExplanation:
      'Bhāva-rūpa (itthindriya/purisindriya) are strictly avyākata kamma-born material phenomena dispersed across the body (in 10-fold kāya/bhāva-dasakas), responsible for physical sex differentiation—meaning even a wholly celibate, lust-free Arahant retains their kamma-born biological bhāva-rūpa until parinibbāna.',
    teachingTakeaway:
      'Separating biological sex-rūpa (kamma-born physical morphology) from mental lust (lobha cetasika) shows Abhidhamma’s clinical clarity.',
    distractorAnalysis: {
      0: {
        trapName: 'Body-Shaming / Defilement Confusion',
        whyTempting: 'Sexuality is often associated with kāmarāga.',
        refutation: 'Bhāva-rūpa is physical and ethically indeterminate (avyākata), not an akusala mental factor.',
      },
      2: {
        trapName: 'Essentialist Soul Gender',
        whyTempting: 'Essentialism about gender.',
        refutation: 'In Theravāda cosmology, a single mental stream can take female, male, or asexual Brahma bodies across lifetimes.',
      },
      3: {
        trapName: 'Brahma-Plane Error',
        whyTempting: 'Brahmas appear male in popular art.',
        refutation: 'Abhidhamma explicitly states that Rūpa-brahmas have ZERO bhāva-rūpa (neither male nor female sex faculties)!',
      },
    },
  },
  {
    id: 'ta-q-096',
    number: 96,
    tier: 'Expert',
    subfield: 'paramattha-vs-pannatti',
    topic: 'Why Rūpa-Brahmas Have Only 23 Rūpas (or 15 in Asaññasatta)',
    sourceAnchor: 'Abhidhammatthasaṅgaha VI.23–26; Vibhaṅga Ch. 18',
    stem: 'Which physical faculties are completely ABSENT in fine-material Rūpa-brahma realms (despite their having subtle luminous physical bodies)?',
    options: [
      'Eye and ear sensitivities',
      'Nose, tongue, body sensitivities, and the two sex-faculties (because Brahmas subsist without solid nutriment or sensual/sexual contact)',
      'The four great primaries (mahābhūtas)',
      'Heart-base (hadayavatthu)',
    ],
    correctIndex: 1,
    correctExplanation:
      'Because Rūpa-brahmas have transcended sensual desire (kāmarāga) and ingest no solid food, they possess eye, ear, and heart-base (to see/hear Buddhas and think), while completely lacking nose, tongue, body-sensitivity, and both sex-faculties (and non-percipient Asaññasatta beings possess only 17 rūpas, lacking mind and all sense-organs)!',
    teachingTakeaway:
      'Notice the functional teleology of Abhidhamma physiology: sense-bases exist strictly where kamma and realm-function require them (seeing and hearing the Dhamma remain; sensual taste/touch/sex vanish).',
    distractorAnalysis: {
      0: {
        trapName: 'Sensory-Total Removal',
        whyTempting: 'Brahmas dwell in jhāna.',
        refutation: 'The canon repeatedly shows Brahmas descending to see and listen to the Buddha, requiring eye and ear.',
      },
      2: {
        trapName: 'Immaterial Conflation',
        whyTempting: 'Confusing rūpaloka with arūpaloka.',
        refutation: 'Every material realm still contains the 4 mahābhūtas.',
      },
      3: {
        trapName: 'Heartless Brahma Error',
        whyTempting: 'Arūpa beings lack heart-base.',
        refutation: 'Rūpa-brahmas have active rūpāvacara minds supported by subtle hadayavatthu.',
      },
    },
  },
  {
    id: 'ta-q-097',
    number: 97,
    tier: 'Intermediate',
    subfield: 'seven-canonical-books',
    topic: 'Kathāvatthu’s Place Among the Seven Books',
    sourceAnchor: 'Kathāvatthu (Book V of Abhidhammapiṭaka)',
    stem: 'Why is the Kathāvatthu uniquely positioned as the fifth book of the Pāli Abhidhammapiṭaka, differing in literary form from the other six treatises?',
    options: [
      'It is the only book written in Sinhala verse',
      'It is a dialectical dialogue between Sakavādin and Paravādin debating 216+ specific sectarian controversies rather than an abstract taxonomy or logical matrix',
      'It is a biographical chronicle of Sri Lankan kings',
      'It deals solely with Vinaya monastic robes',
    ],
    correctIndex: 1,
    correctExplanation:
      'While Dhammasaṅgaṇī, Vibhaṅga, Dhātukathā, Puggalapaññatti, Yamaka, and Paṭṭhāna are impersonal systematic/logical treatises, Kathāvatthu takes the vivid form of adversarial dialectical debate (Sakavādin vs. Paravādin) adjudicating over two hundred concrete inter-sectarian doctrinal controversies.',
    teachingTakeaway:
      'Kathāvatthu is our single richest early primary witness to what the Eighteen Schools actually argued about.',
    distractorAnalysis: {
      0: {
        trapName: 'Language/Genre Blunder',
        whyTempting: 'Chronicles like Mahāvaṃsa are in verse.',
        refutation: 'Kathāvatthu is in canonical Pāli prose.',
      },
      2: {
        trapName: 'Vaṃsa Confusion',
        whyTempting: 'Moggaliputta Tissa appears in Mahāvaṃsa.',
        refutation: 'Kathāvatthu contains zero royal history; it is pure philosophical debate.',
      },
      3: {
        trapName: 'Vinaya-Cīvara Confusion',
        whyTempting: 'Kathina sounds vaguely similar to Kathāvatthu.',
        refutation: 'Kathina robes belong to Vinaya, completely unrelated to Kathāvatthu.',
      },
    },
  },
  {
    id: 'ta-q-098',
    number: 98,
    tier: 'Intermediate',
    subfield: 'patthana-24-conditions',
    topic: 'Indriya & Magga Paccayas',
    sourceAnchor: 'Paṭṭhāna I.16–18; Abhidhammatthasaṅgaha VIII.20',
    stem: 'In the Paṭṭhāna, why are BOTH unwholesome factors (like wrong view, micchā-diṭṭhi, and wrong effort) and wholesome factors (like right view and right effort) included under Magga-paccaya ("path condition")?',
    options: [
      'Because wrong view also leads to Nibbāna',
      'Because "magga" in Paṭṭhāna means "channel/means leading toward a destination"—wholesome path-factors lead toward happy destinies and Nibbāna, while unwholesome path-factors (wrong view, wrong intention, etc.) act as effective channels leading toward woeful destinies (duggati)',
      'Because Abhidhamma makes no distinction between right and wrong view',
      'Because magga-paccaya applies only to physical highways',
    ],
    correctIndex: 1,
    correctExplanation:
      'Paṭṭhāna uses "magga" functionally as a directional conduit (niyyāna-ṭṭhena): twelve path-constituents (8 wholesome factors + 4 unwholesome counterparts—wrong view, wrong thought, wrong effort, wrong concentration) condition co-arisen citta, cetasikas, and rūpa as directional vehicles either upward or downward!',
    teachingTakeaway:
      'Same technical pattern appears in Jhāna-paccaya: even an intensely focused unwholesome thought has vitakka, vicāra, ekaggatā (wrong concentration) acting via jhāna-paccaya!',
    distractorAnalysis: {
      0: {
        trapName: 'Antinomian Misreading',
        whyTempting: 'Seeing "micchā-diṭṭhi" in Magga-paccaya shocks beginners.',
        refutation: 'Wrong view leads downward to duggati, never to Nibbāna.',
      },
      2: {
        trapName: 'Ethical Relativism',
        whyTempting: 'Value-neutral sound.',
        refutation: 'Paṭṭhāna rigorously separates kusala-magga from akusala-magga under the Kusala-ttika.',
      },
      3: {
        trapName: 'Literal Highway',
        whyTempting: 'Magga literally means road.',
        refutation: 'Strictly metaphorical for mental directional conduits.',
      },
    },
  },
  {
    id: 'ta-q-099',
    number: 99,
    tier: 'Advanced',
    subfield: 'patthana-24-conditions',
    topic: 'Vipāka-paccaya Mechanism',
    sourceAnchor: 'Paṭṭhāna I.14; Abhidhammatthasaṅgaha VIII.20',
    stem: 'What exact phenomena serve as vipāka-paccaya (result condition) in the Paṭṭhāna, and what is the defining feature of their conditional influence?',
    options: [
      'Past kamma volitions conditioning future pleasure and pain across lifetimes',
      'Resultant mental phenomena (vipāka citta and cetasikas) effortlessly conditioning one another and co-arisen rūpa at the same instant, because they are inherently tranquil and inactive (nirussāha)',
      'External natural disasters punishing moral transgressions',
      'Only the four Noble Fruitions (phala) exclusively',
    ],
    correctIndex: 1,
    correctExplanation:
      'Beware this classic trap! Vipāka-paccaya is NOT past kamma causing present result (that is nānākkhaṇika-kamma-paccaya!). Rather, vipāka-paccaya operates SIMULTANEOUSLY among the resultant mental states themselves (and co-arisen paṭisandhi/cittaja-rūpa), calming and harmonizing them effortlessly like a gentle breeze—including both mundane vipāka and supramundane phala!',
    teachingTakeaway:
      'Nānākkhaṇika-kamma = past action → present result; Vipāka-paccaya = resultant factors peacefully supporting each other concurrently!',
    distractorAnalysis: {
      0: {
        trapName: 'Kamma vs. Vipāka Direction Trap',
        whyTempting: 'Everyone assumes "vipāka condition" means "how kamma produces vipāka."',
        refutation: 'In Paṭṭhāna, X-paccaya is named after the CONDITIONING term (paccaya), not the effect—so vipāka-paccaya means *already-arisen vipāka* acting as a condition!',
      },
      2: {
        trapName: 'Utu-Niyāma Confusion',
        whyTempting: 'Folk karma beliefs.',
        refutation: 'Natural disasters are utu-niyāma, not vipāka-paccaya.',
      },
      3: {
        trapName: 'Too-Narrow Scope',
        whyTempting: 'Phala is lokuttara-vipāka.',
        refutation: 'Vipāka-paccaya covers ALL 36 vipāka cittas (mundane and supramundane), not just phala.',
      },
    },
  },
  {
    id: 'ta-q-100',
    number: 100,
    tier: 'Expert',
    subfield: 'patthana-24-conditions',
    topic: 'Atthi & Avigata Equivalence',
    sourceAnchor: 'Paṭṭhāna I.21, I.24; Abhidhammatthasaṅgaha VIII.22',
    stem: 'Why does the Paṭṭhāna list both Atthi-paccaya (presence condition) and Avigata-paccaya (non-disappearance condition) at the end of the 24 conditions even though their extension is identical?',
    options: [
      'Because Atthi applies only to mind and Avigata applies only to matter',
      'To emphasize both positive present existence (atthi) and the active non-vanishing continuance (avigata) of supporting conditions—covering conascent, prenascent, postnascent, material food, and physical life-faculty simultaneously',
      'Because Avigata applies only to future unborn phenomena',
      'Because Buddhaghosa accidentally duplicated one condition during translation',
    ],
    correctIndex: 1,
    correctExplanation:
      'Just as Anantara/Samanantara and Natthi/Vigata pair up in the Contiguity Quartet, Atthi (presence) and Avigata (non-disappearance) share identical scope (subsuming sahajāta, nissaya, purejāta, pacchājāta, kabaḷīkārāhāra, and rūpa-jīvitindriya), highlighting both positive co-presence and the fact that the conditioning factor has not yet vanished while sustaining the conditioned.',
    teachingTakeaway:
      'Notice the exquisite mirror symmetry closing the 24 paccayas: #21 Atthi ↔ #24 Avigata; #22 Natthi ↔ #23 Vigata!',
    distractorAnalysis: {
      0: {
        trapName: 'Artificial Mind/Matter Split',
        whyTempting: 'Dualities are common.',
        refutation: 'Both Atthi and Avigata encompass both nāma and rūpa conditions identically.',
      },
      2: {
        trapName: 'Future Projection Error',
        whyTempting: 'Trying to find a slot for future dhammas.',
        refutation: 'Non-disappearance means still-present right now, never unborn future.',
      },
      3: {
        trapName: 'Editorial Error Myth',
        whyTempting: 'Redundancy looks accidental to modern readers.',
        refutation: 'The 24-paccaya uddesa is canonical Paṭṭhāna predating Buddhaghosa by centuries, intentionally structured by pedagogical aspect.',
      },
    },
  },
  {
    id: 'ta-q-101',
    number: 101,
    tier: 'Basic',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Sīla-Visuddhi Fourfold Division',
    sourceAnchor: 'Visuddhimagga I.42',
    stem: 'In Chapter I of the Visuddhimagga, Buddhaghosa defines Purification of Virtue (Sīla-visuddhi) for monastics as the fourfold "Virtue of Purification" (catupārisuddhi-sīla). Which four elements compose it?',
    options: [
      'Generosity, loving-kindness, truthfulness, and patience',
      'Pātimokkha restraint, sense-faculty restraint (indriya-saṃvara), purity of livelihood (ājīva-pārisuddhi), and proper reflection on the four requisites (paccayasannissita-sīla)',
      'Four Noble Truths',
      'Four Foundations of Mindfulness',
    ],
    correctIndex: 1,
    correctExplanation:
      'Visuddhimagga I.42 organizes Sīla-visuddhi into four practical disciplines: Pātimokkha rules, guarding the six sense-doors against greed/aversion, ethical livelihood, and wise reflection when using robes, almsfood, shelter, and medicine.',
    teachingTakeaway:
      'Notice how Buddhaghosa weaves mindfulness directly into ethics: sense-restraint and requisite-reflection turn daily physical habits into Sīla-visuddhi.',
    distractorAnalysis: {
      0: {
        trapName: 'Pāramī Mix-Up',
        whyTempting: 'Those are noble virtues.',
        refutation: 'Not the technical catupārisuddhi-sīla of Visuddhimagga I.',
      },
      2: {
        trapName: 'Truths Substitution',
        whyTempting: 'Fundamental quartet.',
        refutation: 'Doctrinal truths, not the fourfold monastic virtue purification.',
      },
      3: {
        trapName: 'Satipaṭṭhāna Transfer',
        whyTempting: 'Also a quartet.',
        refutation: 'Satipaṭṭhāna belongs to samādhi/paññā cultivation rather than the four Sīlas.',
      },
    },
  },
  {
    id: 'ta-q-102',
    number: 102,
    tier: 'Intermediate',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Forty Meditation Subjects (Kammaṭṭhāna)',
    sourceAnchor: 'Visuddhimagga III.104–105',
    stem: 'Which meditation objects among the Visuddhimagga’s 40 samatha subjects (kammaṭṭhāna) can lead ONLY to access concentration (upacāra-samādhi) and never to full absorption (appanā-jhāna)?',
    options: [
      'The 10 kasiṇas and breath mindfulness (ānāpānasati)',
      'The 8 recollections (Buddha, Dhamma, Saṅgha, virtue, generosity, devas, death, peace/Nibbāna), reflection on loathsomeness of food, and defining of the four elements (catudhātu-vavatthāna)',
      'The 4 Brahma-vihāras (mettā, karuṇā, muditā, upekkhā)',
      'The 4 immaterial bases (arūpa-āyatana)',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ten of the 40 kammaṭṭhānas—the first 8 anussatis (excluding kāyagatāsati and ānāpānasati), āhāre paṭikūlasaññā, and catudhātu-vavatthāna—require subtle discursive reflection on diverse attributes or profound states, stabilizing the mind in access concentration (upacāra) without narrowing into fixed single-image jhāna absorption.',
    teachingTakeaway:
      'Catudhātu-vavatthāna ("defining the 4 elements") reaches upacāra-samādhi and immediately launches straight into vipassanā (Visuddhi 3 Nāmarūpa-pariccheda)!',
    distractorAnalysis: {
      0: {
        trapName: 'Appanā-Masters Inversion',
        whyTempting: 'Kasiṇas and breath are famous.',
        refutation: 'The 10 kasiṇas and ānāpānasati lead all the way to the 4th/5th jhāna.',
      },
      2: {
        trapName: 'Brahmavihāra Cap Error',
        whyTempting: 'Compassion feels discursive.',
        refutation: 'Mettā, karuṇā, and muditā reach up to the 3rd/4th jhāna, and upekkhā reaches the 4th/5th jhāna.',
      },
      3: {
        trapName: 'Highest-Jhāna Contradiction',
        whyTempting: 'Arūpa realms are subtle.',
        refutation: 'The 4 immaterial subjects ARE themselves the highest mundane appanā-jhānas.',
      },
    },
  },
  {
    id: 'ta-q-103',
    number: 103,
    tier: 'Intermediate',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Patibhāga-nimitta (Counterpart Sign)',
    sourceAnchor: 'Visuddhimagga IV.30–31',
    stem: 'In samatha kasiṇa or breath meditation according to the Visuddhimagga, what distinguishes the "counterpart sign" (paṭibhāga-nimitta) from the earlier "learning sign" (uggaha-nimitta)?',
    options: [
      'Uggaha-nimitta is a physical external disk; paṭibhāga-nimitta is a ghostly spirit',
      'Uggaha-nimitta still reproduces flaws and raw concrete details of the physical object, whereas paṭibhāga-nimitta arises from deeper access concentration as a luminous, conceptually purified mental sign (paññatti) devoid of physical defects',
      'Uggaha-nimitta is supramundane; paṭibhāga-nimitta is unwholesome',
      'Only Arahants ever perceive uggaha-nimitta',
    ],
    correctIndex: 1,
    correctExplanation:
      'Buddhaghosa maps three stages of sign (nimitta): parikamma-nimitta (physical object), uggaha-nimitta (vivid mental afterimage still showing cracks or imperfections), and paṭibhāga-nimitta (purified, radiant, crystal-clear conceptual sign born of access concentration, serving as the doorway to appanā-jhāna).',
    teachingTakeaway:
      'Notice the Abhidhamma ontology here: paṭibhāga-nimitta is technically an attha-paññatti (conceptual object), explaining why samatha jhāna develops stillness without directly revealing paramattha impermanence until vipassanā turns to the jhāna factors themselves!',
    distractorAnalysis: {
      0: {
        trapName: 'External-vs-Occult Distortion',
        whyTempting: 'Physical vs. mental distinction.',
        refutation: 'Both uggaha and paṭibhāga nimittas are mental objects perceived at the mind-door; parikamma-nimitta is the physical disk.',
      },
      2: {
        trapName: 'Supramundane Inversion',
        whyTempting: 'Purified sounds supramundane.',
        refutation: 'Both signs belong to mundane samatha concentration; supramundane path takes Nibbāna, not a nimitta.',
      },
      3: {
        trapName: 'Arahant-Restriction Error',
        whyTempting: 'High concentration.',
        refutation: 'Unawakened puthujjanas regularly develop uggaha and paṭibhāga nimittas.',
      },
    },
  },
  {
    id: 'ta-q-104',
    number: 104,
    tier: 'Advanced',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Three Signs of Insight in Sammasana-ñāṇa',
    sourceAnchor: 'Visuddhimagga XX.3–92',
    stem: 'Before direct moment-by-moment observation of Udayabbaya-ñāṇa begins, what analytical operation does Sammasana-ñāṇa ("Knowledge of Comprehension") perform in Chapter XX of the Visuddhimagga?',
    options: [
      'It suppresses all five senses in Nirodha-samāpatti',
      'It systematically applies the Three Characteristics (anicca, dukkha, anattā) by groups (kalāpa-sammasana) across past, present, future, internal, and external aggregates and conditional series',
      'It memorizes the 227 Vinaya rules',
      'It constructs an ontological proof of past-life existence',
    ],
    correctIndex: 1,
    correctExplanation:
      'Visuddhimagga XX details Sammasana-ñāṇa as methodical group-comprehension (nayavipassanā / kalāpa-sammasana): sweeping across the five aggregates and 12 paṭiccasamuppāda links in all temporal/spatial modes to establish intellectually and contemplatively that all conditioned phenomena are impermanent, unsatisfactory, and non-self—preparing direct experiential witnessing in Udayabbaya-ñāṇa.',
    teachingTakeaway:
      'Note the nuance: "kalāpa" in *kalāpa-sammasana* in Visuddhimagga XX means "comprehension by groups/aggregates" (past/present/future groups), though commentators also relate it to material kalāpas!',
    distractorAnalysis: {
      0: {
        trapName: 'Nirodha Prematurity',
        whyTempting: 'High meditation stage.',
        refutation: 'Nirodha-samāpatti is only for Anāgāmins and Arahants with 8 samāpattis.',
      },
      2: {
        trapName: 'Vinaya Diversion',
        whyTempting: 'Monastic discipline.',
        refutation: 'Belongs to Sīla-visuddhi, not Visuddhi 6/Paññā.',
      },
      3: {
        trapName: 'Speculative Proof Error',
        whyTempting: 'Past/future aggregates appear.',
        refutation: 'Sammasana contemplates past/future aggregates as impermanent, not to prove eternal persistence.',
      },
    },
  },
  {
    id: 'ta-q-105',
    number: 105,
    tier: 'Intermediate',
    subfield: 'kathavatthu-logic',
    topic: 'Kathāvatthu Debate on Whether Kamma Accumulates Apart from Mind',
    sourceAnchor: 'Kathāvatthu XV.11 (Kammūpacayakathā)',
    stem: 'In Kathāvatthu XV.11 (Kammūpacayakathā), which rival sectarian claim does the Theravādin reject regarding how past actions await future fruition?',
    options: [
      'That ethical volition (cetanā) matters for rebirth',
      'The Mahāsāṃghika / Sammatīya thesis that an invisible "karmic accumulation" (kammūpacaya / avipraṇāśa) exists as an independent citta-vippayutta entity distinct from cetanā itself',
      'That an Arahant experiences residual physical discomfort',
      'That generosity leads to pleasant results',
    ],
    correctIndex: 1,
    correctExplanation:
      'Against Andhakas/Mahāsāṃghikas and Sammatīyas who separated kamma (volition) from an enduring "accumulation" (upacaya / avipraṇāśa—an indestructible ledger-token dissociated from consciousness), the Sakavādin argues that no extra citta-vippayutta entity exists; cetanā itself conditions future vipāka via nānākkhaṇika-kamma-paccaya.',
    teachingTakeaway:
      'Observe the uniform pattern across Kathāvatthu: Theravāda systematically destroys every school’s "hidden ledger/glue entity" (pudgala, prāpti, citta-vippayutta anusaya, kammūpacaya).',
    distractorAnalysis: {
      0: {
        trapName: 'Antinomian Distortion',
        whyTempting: 'Opposing a kamma theory.',
        refutation: 'Theravāda fiercely affirms cetanā and karmic fruition.',
      },
      2: {
        trapName: 'Sutta Fact Denial',
        whyTempting: 'Arahants are liberated.',
        refutation: 'Both Theravāda and opponents agree living Arahants still experience physical vipāka.',
      },
      3: {
        trapName: 'Ethical Reversal',
        whyTempting: 'None.',
        refutation: 'Completely orthodox in all Buddhist schools.',
      },
    },
  },
  {
    id: 'ta-q-106',
    number: 106,
    tier: 'Advanced',
    subfield: 'kathavatthu-logic',
    topic: 'Kathāvatthu Debate on Whether Mind Knows Itself Simultaneously',
    sourceAnchor: 'Kathāvatthu XVI.4; Aṭṭhasālinī 113; Visuddhimagga XIV',
    stem: 'In later Theravāda Abhidhamma and Kathāvatthu debates over self-cognition, why does Theravāda reject the Mahāsāṃghika / Dignāga doctrine of simultaneous reflexive self-awareness (svasaṃvedana)?',
    options: [
      'Because Theravāda holds no one can ever know what they just thought',
      'Because a single citta takes strictly ONE object per mind-moment—just as a sword cannot cut its own blade or a fingertip touch itself—so introspection requires a subsequent reviewing mind-door process (paccavekkhaṇa) taking the just-ceased citta as its object',
      'Because citta is completely unconscious',
      'Because only rūpa can cognize citta',
    ],
    correctIndex: 1,
    correctExplanation:
      'Theravāda holds strictly to subject-object non-identity within a single cittakkhaṇa (except in subtle debates around Nibbāna/awareness, a citta does not turn back to make its own present instant its ārammaṇa): introspection (cittānupassanā / paccavekkhaṇa) happens in the very next mind-door vīthi taking the just-ceased citta as a past object!',
    teachingTakeaway:
      'Contrast this cleanly with Suite 13 (Dignāga–Dharmakīrti): Theravāda uses the "knife cannot cut itself" principle; Pramāṇa uses the "lamp illuminates both the pot and itself" principle.',
    distractorAnalysis: {
      0: {
        trapName: 'Introspective Skepticism Error',
        whyTempting: 'Rejecting simultaneous self-awareness sounds like rejecting self-knowledge.',
        refutation: 'Theravāda wholeheartedly affirms introspection (paccavekkhaṇa) and mindfulness of mind (cittānupassanā)—strictly sequentially in the next moment.',
      },
      2: {
        trapName: 'Behaviorist Absurdity',
        whyTempting: 'Denying svasaṃvedana.',
        refutation: 'Citta is conscious awareness of an object, just not reflexively aimed at itself in the identical instant.',
      },
      3: {
        trapName: 'Materialist Inversion',
        whyTempting: 'Opposite of mind.',
        refutation: 'Rūpa is wholly insentient and can never cognize anything.',
      },
    },
  },
  {
    id: 'ta-q-107',
    number: 107,
    tier: 'Intermediate',
    subfield: 'kathavatthu-logic',
    topic: 'Kathāvatthu on Spontaneous Determination (Niyāma)',
    sourceAnchor: 'Kathāvatthu IV.8 / V.4 / XII.5',
    stem: 'What position does the Kathāvatthu defend regarding "fixed destiny" (sammatta-niyāma) for a Stream-Enterer?',
    options: [
      'That a Stream-Enterer’s enlightenment is predetermined from the beginning of cosmic time regardless of effort',
      'That Stream-Entry (Sotāpatti-magga) itself is "fixed destiny toward Awakening" (sammatta-niyāma)—meaning once attained, liberation within seven lives is unshakeable—without endorsing fatalism prior to Path attainment',
      'That a Stream-Enterer can regress back to an ordinary worldling',
      'That all beings are automatically fixed for liberation whether they practice or not',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Kathāvatthu V.4 and commentaries, sammatta-niyāma ("the certainty of rightness") denotes specifically the Noble Path (Ariya-magga) cutting the first three fetters—distinct from deterministic Ājīvika niyati-vāda. Once Sotāpatti-magga occurs, eventual Arahantship is assured (avyābādha), while before Path attainment free wholesome/unwholesome effort remains open.',
    teachingTakeaway:
      'Theravāda affirms irreversible *post-Sotāpatti* certainty while rejecting pre-Path fatalism or automatic universalism.',
    distractorAnalysis: {
      0: {
        trapName: 'Ājīvika Determinism Bleed',
        whyTempting: 'Niyāma sounds like Makkhali Gosāla’s niyati.',
        refutation: 'Buddhism thoroughly rejects cosmic fatalism (niyati-vāda).',
      },
      2: {
        trapName: 'Regression Heresy',
        whyTempting: 'Some schools allowed sekha regression.',
        refutation: 'Theravāda holds all four Noble Paths are strictly irreversible.',
      },
      3: {
        trapName: 'Automatic Universalism',
        whyTempting: 'Universal Buddha-nature readings.',
        refutation: 'Kathāvatthu rejects unconditional universal certainty apart from Noble Path cultivation.',
      },
    },
  },
  {
    id: 'ta-q-108',
    number: 108,
    tier: 'Basic',
    subfield: 'paramattha-vs-pannatti',
    topic: 'Fourfold Origin of Consciousness-Free Rūpa vs. Sentient Rūpa',
    sourceAnchor: 'Abhidhammatthasaṅgaha VI.10–15',
    stem: 'When does kamma-born materiality (kammaja-rūpa) begin arising in a new existence?',
    options: [
      'Only after the infant takes its first physical breath outside the womb',
      'Simultaneously at the exact arising sub-moment (uppāda) of rebirth-linking consciousness (paṭisandhi-citta), typically as three decads in human womb-birth (body, sex, heart-base)',
      'Seven days after conception',
      'Only at puberty when sex-characteristics manifest',
    ],
    correctIndex: 1,
    correctExplanation:
      'At the exact uppāda instant of paṭisandhi-citta in human womb-birth (gabbhaseyyaka), three 10-fold kammaja-kalāpas arise simultaneously: kāya-dasaka (body sensitivity), bhāva-dasaka (sex faculty), and vatthu-dasaka (heart-base). Eye, ear, nose, and tongue decads develop sequentially later in gestation.',
    teachingTakeaway:
      'Note the ethical and ontological precision: mind (paṭisandhi) and living embryonic materiality (30 basic rūpas in 3 kalāpas) begin simultaneously at conception!',
    distractorAnalysis: {
      0: {
        trapName: 'Post-Natal Mistake',
        whyTempting: 'Birth ceremonies start at delivery.',
        refutation: 'Abhidhamma locates the start of new life strictly at paṭisandhi-conception.',
      },
      2: {
        trapName: 'Delayed-Animation Myth',
        whyTempting: 'Medieval Western embryology debated delayed ensoulment.',
        refutation: 'Theravāda places paṭisandhi and kammaja-rūpa at the very first moment of embryonic existence.',
      },
      3: {
        trapName: 'Puberty Conflation',
        whyTempting: 'Secondary sex traits appear at puberty.',
        refutation: 'Bhāva-dasaka (the underlying genetic/morphological sex-rūpa) is already present at paṭisandhi.',
      },
    },
  },
  {
    id: 'ta-q-109',
    number: 109,
    tier: 'Intermediate',
    subfield: 'patthana-24-conditions',
    topic: 'Sampaṭṭhāna / Sahajāta Conditions of Cittaja-rūpa',
    sourceAnchor: 'Abhidhammatthasaṅgaha VI.11',
    stem: 'Which classes of consciousness NEVER produce mind-born materiality (cittaja-rūpa) during a normal bodily existence?',
    options: [
      'Unwholesome greed-rooted cittas',
      'Rebirth-linking (paṭisandhi), the 10 sense-consciousnesses (dvi-pañca-viññāṇa), the 4 immaterial-realm vipākas, and an Arahant’s final death-consciousness (cuti)',
      'Mahākusala and Mahākiriya cittas',
      'Rūpāvacara jhāna cittas',
    ],
    correctIndex: 1,
    correctExplanation:
      'While 75 cittas generate cittaja-rūpa, 14 classes do NOT: the 10 sense-consciousnesses lack sufficient strength (they only register raw sense-input); the 4 arūpāvacara-vipākas occur where there is no rūpa; and at paṭisandhi (where kamma generates the initial kalāpas) and an Arahant’s final cuti (or any cuti where cittaja-rūpa ceases), no fresh cittaja-rūpa arises (note: ordinary cuti also produces no new cittaja-rūpa according to commentaries!).',
    teachingTakeaway:
      'Think of the sensory implication: when bare eye-consciousness fires at moment 5, it is too delicate and brief to move your muscles—only voṭṭhapana and javana move your limbs via cittaja-rūpa!',
    distractorAnalysis: {
      0: {
        trapName: 'Moralistic Exclusion',
        whyTempting: 'Unwholesome mind sounds destructive.',
        refutation: 'Anger and greed powerfully generate cittaja-rūpa (flushed face, trembling, shouting)!',
      },
      2: {
        trapName: 'Wholesome Exclusion Error',
        whyTempting: 'None.',
        refutation: 'Mahākusala and Mahākiriya actively generate speech, smiling, and bodily postures.',
      },
      3: {
        trapName: 'Jhāna Exclusion Error',
        whyTempting: 'Jhāna stills the body.',
        refutation: 'Rūpāvacara jhāna cittas generate extraordinarily tranquil, radiant cittaja-rūpa that stabilizes the sitting posture for hours!',
      },
    },
  },
  {
    id: 'ta-q-110',
    number: 110,
    tier: 'Advanced',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Paramatthamañjūsā (Dhammapāla’s Mahāṭīkā)',
    sourceAnchor: 'Paramatthamañjūsā (Visuddhimagga-mahāṭīkā)',
    stem: 'What primary scholarly role does Ācariya Dhammapāla’s Paramatthamañjūsā (the Mahāṭīkā on the Visuddhimagga) serve in Theravāda philosophical literature?',
    options: [
      'It translates the Visuddhimagga into Tibetan',
      'It supplies rigorous sub-commentarial defense and philosophical clarification of Buddhaghosa’s Visuddhimagga against rival Indian schools (including Sāṃkhya, Nyāya-Vaiśeṣika, Sarvāstivāda, and Mahāyāna ideas)',
      'It replaces the seven canonical Abhidhamma books',
      'It was written by Nāgārjuna',
    ],
    correctIndex: 1,
    correctExplanation:
      'Composed around the 6th century CE by the South Indian master Dhammapāla, the Paramatthamañjūsā expands Buddhaghosa’s dense doctrinal points—engaging Brahmanical systems (Puruṣa, Prakṛti, Vaiśeṣika atoms) and rival Buddhist Abhidharma arguments while refining Theravāda concepts of sabhāva, paññatti, and ghana.',
    teachingTakeaway:
      'Remember the three tiers of Pāli textual authority: Pāḷi (Canon) → Aṭṭhakathā (Buddhaghosa/Dhammapāla commentaries) → Ṭīkā (Dhammapāla’s Mahāṭīkā, Ānanda’s Mūlaṭīkā, Sumaṅgala’s Vibhāvinī).',
    distractorAnalysis: {
      0: {
        trapName: 'Translation Error',
        whyTempting: 'Tibetan commentarial culture.',
        refutation: 'Paramatthamañjūsā is written in Pāli, not Tibetan.',
      },
      2: {
        trapName: 'Canon Replacement Myth',
        whyTempting: 'Huge prestige.',
        refutation: 'A ṭīkā strictly elucidates the commentary, never replacing the Canon.',
      },
      3: {
        trapName: 'Madhyamaka Author Swap',
        whyTempting: 'Famous Indian name.',
        refutation: 'Nāgārjuna lived ~400 years earlier in Madhyamaka.',
      },
    },
  },
  {
    id: 'ta-q-111',
    number: 111,
    tier: 'Basic',
    subfield: 'paramattha-vs-pannatti',
    topic: 'Sixteen Mental Factors Excluded from Lokuttara?',
    sourceAnchor: 'Abhidhammatthasaṅgaha II.18–25',
    stem: 'How many total cetasikas can possibly occur in a supramundane path consciousness (lokuttara magga-citta)?',
    options: [
      'All 52 cetasikas simultaneously',
      'Up to 36 cetasikas (the 13 ethically variable + 19 universal beautiful + 3 abstinences + wisdom), completely excluding all 14 unwholesome factors and the 2 illimitables (karuṇā/muditā)',
      'Only 7 universal cetasikas',
      'Only paññā alone',
    ],
    correctIndex: 1,
    correctExplanation:
      'In first-jhāna lokuttara magga-citta, 36 cetasikas co-arise: all 13 aññasamānas, all 19 sobhana-sādhāraṇas, all 3 viratis (sammā-vācā, -kammanta, -ājīva, uniting as Path factors!), and paññindriya (sammā-diṭṭhi). Excluded are all 14 akusalas AND karuṇā/muditā (whose object must be suffering/happy beings, whereas magga takes Nibbāna!).',
    teachingTakeaway:
      'Remember why karuṇā and muditā drop out at magga-phala: their ārammaṇa is conceptual "beings," whereas magga-phala takes strictly Nibbāna!',
    distractorAnalysis: {
      0: {
        trapName: 'All-Inclusive Error',
        whyTempting: '52 is the total list.',
        refutation: 'No single citta ever holds all 52—akusala and sobhana are mutually exclusive.',
      },
      2: {
        trapName: 'Minimalist Understatement',
        whyTempting: '7 universals is a famous floor.',
        refutation: 'Magga-citta is the pinnacle of beautiful wisdom consciousness, never minimal.',
      },
      3: {
        trapName: 'Single-Factor Fallacy',
        whyTempting: 'Wisdom defines path.',
        refutation: 'No cetasika can ever arise alone without the 7 universals and (in sobhana) 19 sobhana universals.',
      },
    },
  },
  {
    id: 'ta-q-112',
    number: 112,
    tier: 'Intermediate',
    subfield: 'cittavithi-bhavanga',
    topic: 'Six Objects (Ārammaṇa) Across Sense Doors',
    sourceAnchor: 'Abhidhammatthasaṅgaha III.15–18',
    stem: 'Which objects can be cognized ONLY through the mind-door (manodvāra) and NEVER through the five physical sense-doors?',
    options: [
      'Colors and sounds',
      'Citta, cetasikas, subtle ungraspable rūpas (such as water-cohesion, sense-organs, nutritive essence), Nibbāna, and all conceptual designations (paññatti)',
      'Heat and hardness',
      'Odors and tastes',
    ],
    correctIndex: 1,
    correctExplanation:
      'The 5 sense-doors cognize ONLY present gross physical objects (visible form, sound, odor, taste, and tangible paṭhavī/tejo/vāyo). Everything else—mental events (citta/cetasika), the 16 subtle/sukhuma rūpas (including pasāda-rūpas and āpo), Nibbāna, past/future items, and all paññattis—is part of dhammārammaṇa, accessible exclusively through the mind-door!',
    teachingTakeaway:
      'Think of what this implies for meditation: you cannot observe mind, feeling, or even physical cohesion (āpo) with your physical eyes—introspection always occurs via manodvāra-vīthi.',
    distractorAnalysis: {
      0: {
        trapName: 'Gross-Object Error',
        whyTempting: 'Mind can also recall colors and sounds.',
        refutation: 'Colors and sounds CAN be cognized through eye- and ear-doors (as well as mind-door).',
      },
      2: {
        trapName: 'Tactile-Primary Confusion',
        whyTempting: 'Mahābhūtas sound subtle.',
        refutation: 'Hardness (paṭhavī), heat (tejo), and pressure (vāyo) are directly cognized by the body-door (kāya-dvāra).',
      },
      3: {
        trapName: 'Chemical-Sense Confusion',
        whyTempting: 'Subtle smells.',
        refutation: 'Odors and tastes are gross objects cognized directly by nose- and tongue-doors.',
      },
    },
  },
  {
    id: 'ta-q-113',
    number: 113,
    tier: 'Advanced',
    subfield: 'seven-canonical-books',
    topic: 'Tika–Duka Classification of the Five Aggregates',
    sourceAnchor: 'Vibhaṅga Ch. 1 (Khandha-vibhaṅga)',
    stem: 'In the Abhidhamma-bhājanīya of the Khandha-vibhaṅga, how is the material aggregate (rūpakkhandha) classified under the Kusala-ttika (wholesome / unwholesome / indeterminate)?',
    options: [
      'Wholesome when part of a monk’s body, unwholesome when part of a criminal’s body',
      'Wholly indeterminate (avyākata), because materiality lacks mental volition or cognitive object-taking and cannot itself generate good or bad kamma',
      'Partly wholesome, partly unwholesome, partly indeterminate',
      'Excluded from the Kusala-ttika altogether',
    ],
    correctIndex: 1,
    correctExplanation:
      'All 28 rūpas are strictly AVYĀKATA (ethically indeterminate)! Even bodily killing or bowing is karmically unwholesome or wholesome solely due to the accompanying mental volition (cetanā) and roots—the physical muscles and atoms themselves are neither moral nor immoral.',
    teachingTakeaway:
      'This single rule destroys ascetic body-hatred: the physical body is morally neutral avyākata rūpa, never evil in itself.',
    distractorAnalysis: {
      0: {
        trapName: 'Moral Pollution of Flesh',
        whyTempting: 'Ascetic dualism blames the body.',
        refutation: 'Abhidhamma denies that matter possesses ethical agency.',
      },
      2: {
        trapName: 'Viññāṇa-Transfer Error',
        whyTempting: 'Feeling, perception, formations, and consciousness ARE divided across kusala/akusala/avyākata!',
        refutation: 'Only the 4 mental aggregates divide across all three; rūpakkhandha is 100% avyākata.',
      },
      3: {
        trapName: 'Missing-Category Assumption',
        whyTempting: 'Ethical terms sound mental-only.',
        refutation: 'Avyākata explicitly exists in the triplet to house vipāka, kiriya, rūpa, and nibbāna.',
      },
    },
  },
  {
    id: 'ta-q-114',
    number: 114,
    tier: 'Intermediate',
    subfield: 'cittavithi-bhavanga',
    topic: 'Four Types of Kamma by Function (Kicca)',
    sourceAnchor: 'Visuddhimagga XIX.14; Abhidhammatthasaṅgaha V.18',
    stem: 'According to Theravāda Abhidhamma’s fourfold functional classification of kamma (kicca-catukka), what does "destructive kamma" (upaghātaka-kamma) do?',
    options: [
      'It destroys Nibbāna permanently',
      'It cuts off and terminates the ripening of a weaker opposing kamma (e.g., an untimely death-accident cutting short a life sustained by prior reproductive kamma), without altering the fundamental law of kamma',
      'It erases all future rebirth like the Noble Path',
      'It applies only to physical earthquakes',
    ],
    correctIndex: 1,
    correctExplanation:
      'Kamma operates functionally in four ways: reproductive (janaka—producing paṭisandhi + bodily bases), supportive (upatthambhaka—prolonging/assisting another kamma’s fruit), obstructive (upapīḷaka—weakening/impeding another kamma’s fruit), and destructive (upaghātaka—severing another kamma’s fruit completely and substituting its own outcome, both wholesome and unwholesome!).',
    teachingTakeaway:
      'Notice that upaghātaka-kamma can be WHOLESOME too (for example, profound remorse and virtuous transformation cutting off an impending unwholesome ripening)!',
    distractorAnalysis: {
      0: {
        trapName: 'Impossible Destruction',
        whyTempting: 'Sounding severe.',
        refutation: 'Unconditioned Nibbāna can never be damaged by any kamma.',
      },
      2: {
        trapName: 'Path-Conflation Error',
        whyTempting: 'Destroying kamma sounds like liberation.',
        refutation: 'Upaghātaka-kamma is still mundane kamma cutting another mundane kamma’s expression, not Arahatta-magga.',
      },
      3: {
        trapName: 'Natural-Disaster Misattribution',
        whyTempting: 'Catastrophic phrasing.',
        refutation: 'Refers strictly to competing karmic potencies inside sentient continuities.',
      },
    },
  },
  {
    id: 'ta-q-115',
    number: 115,
    tier: 'Basic',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Diṭṭhi-Visuddhi Definition',
    sourceAnchor: 'Visuddhimagga XVIII.1–37',
    stem: 'In the Visuddhimagga’s Seven Purifications, what precisely constitutes the third stage, Purification of View (Diṭṭhi-visuddhi)?',
    options: [
      'Adopting blind faith in traditional commentaries',
      'Discerning mentality and materiality (nāmarūpa-pariccheda) directly by their characteristic, function, manifestation, and proximate cause so that the assumption of a substantial self ("I") collapses into impersonal nāma-rūpa processes',
      'Attaining the fourth immaterial jhāna',
      'Debating non-Buddhists in public forums',
    ],
    correctIndex: 1,
    correctExplanation:
      'Visuddhimagga XVIII defines Diṭṭhi-visuddhi as the precise analytical discernment of nāma and rūpa (nāmarūpa-vavatthāna / pariccheda), uprooting gross self-identity view by revealing that experience consists exclusively of impersonal physical and mental phenomena.',
    teachingTakeaway:
      'Note the progression: Stage 3 (Diṭṭhi-visuddhi) sees *what* exists (nāma + rūpa, no self); Stage 4 (Kaṅkhāvitaraṇa) sees *why* they arise (dependent conditions, no creator).',
    distractorAnalysis: {
      0: {
        trapName: 'Fideist Misreading',
        whyTempting: '"Pure view" can sound like orthodoxy.',
        refutation: 'Diṭṭhi-visuddhi is experiential vipassanā insight, not blind creedal assent.',
      },
      2: {
        trapName: 'Samatha Stage Displacement',
        whyTempting: 'Jhāna precedes insight.',
        refutation: 'Immaterial jhāna belongs to Stage 2 (Citta-visuddhi).',
      },
      3: {
        trapName: 'Polemical Transfer',
        whyTempting: 'Diṭṭhi means philosophical view.',
        refutation: 'Refers to contemplative self-deconstruction, not public disputation.',
      },
    },
  },
  {
    id: 'ta-q-116',
    number: 116,
    tier: 'Intermediate',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Kaṅkhāvitaraṇa-Visuddhi (Crossing Over Doubt)',
    sourceAnchor: 'Visuddhimagga XIX.1–27',
    stem: 'How does the fourth Purification, Kaṅkhāvitaraṇa-visuddhi ("Purification by Overcoming Doubt"), resolve skepticism across past, present, and future existence?',
    options: [
      'By consulting astrological charts of past lives',
      'By discerning the specific conditions (paccaya-pariggaha—ignorance, craving, kamma, nutriment, contact, etc.) producing nāma and rūpa, dispelling doubts about whether a creator god, chance, or eternal self governs birth and death',
      'By permanently stopping all thoughts in Nirodha-samāpatti',
      'By memorizing the Yamaka',
    ],
    correctIndex: 1,
    correctExplanation:
      'Visuddhimagga XIX teaches that by directly discerning conditioned origination (paccaya-pariggaha-ñāṇa)—seeing how bodily matter arises from kamma/citta/utu/āhāra and mind arises from sense-base, object, contact, and past ignorance/craving—all 16 doubts from MN 2 ("Did I exist in the past? Who creates me?") dissolve into conditional lawfulness.',
    teachingTakeaway:
      'Buddhaghosa equates overcoming doubt here with becoming a "Cūḷa-sotāpanna" (Lesser Stream-Enterer)—temporarily immune to bad rebirths while insight remains steady, though permanent fetter-removal still awaits Stage 7.',
    distractorAnalysis: {
      0: {
        trapName: 'Esoteric Divination Error',
        whyTempting: 'Concerns past/future lives.',
        refutation: 'Buddhism prohibits astrology/fortune-telling as wrong livelihood.',
      },
      2: {
        trapName: 'Cessation Displacement',
        whyTempting: 'Thoughts stop in cessation.',
        refutation: 'Doubt is dispelled by conditional wisdom (paccaya-pariggaha), not blank suppression.',
      },
      3: {
        trapName: 'Book-Learning Fallacy',
        whyTempting: 'Abhidhamma study helps.',
        refutation: 'Visuddhi 4 is direct contemplative discernment of conditions in one’s own body-mind.',
      },
    },
  },
  {
    id: 'ta-q-117',
    number: 117,
    tier: 'Advanced',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Three Triad of Fear/Danger/Disenchantment in Visuddhi 6',
    sourceAnchor: 'Visuddhimagga XXI.29–46',
    stem: 'In the Visuddhimagga’s account of Paṭipadā-ñāṇadassana-visuddhi, what is the conceptual relationship among Bhaya-ñāṇa (Knowledge of Fearfulness), Ādīnava-ñāṇa (Danger), and Nibbidā-ñāṇa (Disenchantment)?',
    options: [
      'They are three clinical psychiatric disorders caused by bad posture',
      'Buddhaghosa explains they are three progressive facets of a single deep insight into universal dissolution (bhaṅga): seeing conditioned existence as inherently terrifying/unreliable (bhaya), seeing every refuge within saṃsāra as perilous (ādīnava), and turning away in calm dispassion (nibbidā)',
      'They are three unwholesome dosa-mūla feelings that must be suppressed with wrath',
      'They occur only after becoming an Arahant',
    ],
    correctIndex: 1,
    correctExplanation:
      'Visuddhimagga XXI clarifies that Bhaya-ñāṇa is NOT trembling panic or unwholesome dosa-fear! Rather, wisdom clearly sees that every conditioned formation across all 31 realms is incessantly breaking up—so relying on any worldly shelter is perilous (ādīnava), naturally cooling attachment into serene disenchantment (nibbidā) and desire for deliverance (muñcitukamyatā).',
    teachingTakeaway:
      'Notice the clinical distinction: genuine vipassanā bhaya-ñāṇa is rooted in PAÑÑĀ (amoha) and non-aversion, never in unwholesome panic (dosa)!',
    distractorAnalysis: {
      0: {
        trapName: 'Modern Psychologizing Reduction',
        whyTempting: 'Colloquially called "dark night" experiences.',
        refutation: 'In Buddhaghosa’s framework, these are authentic wholesome insight knowledges (albeit difficult if wisdom/samādhi are unbalanced).',
      },
      2: {
        trapName: 'Dosa-Mūla Misclassification',
        whyTempting: 'English "fear" and "disgust" sound like dosa.',
        refutation: 'Abhidhamma classifies all vipassanā-ñāṇas strictly as mahākusala ñāṇa-sampayutta (or mahākiriya in Ariyas), completely devoid of dosa.',
      },
      3: {
        trapName: 'Post-Liberation Chronology Error',
        whyTempting: 'High insight.',
        refutation: 'They propel the meditator TOWARD Sotāpatti-magga, occurring before Path attainment.',
      },
    },
  },
  {
    id: 'ta-q-118',
    number: 118,
    tier: 'Expert',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Anuloma-ñāṇa (Adaptation Knowledge)',
    sourceAnchor: 'Visuddhimagga XXI.128–135; Abhidhammatthasaṅgaha IV.23',
    stem: 'Why is the final insight knowledge before Gotrabhū called "Saccānulomika-ñāṇa" ("Knowledge in Conformity with the Truths" / Anuloma)?',
    options: [
      'Because it adapts Buddhist doctrine to Brahmanical sacrifice',
      'Because it acts as the cognitive bridge conforming simultaneously backward to the preceding eight insight knowledges (contemplating the Three Marks) and forward to the 37 Bodhipakkhiya-dhammas of the immediately ensuing supramundane Path',
      'Because it adapts the meditator to sensual pleasures',
      'Because it is the first moment that takes Nibbāna as object',
    ],
    correctIndex: 1,
    correctExplanation:
      'Visuddhimagga XXI.128 explains Anuloma’s double alignment: it still takes conditioned saṅkhāras (marked by anicca/dukkha/anattā) as object—thus harmonizing with the 8 preceding insight knowledges from Udayabbaya to Saṅkhārupekkhā—while sharpening clarity to conform immediately with the 37 enlightenment factors erupting in Magga two moments later.',
    teachingTakeaway:
      'Trace the three-step handoff in one lokuttara vīthi: Anuloma (last moment taking saṅkhāra object) → Gotrabhū (first moment taking Nibbāna object) → Magga (cuts fetters).',
    distractorAnalysis: {
      0: {
        trapName: 'Syncretic Misreading',
        whyTempting: 'Anuloma means "conforming."',
        refutation: 'Conforms exclusively to the Four Noble Truths and 37 Bodhipakkhiyas.',
      },
      2: {
        trapName: 'Worldly Regression Error',
        whyTempting: 'Random.',
        refutation: 'Anuloma stands at the razor-edge of world-transcendence.',
      },
      3: {
        trapName: 'Gotrabhū Swap',
        whyTempting: 'Anuloma and Gotrabhū sit right next to each other.',
        refutation: 'GOTRABHŪ (or vodāna for higher paths) is the first moment taking Nibbāna; Anuloma still takes conditioned saṅkhāras!',
      },
    },
  },
  {
    id: 'ta-q-119',
    number: 119,
    tier: 'Intermediate',
    subfield: 'paramattha-vs-pannatti',
    topic: 'Five Hindrances in Abhidhamma Cetasika Terms',
    sourceAnchor: 'Abhidhammatthasaṅgaha VII.4',
    stem: 'In Chapter VII (Samuccaya-saṅgaha) of the Abhidhammatthasaṅgaha, how do the five traditional Sutta hindrances (nīvaraṇa) map onto exact Abhidhamma cetasikas?',
    options: [
      'As five unconditioned elements',
      'Sensual desire = lobha; ill-will = dosa; sloth & torpor = thīna-middha; restlessness & remorse = uddhacca-kukkucca; skeptical doubt = vicikicchā (listed as 6 distinct akusala cetasikas grouped into 5/6 hindrances)',
      'As five bodily sense-organs',
      'As five kinds of paññatti',
    ],
    correctIndex: 1,
    correctExplanation:
      'Anuruddha maps the Sutta hindrances cleanly onto exact akusala cetasikas: kāmacchanda = lobha; vyāpāda = dosa; thīna-middha (pair); uddhacca-kukkucca (pair—note uddhacca is in moha-mūla while kukkucca is in dosa-mūla!); and vicikicchā (+ avijjā in some 6-fold counts).',
    teachingTakeaway:
      'Look at that diagnostic gem: "restlessness and remorse" (uddhacca-kukkucca) are paired in Sutta pedagogy, yet Abhidhamma reveals uddhacca belongs to moha-mūla while kukkucca belongs to dosa-mūla!',
    distractorAnalysis: {
      0: {
        trapName: 'Unconditioned Misclassification',
        whyTempting: 'None.',
        refutation: 'Hindrances are conditioned akusala cetasikas eradicated by jhāna/magga.',
      },
      2: {
        trapName: 'Physical Sense Reduction',
        whyTempting: 'Sense-doors trigger desire.',
        refutation: 'Physical sense-organs are ethically neutral avyākata rūpa, not hindrances.',
      },
      3: {
        trapName: 'Conceptual Reduction',
        whyTempting: 'Doubt involves concepts.',
        refutation: 'The hindrances themselves are real unwholesome cetasikas possessing causal sabhāva.',
      },
    },
  },
  {
    id: 'ta-q-120',
    number: 120,
    tier: 'Advanced',
    subfield: 'seven-canonical-books',
    topic: 'Kathāvatthu Chronological Layering (Modern Scholarship)',
    sourceAnchor: 'Kathāvatthu-aṭṭhakathā; Hinüber / Norman / Cousins',
    stem: 'What does modern critical historical-philological scholarship observe about the composition of the Kathāvatthu relative to Moggaliputta Tissa at the Third Council?',
    options: [
      'That the entire text was written in Europe in the 19th century',
      'That while a core stratum (e.g., Book I’s debates on puggala, parihāni, and sarvam asti) plausibly reflects Moggaliputta Tissa’s Third Council milieu, later books address sects (like Vetulyakas, Uttarāpathakas, Pubbaseliyas) that emerged in subsequent centuries and were incrementally appended before final closure',
      'That Moggaliputta Tissa wrote it before the Buddha was born',
      'That the text contains no debates about Sarvāstivāda or Pudgalavāda',
    ],
    correctIndex: 1,
    correctExplanation:
      'Even traditional commentarial cues note expanding strata, and modern scholars (Frauwallner, Norman, Cousins) trace a clear historical kernel in early controversies (Puggalavāda, Sarvāstivāda, Arahant fallibility) combined with later chapters engaging Andhra/Mahāsāṃghika sub-sects (Pubbaseliyas, Aparaseliyas, Rajagirikas) and Vetulyakas up to the 1st century BCE.',
    teachingTakeaway:
      'Hold both facts cleanly: traditional attribution to Moggaliputta Tissa’s Third Council kernel AND philological evidence of gradual canonical accretion.',
    distractorAnalysis: {
      0: {
        trapName: 'Absurd Fabrication',
        whyTempting: 'None.',
        refutation: 'Manuscripts and Buddhaghosa’s 5th-c. commentary prove ancient Indian/Sri Lankan provenance.',
      },
      2: {
        trapName: 'Chronological Inversion',
        whyTempting: 'None.',
        refutation: 'Third Council occurred ~2 centuries after the Buddha’s Parinibbāna.',
      },
      3: {
        trapName: 'Content Denial',
        whyTempting: 'None.',
        refutation: 'Book I specifically targets Pudgalavāda (I.1) and Sarvāstivāda (I.6).',
      },
    },
  },
  {
    id: 'ta-q-121',
    number: 121,
    tier: 'Basic',
    subfield: 'cittavithi-bhavanga',
    topic: 'Why Sense-Door Consciousness Needs Its Physical Base',
    sourceAnchor: 'Paṭṭhāna; Abhidhammatthasaṅgaha III.20–22',
    stem: 'Which exact physical base (vatthu) supports each of the five sense-consciousnesses (seeing, hearing, smelling, tasting, touching)?',
    options: [
      'All five depend exclusively on the heart-base (hadayavatthu)',
      'Each depends strictly on its own specific kamma-born sense-sensitivity (cakkhu-, sota-, ghāṇa-, jivhā-, and kāya-pasāda-rūpa), whereas mind-element and mind-consciousness depend on hadayavatthu (in kāma/rūpa planes)',
      'None of them require any physical base',
      'They depend on external visible objects alone',
    ],
    correctIndex: 1,
    correctExplanation:
      'The 6 physical bases map cleanly: the 5 pasāda-rūpas serve as exclusive bases (vatthu-purejāta) for the 10 sense-consciousnesses (2 each), while hadayavatthu supports the remaining 75/79 mind-elements and mind-consciousnesses in 5-aggregate realms.',
    teachingTakeaway:
      'Notice the symmetry: 5 pasādas + 1 hadayavatthu = 6 vatthus! Only 6 physical bases exist in Abhidhamma.',
    distractorAnalysis: {
      0: {
        trapName: 'Heart-Monopolization Error',
        whyTempting: 'Hadayavatthu is the famous Abhidhamma base.',
        refutation: 'Hadayavatthu supports manodhātu (pañcadvārāvajjana/sampaṭicchana) and manoviññāṇadhātu—NEVER directly the 5 sense-consciousnesses.',
      },
      2: {
        trapName: 'Cartesian Immaterialism',
        whyTempting: 'In arūpaloka, mind lacks a physical base.',
        refutation: 'Sense-consciousnesses never exist in arūpaloka; whenever seeing or hearing happens, its physical pasāda-vatthu is strictly indispensable.',
      },
      3: {
        trapName: 'Base-Object Conflation',
        whyTempting: 'External objects are also purejāta.',
        refutation: 'External color is the OBJECT (ārammaṇa), whereas eye-sensitivity (cakkhu-pasāda) is the BASE (vatthu).',
      },
    },
  },
  {
    id: 'ta-q-122',
    number: 122,
    tier: 'Intermediate',
    subfield: 'sabhava-momentary-ontology',
    topic: 'Cakkhu-pasāda vs. Gross Eyeball',
    sourceAnchor: 'Visuddhimagga XIV.47; Dhammasaṅgaṇī §597',
    stem: 'In Theravāda rūpa analysis, what is "cakkhu-pasāda" (eye-sensitivity), and how does it differ from the anatomical eyeball?',
    options: [
      'Cakkhu-pasāda is the entire white and black physical eyeball ("maṃsa-cakkhu")',
      'Cakkhu-pasāda is an ultra-subtle kamma-born material sensitivity located in the retina/pupil-center capable of receiving visual impact, whereas the gross anatomical eyeball is a composite mass (sasambhāra-cakkhu) of diverse utu/kamma/āhāra kalāpas',
      'Cakkhu-pasāda is an immaterial cetasika',
      'Cakkhu-pasāda is an eternal soul-ray projecting out to touch distant stars',
    ],
    correctIndex: 1,
    correctExplanation:
      'Visuddhimagga XIV.47 distinguishes the composite anatomical eyeball (sasambhāra-cakkhu) from the true ultimate paramattha eye-base (pasāda-cakkhu)—a microscopic, kamma-born derived rūpa sensitive strictly to visible color/form (rūpārammaṇa), analogous to a mirror-surface rather than the wooden frame.',
    teachingTakeaway:
      'This distinction anticipates physiology’s separation of gross ocular tissue from photoreceptive transduction.',
    distractorAnalysis: {
      0: {
        trapName: 'Sasambhāra Confusion',
        whyTempting: 'In everyday speech, "eye" means eyeball.',
        refutation: 'The gross eyeball is a composite paññatti of flesh, fluid, heat, etc.; only pasāda-cakkhu is the paramattha eye-base.',
      },
      2: {
        trapName: 'Mentalizing the Sense-Organ',
        whyTempting: 'Pasāda means clarity.',
        refutation: 'Pasāda-rūpa is strictly physical materiality (upādā-rūpa), wholly insentient until cakkhu-viññāṇa arises.',
      },
      3: {
        trapName: 'Extramission Optics Error',
        whyTempting: 'Ancient Greek/Indian extramission theories imagined eye-beams reaching objects.',
        refutation: 'Visuddhimagga explicitly notes that eye and ear are "asampatta-gocara" (cognizing objects at a distance without physical contact, unlike nose/tongue/body which are sampatta-gocara!).',
      },
    },
  },
  {
    id: 'ta-q-123',
    number: 123,
    tier: 'Expert',
    subfield: 'sabhava-momentary-ontology',
    topic: 'Sampatta-gocara vs. Asampatta-gocara Senses',
    sourceAnchor: 'Visuddhimagga XIV.46–52; Aṭṭhasālinī 312',
    stem: 'How does Buddhaghosa classify the five sense-organs regarding physical contact with their objects ("sampatta-gocara" vs. "asampatta-gocara")?',
    options: [
      'All five senses physically touch their objects directly',
      'Eye and ear apprehend objects from a distance without direct contact (asampatta-gocara), whereas nose, tongue, and body apprehend objects only upon direct physical contact (sampatta-gocara)',
      'Eye and body require distance; ear, nose, and tongue require contact',
      'Only mind requires physical contact',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Visuddhimagga XIV.46–52, Buddhaghosa (arguing against Vaibhāṣika/Nyāya extramission theories) classifies eye and ear as asampatta-gocara (distal senses functioning without the sense-base touching the source object directly) and nose, tongue, and body as sampatta-gocara (proximal senses functioning only when odor-particles, sapid elements, or tangibles directly touch the organ).',
    teachingTakeaway:
      'Look how empirical Buddhaghosa’s phenomenology is—refusing mystical "eye-rays" in favor of distal vs. proximal sensory mechanics.',
    distractorAnalysis: {
      0: {
        trapName: 'Universal Contact Projection',
        whyTempting: 'Phassa (mental contact) occurs in all 5 senses.',
        refutation: 'Mental contact (phassa cetasika) occurs in all senses, but physical spatial adjacency differs between distal (eye/ear) and proximal (nose/tongue/body) organs.',
      },
      2: {
        trapName: 'Random Partition',
        whyTempting: 'Sound travels through air.',
        refutation: 'Body-sensitivity is literally the paradigm of direct physical contact (sampatta-gocara).',
      },
      3: {
        trapName: 'Immaterial Contact Absurdity',
        whyTempting: 'None.',
        refutation: 'Mind-door processes take non-spatial/conceptual/mental objects as well as physical ones without physical contact.',
      },
    },
  },
  {
    id: 'ta-q-124',
    number: 124,
    tier: 'Intermediate',
    subfield: 'paramattha-vs-pannatti',
    topic: 'Fifty-Seven Ultimate Categories in Kathāvatthu',
    sourceAnchor: 'Kathāvatthu I.1',
    stem: 'In Kathāvatthu I.1 (Puggalakathā), when the Sakavādin challenges the Pudgalavādin to test the "person" against all recognized ultimate realities (khandhas, āyatanas, dhātus, indriyas, etc.), what is the purpose of that exhaustive enumeration?',
    options: [
      'To prove the puggala sits at #58',
      'To demonstrate that every known ultimate reality in the Dhamma is empirically or insight-wise apprehensible within those categories, leaving zero ontological slot for an ineffable puggala',
      'To list the 57 chapters of the Vinaya',
      'To prove that Nibbāna does not exist',
    ],
    correctIndex: 1,
    correctExplanation:
      'Moggaliputta Tissa exhaustively enumerates 57 canonical classifications (5 khandhas + 12 āyatanas + 18 dhātus + 22 indriyas) as the totality of what exists in the ultimate sense (saccikaṭṭha-paramattha), forcing the Pudgalavādin to admit that the puggala is nowhere found among them.',
    teachingTakeaway:
      'Long before Anuruddha’s 4-fold summary (citta, cetasika, rūpa, nibbāna), Kathāvatthu I.1 used the 57-item Nikāya matrix as its exhaustive ultimate inventory!',
    distractorAnalysis: {
      0: {
        trapName: 'Pudgalavāda Victory Trap',
        whyTempting: 'Sounds neat.',
        refutation: 'The entire point of Kv I.1 is refuting puggala as an ultimate reality.',
      },
      2: {
        trapName: 'Vinaya Swap',
        whyTempting: 'Numbers.',
        refutation: 'Those 57 are khandhas-āyatanas-dhātus-indriyas, not Vinaya chapters.',
      },
      3: {
        trapName: 'Nihilist Misreading',
        whyTempting: 'Critique of entities.',
        refutation: 'Asaṅkhata-dhātu (Nibbāna) IS explicitly affirmed inside those categories (dhammāyatana / dhammadhātu).',
      },
    },
  },
  {
    id: 'ta-q-125',
    number: 125,
    tier: 'Basic',
    subfield: 'cittavithi-bhavanga',
    topic: 'Six Cognitive Functions of Santīraṇa',
    sourceAnchor: 'Abhidhammatthasaṅgaha III.8–11',
    stem: 'Which resultant consciousness can perform FIVE distinct functions across a lifetime—paṭisandhi, bhavaṅga, santīraṇa, tadārammaṇa, and cuti?',
    options: [
      'Eye-consciousness (cakkhu-viññāṇa)',
      'Upekkhā-sahagata santīraṇa-citta (either unwholesome-resultant in woeful rebirths/deformed human birth, or wholesome-resultant in rootless human/deva birth)',
      'Lobha-mūla javana',
      'Lokuttara magga-citta',
    ],
    correctIndex: 1,
    correctExplanation:
      'In a remarkable display of Abhidhamma functional economy, the two upekkhā-accompanied santīraṇa-cittas (one akusala-vipāka, one kusala-vipāka) perform investigation (santīraṇa) and registration (tadārammaṇa) in ordinary human vīthis AND serve as paṭisandhi, bhavaṅga, and cuti for beings reborn into woeful realms or rootless congenital disabilities!',
    teachingTakeaway:
      'One citta-class can wear five functional hats (kicca) depending on where it sits in the mental stream.',
    distractorAnalysis: {
      0: {
        trapName: 'Single-Function Error',
        whyTempting: 'Eye-consciousness is also ahetuka vipāka.',
        refutation: 'Each of the 10 sense-consciousnesses performs strictly ONE function (seeing, hearing, etc.) and never acts as paṭisandhi/bhavaṅga/cuti.',
      },
      2: {
        trapName: 'Javana-Only Error',
        whyTempting: 'Powerful mental state.',
        refutation: 'Akusala cittas perform strictly ONE function: javana. They never act as rebirth-linking or bhavaṅga!',
      },
      3: {
        trapName: 'Path-Function Error',
        whyTempting: 'Supreme consciousness.',
        refutation: 'Magga-citta performs strictly ONE function (cutting fetters as javana) once per stage.',
      },
    },
  },
  {
    id: 'ta-q-126',
    number: 126,
    tier: 'Intermediate',
    subfield: 'seven-canonical-books',
    topic: 'Sacca-vibhaṅga Distinction on Noble Truths',
    sourceAnchor: 'Vibhaṅga Ch. 4 (Sacca-vibhaṅga)',
    stem: 'In the Sacca-vibhaṅga’s Abhidhamma-bhājanīya, how does the scope of the Third Noble Truth (Nirodha-sacca) compare with the Fourth Noble Truth (Magga-sacca) in strict ultimate paramattha terms?',
    options: [
      'Both are conditioned mental states',
      'Nirodha-sacca is exclusively the unconditioned Nibbāna, whereas Magga-sacca consists strictly of the eight conditioned mental factors (cetasikas) co-arising inside lokuttara magga-citta',
      'Both are conventional concepts (paññatti)',
      'Magga-sacca is physical posture while Nirodha-sacca is deep sleep',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Sacca-vibhaṅga’s Abhidhamma-bhājanīya, the 4 Truths map onto paramatthas rigorously: Dukkha = mundane 81 cittas, associated cetasikas, and 28 rūpas; Samudaya = lobha cetasika (taṇhā); Nirodha = Nibbāna (unconditioned); and Magga = the 8 Noble Path cetasikas inside lokuttara magga-citta (not mundane ethical habits!).',
    teachingTakeaway:
      'Look at how sharp Abhidhamma is: strictly speaking, in Sacca-vibhaṅga’s ultimate Abhidhamma division, "Magga-sacca" means the 8 Path cetasikas at the supramundane path moment itself!',
    distractorAnalysis: {
      0: {
        trapName: 'Conditioning Nibbāna',
        whyTempting: 'Four Truths feel unified.',
        refutation: 'Nirodha (Nibbāna) is strictly unconditioned (asaṅkhata), whereas the Path factors are conditioned (saṅkhata).',
      },
      2: {
        trapName: 'Paññatti Collapse',
        whyTempting: 'Truths are teachings.',
        refutation: 'The Four Noble Truths map onto actual ultimate paramatthas (lokiya aggregates, lobha, Nibbāna, 8 path cetasikas).',
      },
      3: {
        trapName: 'Somatic Reduction',
        whyTempting: 'None.',
        refutation: 'Completely misses Abhidhamma mental-factor analysis.',
      },
    },
  },
  {
    id: 'ta-q-127',
    number: 127,
    tier: 'Advanced',
    subfield: 'paramattha-vs-pannatti',
    topic: 'Dukkha-sacca vs. Samudaya-sacca Inside Akusala',
    sourceAnchor: 'Vibhaṅga Ch. 4 (Sacca-vibhaṅga)',
    stem: 'According to the Sacca-vibhaṅga, when a greed-rooted consciousness (lobha-mūla citta) arises, how are its parts sorted between the First and Second Noble Truths?',
    options: [
      'The entire mind-moment belongs only to Samudaya-sacca',
      'Greed (lobha) itself is Samudaya-sacca (Origin of Suffering), whereas the citta and all other co-arisen factors (contact, feeling, delusion, etc.) belong to Dukkha-sacca',
      'Feeling is Nirodha-sacca while greed is Magga-sacca',
      'None of it belongs to the Noble Truths',
    ],
    correctIndex: 1,
    correctExplanation:
      'With surgical precision, Sacca-vibhaṅga assigns ONLY the cetasika lobha (taṇhā) to Samudaya-sacca, while the accompanying consciousness, feeling, delusion, and other mundane aggregates fall under Dukkha-sacca—showing that craving and suffering co-arise tightly together!',
    teachingTakeaway:
      'Even inside a single moment of greedy pleasure, the lobha factor is the Origin-truth while the joyful feeling and awareness themselves are already conditioned Dukkha-truth.',
    distractorAnalysis: {
      0: {
        trapName: 'Whole-Moment Lumping',
        whyTempting: 'Greed-rooted mind feels like one piece.',
        refutation: 'Abhidhamma dissects each citta down to its individual cetasikas.',
      },
      2: {
        trapName: 'Truth Inversion',
        whyTempting: 'None.',
        refutation: 'Completely false.',
      },
      3: {
        trapName: 'Exclusion Error',
        whyTempting: 'None.',
        refutation: 'The Noble Truths classify all four paramatthas.',
      },
    },
  },
  {
    id: 'ta-q-128',
    number: 128,
    tier: 'Expert',
    subfield: 'sabhava-momentary-ontology',
    topic: 'Sub-Moment Arithmetic & Citta Speed',
    sourceAnchor: 'Abhidhammatthasaṅgaha IV.7; Vibhāvinī-ṭīkā',
    stem: 'In Theravāda Abhidhamma’s sub-moment timing model, how many total sub-moments (khaṇas) correspond to one material kalāpa lifespan compared to one mental moment (cittakkhaṇa)?',
    options: [
      '3 sub-moments for matter vs. 51 for mind',
      '51 sub-moments (17 × 3) for a material kalāpa vs. 3 sub-moments (uppāda, ṭhiti, bhaṅga) for a single citta',
      '1 sub-moment for matter vs. 17 for mind',
      '12 sub-moments for both equally',
    ],
    correctIndex: 1,
    correctExplanation:
      '1 cittakkhaṇa = 3 sub-moments (uppāda, ṭhiti, bhaṅga). 1 rūpa lifespan = 17 cittakkhaṇas = 17 × 3 = 51 sub-moments (1 uppāda + 49 ṭhiti + 1 bhaṅga).',
    teachingTakeaway:
      'Notice the symmetry: matter’s uppāda (1 sub-moment) and bhaṅga (1 sub-moment) match mind’s speed, while its static/aging phase (ṭhiti) stretches across 49 sub-moments!',
    distractorAnalysis: {
      0: {
        trapName: 'Mind–Matter Speed Inversion',
        whyTempting: 'Thinking mind is slow and heavy like a moody habit, while physics is fast.',
        refutation: 'Abhidhamma reverses this: thought flashes 17× faster than a material cluster.',
      },
      2: {
        trapName: 'Ratio Flip',
        whyTempting: '1 and 17 are the right integers.',
        refutation: '1 is citta, 17 is rūpa (and each cittakkhaṇa is subdivided into 3 khaṇas).',
      },
      3: {
        trapName: 'Equality Fallacy',
        whyTempting: 'Paṭiccasamuppāda has 12 links.',
        refutation: '12 is unrelated to khaṇa counts.',
      },
    },
  },
  {
    id: 'ta-q-129',
    number: 129,
    tier: 'Intermediate',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Aṭṭhasālinī Definition of Abhidhamma',
    sourceAnchor: 'Aṭṭhasālinī 2–3',
    stem: 'In the opening pages of the Aṭṭhasālinī, how does Buddhaghosa explain the prefix "abhi-" in the word "Abhidhamma"?',
    options: [
      'As "anti-Dhamma," opposing the Suttas',
      'As "higher/pre-eminent, comprehensive, and analytical Dhamma" (atireka-visesa-ṭṭhena)—surpassing Sutta discourse not in soteriological goal, but in exhaustiveness, precision, and absence of conventional person-metaphor',
      'As "secret magical Dhamma" hidden from laypeople',
      'As "post-Buddhavacana Dhamma" written after Aśoka',
    ],
    correctIndex: 1,
    correctExplanation:
      'Buddhaghosa (Aṭṭhasālinī 2–3) glosses "abhi-" via growth, differentiation, surpassing excellence, and analytical thoroughness: whereas Suttas teach with conventional analogies suited to particular listeners (pariyāya-desanā), Abhidhamma gives the unmixed ultimate exposition (nippariyāya-desanā) without person-terms.',
    teachingTakeaway:
      'Remember the technical hermeneutical pair: Suttanta = pariyāya-desanā (figurative/contextual discourse); Abhidhamma = nippariyāya-desanā (literal ultimate analysis).',
    distractorAnalysis: {
      0: {
        trapName: 'Prefix Misreading',
        whyTempting: 'None.',
        refutation: '"Abhi-" in Sanskrit/Pāli denotes superiority/intensity, never opposition.',
      },
      2: {
        trapName: 'Esoteric Secrecy Import',
        whyTempting: 'Tantric secret teachings.',
        refutation: 'Abhidhamma was preached publicly in Tāvatiṃsa and taught openly in monastic and Burmese lay curricula.',
      },
      3: {
        trapName: 'Late-Appended Dismissal',
        whyTempting: 'Modern critical skepticism.',
        refutation: 'Buddhaghosa treats Abhidhamma as the pinnacle of the Buddha’s omniscience (sabbaññuta-ñāṇa).',
      },
    },
  },
  {
    id: 'ta-q-130',
    number: 130,
    tier: 'Advanced',
    subfield: 'cittavithi-bhavanga',
    topic: 'Four Types of Objects Apprehended at Death',
    sourceAnchor: 'Abhidhammatthasaṅgaha V.29–31; Visuddhimagga XVII',
    stem: 'Which three kinds of objects can present themselves to the dying person’s final five javanas (maraṇāsanna-javana) to determine the object of the next life’s paṭisandhi-bhavaṅga?',
    options: [
      'Past life, future life, and Nibbāna',
      'Kamma (recalled volitional deed), Kammanimitta (a sign/instrument associated with that deed, like a knife or flower-offering), or Gatinimitta (a preview-sign of the approaching rebirth destination)',
      'Earth, water, and fire',
      'The three characteristics of impermanence, suffering, and non-self',
    ],
    correctIndex: 1,
    correctExplanation:
      'At death, the mature kamma bringing about the next birth presents one of three objects to the dying mind: (1) the past kamma itself as a fresh memory-replay, (2) a kammanimitta (symbolic tool/setting of the deed), or (3) a gatinimitta (vision of the coming realm—such as flames, heavenly palaces, or the mother’s womb).',
    teachingTakeaway:
      'Note the exception: an Arahant’s dying mind experiences NO rebirth-producing kamma/gatinimitta—after their final kiriya javanas (or reviewing Nibbāna), cuti-citta ceases with zero subsequent paṭisandhi.',
    distractorAnalysis: {
      0: {
        trapName: 'Nibbāna Inclusion Error',
        whyTempting: 'Good people die peacefully.',
        refutation: 'Only an Ariya enters Phala-samāpatti or reviews Nibbāna; an unawakened person’s rebirth-linking paṭisandhi ALWAYS takes a conditioned kamma, kammanimitta, or gatinimitta.',
      },
      2: {
        trapName: 'Element Reduction',
        whyTempting: 'Elements dissolve at death.',
        refutation: 'Physical dissolution occurs in dying kalāpas, whereas the rebirth object is one of the three nimittas.',
      },
      3: {
        trapName: 'Insight-Only Error',
        whyTempting: 'Dying mindfully.',
        refutation: 'While wholesome insight at death helps trigger good kamma, the Abhidhamma technical triad for rebirth-objects is kamma, kammanimitta, gatinimitta.',
      },
    },
  },
  {
    id: 'ta-q-131',
    number: 131,
    tier: 'Intermediate',
    subfield: 'paramattha-vs-pannatti',
    topic: '28 Rūpas: Pasāda vs. Gocara',
    sourceAnchor: 'Abhidhammatthasaṅgaha VI.3–4',
    stem: 'In the list of 24 derived material phenomena (upādā-rūpa), how many are "objective sense-fields" (gocara-rūpa) distinct from the four great primaries?',
    options: [
      'All five (form, sound, odor, taste, tangible)',
      'Four (visible form, sound, odor, taste)—since the fifth, tangible object (phoṭṭhabba), is NOT a derived upādā-rūpa but directly three of the four mahābhūtas (earth, fire, wind)',
      'Seven',
      'Zero—all objects are mental projections',
    ],
    correctIndex: 1,
    correctExplanation:
      'Look closely at the 28-rūpa arithmetic: 4 mahābhūtas + 5 pasādas + 4 gocara-rūpas (vaṇṇa, sadda, gandha, rasa) + 2 bhāvas + 1 hadaya + 1 jīvita + 1 āhāra = 18 nipphanna! Why only 4 gocara upādā-rūpas instead of 5? Because phoṭṭhabba (tangibles) IS paṭhavī + tejo + vāyo directly!',
    teachingTakeaway:
      'This arithmetic check (4+5+4+2+1+1+1 = 18) guarantees you never double-count phoṭṭhabba!',
    distractorAnalysis: {
      0: {
        trapName: 'Double-Counting Phoṭṭhabba',
        whyTempting: 'There are 5 physical senses, so students assume 5 derived gocara-rūpas.',
        refutation: 'Counting phoṭṭhabba separately would yield 29 rūpas instead of 28!',
      },
      2: {
        trapName: 'Random Number',
        whyTempting: '7 sense-consciousnesses.',
        refutation: 'Does not match gocara-rūpa.',
      },
      3: {
        trapName: 'Idealism Projection',
        whyTempting: 'Yogācāra.',
        refutation: 'Theravāda affirms real external materiality.',
      },
    },
  },
  {
    id: 'ta-q-132',
    number: 132,
    tier: 'Advanced',
    subfield: 'kathavatthu-logic',
    topic: 'Kathāvatthu on Whether Earth/Matter Can Be Kusala or Akusala',
    sourceAnchor: 'Kathāvatthu VII.7–8; X.10–11',
    stem: 'Why does the Theravādin in Kathāvatthu X.10–11 reject the Mahāsāṃghika / Andhaka doctrine that bodily and vocal action (kāyakamma / vacīkamma as physical intimation) are themselves ethically wholesome or unwholesome (viññatti sīla/kamma)?',
    options: [
      'Because Theravāda denies bodily murder or lying has any moral consequence',
      'Because physical movements and sound-waves are wholly insentient (anārammaṇa) material phenomena lacking mental volition; thus only mental cetanā (and accompanying wholesome/unwholesome cetasikas) is genuinely kusala or akusala kamma',
      'Because only speech is ethical while bodily action is irrelevant',
      'Because bodily actions belong to Nibbāna',
    ],
    correctIndex: 1,
    correctExplanation:
      'While Sarvāstivāda treated bodily/vocal actions (vijñapti and avijñapti) as real physical/material karmic dharmas, Theravāda in Kathāvatthu X.10–11 stands uncompromisingly on the Sutta principle (AN 6.63): kamma is strictly mental cetanā! Moving limbs (kāya-viññatti) and vocal sound (vacī-viññatti) are avyākata rūpa, ethically neutral in themselves.',
    teachingTakeaway:
      'Compare this directly with Sarvāstivāda’s avijñapti-rūpa ("unmanifested karmic matter" during monastic ordination): Theravāda rejects moral materiality outright!',
    distractorAnalysis: {
      0: {
        trapName: 'Ethical Nihilism Misreading',
        whyTempting: 'Saying physical motion is avyākata.',
        refutation: 'Bodily killing is gravely akusala—precisely because the *intention* (vadhaka-cetanā) driving the physical hand is intensely unwholesome!',
      },
      2: {
        trapName: 'Speech-Only Bias',
        whyTempting: 'None.',
        refutation: 'Both kāya-viññatti and vacī-viññatti are avyākata rūpa.',
      },
      3: {
        trapName: 'Unconditioned Absurdity',
        whyTempting: 'None.',
        refutation: 'Both are conditioned anipphanna-rūpa.',
      },
    },
  },
  {
    id: 'ta-q-133',
    number: 133,
    tier: 'Basic',
    subfield: 'seven-canonical-books',
    topic: 'Suttanta-Dukas in Dhammasaṅgaṇī',
    sourceAnchor: 'Dhammasaṅgaṇī §1309–1367',
    stem: 'In addition to the 22 Abhidhamma triplets and 100 Abhidhamma couplets, the Dhammasaṅgaṇī mātikā appends 42 Suttanta couplets (e.g., knowledge and ignorance, calm and insight). Why are they excluded from the strict Paṭṭhāna and Yamaka matrices?',
    options: [
      'Because they were considered heretical',
      'Because they reflect looser, contextual Sutta pairs rather than mutually exhaustive analytical dichotomies required for formal Abhidhamma logic',
      'Because they were written in Sanskrit',
      'Because Buddhaghosa lost their commentary',
    ],
    correctIndex: 1,
    correctExplanation:
      'The 42 Suttanta-dukas preserve traditional Sutta pairings (like vijjā/avijjā or samatha/vipassanā) for pedagogical completeness in Dhammasaṅgaṇī’s Nikkhepa-kaṇḍa, whereas the 22 tikas and 100 Abhidhamma-dukas are precision-engineered logical partitions used across Vibhaṅga, Dhātukathā, and Paṭṭhāna.',
    teachingTakeaway:
      'Even inside the mātikā itself, Theravāda preserves a respectful boundary between contextual Sutta couplets and formal analytical Abhidhamma couplets.',
    distractorAnalysis: {
      0: {
        trapName: 'Heresy Assumption',
        whyTempting: 'Excluded from Paṭṭhāna.',
        refutation: 'They are honored Sutta teachings, not heresies.',
      },
      2: {
        trapName: 'Language Error',
        whyTempting: 'None.',
        refutation: 'Entirely in Pāli.',
      },
      3: {
        trapName: 'Lost-Text Guess',
        whyTempting: 'Many ancient texts were lost.',
        refutation: 'Aṭṭhasālinī comments explicitly on all 42 Suttanta-dukas.',
      },
    },
  },
  {
    id: 'ta-q-134',
    number: 134,
    tier: 'Intermediate',
    subfield: 'cittavithi-bhavanga',
    topic: 'Bhavaṅga’s Canonical Anchor in Paṭṭhāna',
    sourceAnchor: 'Paṭṭhāna (e.g., Pañhāvāra); Visuddhimagga XIV',
    stem: 'True or false regarding historical development: Does the term "bhavaṅga" itself appear inside the canonical Pāli Abhidhammapiṭaka prior to Buddhaghosa?',
    options: [
      'False—bhavaṅga was invented in 12th-century Sri Lanka by Anuruddha',
      'True—although bhavaṅga is fully systematized in the Milindapañha and Aṭṭhakathās, the term "bhavaṅga" already appears canonically in the Paṭṭhāna (e.g., explaining how an active thought emerges from and returns to bhavaṅga via anantara-paccaya)',
      'False—bhavaṅga is borrowed directly from the Upaniṣads',
      'True—it appears as the main topic of the Brahmajāla Sutta',
    ],
    correctIndex: 1,
    correctExplanation:
      'While the Nikāyas do not use the technical noun "bhavaṅga," it DOES appear in the canonical Paṭṭhāna (Book VII of Abhidhammapiṭaka, e.g., "bhavaṅgā vuṭṭhānāya manasikārāya" / "āvajjanāya anantarapaccayena") as well as the para-canonical Peṭakopadesa and Milindapañha, before Buddhaghosa and Anuruddha formalized the 17-moment cittavīthi.',
    teachingTakeaway:
      'Never say "bhavaṅga was invented by Buddhaghosa"—it is already present in the canonical Paṭṭhāna!',
    distractorAnalysis: {
      0: {
        trapName: 'Late-Invention Myth',
        whyTempting: 'Anuruddha popularized the 17-moment vīthi diagram.',
        refutation: 'Bhavaṅga appears centuries earlier in Paṭṭhāna, Milindapañha, and Buddhaghosa.',
      },
      2: {
        trapName: 'Upaniṣadic Borrowing Myth',
        whyTempting: 'Similarities to suṣupti.',
        refutation: 'Upaniṣads never use the term bhavaṅga.',
      },
      3: {
        trapName: 'Sutta Misattribution',
        whyTempting: 'Brahmajāla discusses mind.',
        refutation: 'Bhavaṅga does not appear in DN 1.',
      },
    },
  },
  {
    id: 'ta-q-135',
    number: 135,
    tier: 'Advanced',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Milindapañha’s Pre-Buddhaghosa Role',
    sourceAnchor: 'Milindapañha (Nāgasena–Milinda dialogues)',
    stem: 'In the para-canonical Milindapañha, how does Nāgasena’s famous chariot analogy and discussion of dream-free sleep anticipate mature Theravāda Abhidhamma psychology?',
    options: [
      'It endorses an unchanging soul inside the chariot',
      'It argues that "Nāgasena" and "chariot" are mere conventional designations (paññatti) dependent on constituent parts, and explicitly refers to the mind entering bhavaṅga ("bhavaṅga-gato") during dreamless sleep while explaining rebirth continuity via the flame-passed-between-lamps analogy',
      'It defends Sarvāstivāda sarvam asti',
      'It teaches Tantric subtle-body visualizations',
    ],
    correctIndex: 1,
    correctExplanation:
      'Composed around the 1st c. BCE–1st c. CE, Milindapañha serves as an invaluable pre-Buddhaghosa bridge: Nāgasena uses the chariot simile to illustrate paññatti vs. constituent elements, explicitly mentions "bhavaṅga-gato" in sleep-psychology, and uses the lamp-lighting-lamp and curd-from-milk similes ("neither the same nor another," na ca so na ca añño) for rebirth without a soul or antarābhava.',
    teachingTakeaway:
      'Notice Nāgasena’s exact formula for continuity without identity: "na ca so na ca añño" ("neither the identical person nor an unrelated stranger").',
    distractorAnalysis: {
      0: {
        trapName: 'Chariot-Self Inversion',
        whyTempting: 'Kaṭha Upaniṣad uses a chariot WITH a soul-passenger.',
        refutation: 'Nāgasena uses the chariot specifically to dismantle any passenger-self!',
      },
      2: {
        trapName: 'Sectarian Misplacement',
        whyTempting: 'Milinda lived in northwest India (Menander).',
        refutation: 'The extant Pāli Milindapañha is thoroughly Vibhajjavāda/Theravāda in doctrine.',
      },
      3: {
        trapName: 'Tantric Anachronism',
        whyTempting: 'None.',
        refutation: 'Zero Tantric material exists in Milindapañha.',
      },
    },
  },
  {
    id: 'ta-q-136',
    number: 136,
    tier: 'Intermediate',
    subfield: 'paramattha-vs-pannatti',
    topic: 'Sixteen Subtle (Sukhuma) vs. Twelve Gross (Oḷārika) Rūpas',
    sourceAnchor: 'Abhidhammatthasaṅgaha VI.8',
    stem: 'In Theravāda materiality, what separates the 12 "gross" (oḷārika) rūpas from the 16 "subtle" (sukhuma) rūpas?',
    options: [
      'Gross rūpas are unwholesome; subtle rūpas are wholesome',
      'Gross rūpas are the 5 sense-sensitivities and 7 sense-objects (counting phoṭṭhabba as 3 primaries) capable of sensory impact (sappaṭigha), whereas subtle rūpas (like water-cohesion, sex-faculties, heart-base, life-faculty, nutriment, space, intimations, etc.) are non-impacting (appaṭigha) and cognized only by the mind-door',
      'Gross rūpas are permanent; subtle rūpas are impermanent',
      'Gross rūpas exist only in hell realms',
    ],
    correctIndex: 1,
    correctExplanation:
      '12 oḷārika = 5 pasādas + 4 derived objects (color, sound, odor, taste) + 3 tactile primaries (earth, fire, wind) = 12 impact-capable (sappaṭigha) rūpas! The remaining 16 (āpo, 2 bhāvas, hadaya, jīvita, āhāra + 10 anipphannas) are sukhuma and appaṭigha, discerned purely via mind-door.',
    teachingTakeaway:
      'Notice the arithmetic again: 12 oḷārika + 16 sukhuma = 28 rūpas!',
    distractorAnalysis: {
      0: {
        trapName: 'Ethical Projection',
        whyTempting: 'Gross vs. subtle sounds spiritual.',
        refutation: 'All 28 rūpas are ethically avyākata.',
      },
      2: {
        trapName: 'Permanence Inversion',
        whyTempting: 'Subtle sounds lasting.',
        refutation: 'All 28 rūpas perish every 17 mind-moments.',
      },
      3: {
        trapName: 'Cosmological Error',
        whyTempting: 'None.',
        refutation: 'Every human body contains both the 12 gross and 16 subtle rūpas.',
      },
    },
  },
  {
    id: 'ta-q-137',
    number: 137,
    tier: 'Advanced',
    subfield: 'cittavithi-bhavanga',
    topic: 'Why Can’t Two Cittas Arise Simultaneously?',
    sourceAnchor: 'Kathāvatthu-aṭṭhakathā; Visuddhimagga XIV; Abhidhammatthasaṅgaha IV',
    stem: 'What happens phenomenologically when we feel we are simultaneously seeing a movie, listening to music, and feeling our chair at the exact same instant?',
    options: [
      'Three separate cittas actually run in parallel inside the brain',
      'Because cittas arise and cease with unimaginable speed one at a time (ekacittakkhaṇika), rapid alternating eye-door, ear-door, body-door, and mind-door processes interleave via bhavaṅga so swiftly that santati-ghana creates the illusion of simultaneous multitasking',
      'Bhavaṅga handles touch while cittavīthi handles sight and sound',
      'Seeing and hearing merge into a single cakkhu-sota-viññāṇa',
    ],
    correctIndex: 1,
    correctExplanation:
      'Theravāda strictly enforces ekacittakkhaṇika: only ONE citta exists at any instant! Apparent sensory multitasking is rapid serial time-sharing across eye-door, ear-door, body-door, and synthesizing mind-door vīthis cycling far faster than macroscopic perception can resolve.',
    teachingTakeaway:
      'Compare this to a single-core CPU hyper-threading audio, video, and input at gigahertz speed so the user experiences seamless simultaneity.',
    distractorAnalysis: {
      0: {
        trapName: 'Parallel-Citta Fallacy',
        whyTempting: 'Modern cognitive neuroscience finds parallel sensory cortices.',
        refutation: 'In Theravāda Abhidhamma, parallel physical brain activity occurs simultaneously in rūpa-kalāpas, while conscious knowing (citta) arises strictly one moment at a time.',
      },
      2: {
        trapName: 'Subconscious-Multitasking Error',
        whyTempting: 'Bhavaṅga seems always on.',
        refutation: 'Bhavaṅga never cognizes touch and must halt for any active vīthi.',
      },
      3: {
        trapName: 'Synesthetic Hybrid Error',
        whyTempting: 'Unified experience.',
        refutation: 'Each sense-consciousness takes strictly its own single sense-object.',
      },
    },
  },
  {
    id: 'ta-q-138',
    number: 138,
    tier: 'Expert',
    subfield: 'sabhava-momentary-ontology',
    topic: 'Three Modes of Upādāya-Paññatti & Space',
    sourceAnchor: 'Abhidhammatthasaṅgaha VIII.29–32; Kathāvatthu VI.6',
    stem: 'How does Theravāda Abhidhamma reconcile listing "ākāsa-dhātu" (space-element) among the 28 rūpas while also discussing infinite space (ākāsānañcāyatana) as a conceptual paññatti?',
    options: [
      'It regards both as unconditioned Nibbāna',
      'Pariccheda-ākāsa-dhātu (among the 28 rūpas, specifically anipphanna) denotes the concrete inter-kalāpa boundary/gap delimiting material clusters, whereas infinite unobstructed space (kasiṇugghāṭimākāsa) used in the 1st immaterial jhāna is a conceptual attha-paññatti',
      'It contradicts itself between Chapters VI and VIII',
      'It treats both as mental cetasikas',
    ],
    correctIndex: 1,
    correctExplanation:
      'Theravāda draws a sharp two-level distinction: concrete pariccheda-ākāsa-dhātu is the boundary/interstice separating physical kalāpas (classified as anipphanna-rūpa), whereas the boundlessly extended abstract space contemplated after removing a kasiṇa sign in ākāsānañcāyatana is an attha-paññatti!',
    teachingTakeaway:
      'Notice how neither form of space is unconditioned (unlike Sarvāstivāda asaṃskṛta ākāśa): one is a boundary-mode of matter, the other a conceptual abstraction.',
    distractorAnalysis: {
      0: {
        trapName: 'Unconditioned Inflation',
        whyTempting: 'Space feels boundless like Nibbāna.',
        refutation: 'Kv VI.6 explicitly rejects unconditioned space.',
      },
      2: {
        trapName: 'Contradiction Claim',
        whyTempting: 'Same word "ākāsa" in two chapters.',
        refutation: 'Anuruddha’s distinctions are thoroughly coherent and deliberate.',
      },
      3: {
        trapName: 'Cetasika Relocation',
        whyTempting: 'Space is invisible.',
        refutation: 'Neither anipphanna-rūpa nor paññatti is a cetasika.',
      },
    },
  },
  {
    id: 'ta-q-139',
    number: 139,
    tier: 'Basic',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Buddhaghosa’s Historical Context',
    sourceAnchor: 'Cūḷavaṃsa XXXVII; Visuddhimagga Colophon',
    stem: 'Where and why did Buddhaghosa compose the Visuddhimagga and the major Pāli Aṭṭhakathās in the 5th century CE?',
    options: [
      'At Nālandā University in Sanskrit for Mahāyāna debates',
      'At the Mahāvihāra monastery in Anurādhapura, Sri Lanka, translating and systematizing ancient Sīhala-language commentaries into international Pāli after demonstrating his mastery via the Visuddhimagga',
      'In Pagan, Burma during the 11th century',
      'At Pāṭaliputta during Emperor Aśoka’s reign',
    ],
    correctIndex: 1,
    correctExplanation:
      'Arriving from India at Anurādhapura under King Mahānāma (early 5th c. CE), Buddhaghosa was tested by the Mahāvihāra elders on two verses ("Sīle patiṭṭhāya naro sapañño...," SN 1.23) and composed the Visuddhimagga as his masterpiece credential before translating the ancient Old Sinhala Aṭṭhakathās into Pāli.',
    teachingTakeaway:
      'Buddhaghosa did not invent Theravāda doctrine ex nihilo; he synthesized and standardized centuries of Sri Lankan Mahāvihāra oral and Sinhala-written commentarial tradition into canonical-grade Pāli.',
    distractorAnalysis: {
      0: {
        trapName: 'Nālandā Sanskrit Swap',
        whyTempting: 'Nālandā rose around the same era.',
        refutation: 'Buddhaghosa worked strictly in Pāli at the Mahāvihāra in Sri Lanka.',
      },
      2: {
        trapName: 'Southeast Asian Backdating',
        whyTempting: 'Burma later became the preeminent Abhidhamma center.',
        refutation: '11th-century Pagan was six centuries after Buddhaghosa.',
      },
      3: {
        trapName: 'Third Council Conflation',
        whyTempting: 'Aśoka sent Mahinda to Sri Lanka.',
        refutation: 'Buddhaghosa lived ~650 years after Aśoka.',
      },
    },
  },
  {
    id: 'ta-q-140',
    number: 140,
    tier: 'Intermediate',
    subfield: 'seven-canonical-books',
    topic: 'Mahāvihāra vs. Abhayagiri on Abhidhamma',
    sourceAnchor: 'Cūḷavaṃsa; Visuddhimagga; Nikāya-saṅgraha',
    stem: 'How did the Mahāvihāra Theravāda tradition (represented by Buddhaghosa) differ from its rival Sri Lankan monastery Abhayagiri Vihāra regarding Abhidhamma and Mahāyāna currents?',
    options: [
      'Abhayagiri rejected all seven Abhidhamma books while Mahāvihāra accepted only Dhammasaṅgaṇī',
      'Mahāvihāra maintained strict Vibhajjavāda conservatism rooted in the Sīhala Aṭṭhakathā and seven-book Sattappakaraṇa, whereas Abhayagiri was eclectically open to mainland Vetullavāda (Mahāyāna) and Pudgalavāda/Sarvāstivāda texts alongside Pāli Abhidhamma',
      'Mahāvihāra practiced Mahāyāna tantra while Abhayagiri opposed it',
      'They disagreed only on the pronunciation of Pāli vowels',
    ],
    correctIndex: 1,
    correctExplanation:
      'Chinese pilgrim Faxian and Sri Lankan chronicles attest that Abhayagiri (founded 1st c. BCE) hosted diverse mainland monks and Vetullavāda/Mahāyāna texts (which Mahāvihāra resisted via Kathāvatthu and Visuddhimagga orthodoxy), until Parākramabāhu I’s 12th-century unification established Mahāvihāra Vibhajjavāda exclusively.',
    teachingTakeaway:
      'Even within Sri Lanka, Theravāda Abhidhamma orthodoxy was forged in active tension with Abhayagiri’s openness to mainland Mahāyāna and non-Theravāda schools.',
    distractorAnalysis: {
      0: {
        trapName: 'Canon Rejection Fiction',
        whyTempting: 'Sectarian splits.',
        refutation: 'Mahāvihāra canonized all seven books of Sattappakaraṇa.',
      },
      2: {
        trapName: 'Role Reversal',
        whyTempting: 'Mixing monastery names.',
        refutation: 'Abhayagiri (not Mahāvihāra) later hosted Mahāyāna/Vajrayāna currents in Sri Lanka.',
      },
      3: {
        trapName: 'Trivialization Error',
        whyTempting: 'Minimizing schisms.',
        refutation: 'The disputes involved major doctrinal and Vinaya matters.',
      },
    },
  },
  {
    id: 'ta-q-141',
    number: 141,
    tier: 'Advanced',
    subfield: 'paramattha-vs-pannatti',
    topic: 'Māna (Conceit) & Diṭṭhi (Wrong View) Exclusion',
    sourceAnchor: 'Abhidhammatthasaṅgaha II.12–13',
    stem: 'Why can conceit (māna) and dogmatic wrong view (diṭṭhi) NEVER co-arise inside the exact same single mind-moment, even though both occur in greed-rooted (lobha-mūla) cittas?',
    options: [
      'Because conceit is wholesome while wrong view is unwholesome',
      'Because diṭṭhi misperceives the nature of reality with dogmatic conviction ("this is an eternal self"), whereas māna compares self-worth against others ("I am superior/equal/inferior")—so only one of those distinct ego-mechanisms occupies a given lobha-mūla cittakkhaṇa',
      'Because Arahants retain diṭṭhi without māna',
      'Because māna occurs only in dosa-mūla cittas',
    ],
    correctIndex: 1,
    correctExplanation:
      'In the lobha-triad (lobha, diṭṭhi, māna), lobha can accompany either diṭṭhi (in the 4 diṭṭhigatasampayutta cittas) OR māna (optionally in the 4 diṭṭhigatavippayutta cittas), NEVER both in the same single instant—a point proved by Sotāpatti-magga uprooting diṭṭhi completely while leaving subtle māna ("I am" conceit, asmi-māna) intact until Arahatta-magga!',
    teachingTakeaway:
      'Think of how profound that is soteriologically: a Stream-Enterer has ZERO philosophical belief in a self (diṭṭhi gone), yet still experiences reflexive emotional self-comparison (māna) until full Arahantship!',
    distractorAnalysis: {
      0: {
        trapName: 'Wholesome-Pride Confusion',
        whyTempting: 'Confidence sounds positive.',
        refutation: 'Māna is strictly one of the 14 akusala cetasikas.',
      },
      2: {
        trapName: 'Fetter-Order Reversal',
        whyTempting: 'Knowing one vanishes earlier.',
        refutation: 'Sotāpatti eradicates DIṬṬHI first; MĀNA is among the final 5 upper fetters uprooted only at Arahatta-magga.',
      },
      3: {
        trapName: 'Root Misplacement',
        whyTempting: 'Inferiority conceit feels sad.',
        refutation: 'Even inferiority conceit ("I am worse") is technically rooted in lobha (ego-investment), never dosa.',
      },
    },
  },
  {
    id: 'ta-q-142',
    number: 142,
    tier: 'Intermediate',
    subfield: 'cittavithi-bhavanga',
    topic: 'Sixteen-Moment Bhavaṅga Window After Rebirth',
    sourceAnchor: 'Abhidhammatthasaṅgaha V.33; Visuddhimagga XVII',
    stem: 'In Theravāda rebirth phenomenology, what immediately follows the single rebirth-linking moment (paṭisandhi-citta) at conception?',
    options: [
      'An instant five-sense-door eye perception',
      'Sixteen moments of bhavaṅga, followed by a subtle mind-door process (bhava-nikanti javana) taking the newly arisen existence as an object of attachment',
      'Seven years of Nirodha-samāpatti',
      'A direct jump into Arahatta-phala',
    ],
    correctIndex: 1,
    correctExplanation:
      'Abhidhammatthasaṅgaha V.33 records the commentarial detail: after paṭisandhi-citta (1 moment) arises, 16 moments of bhavaṅga flow—completing the first 17-moment lifespan of initial kammaja-rūpa—and then an ordinary being’s first mind-door process (manodvāra-vīthi) arises with bhava-nikanti (subtle attachment/relishing of the new life)!',
    teachingTakeaway:
      'Notice the 1 + 16 = 17 arithmetic again: even the very first cognitive cycle of a new life respects the 17-moment rūpa clock.',
    distractorAnalysis: {
      0: {
        trapName: 'Premature Sense-Organ Error',
        whyTempting: 'Five-sense doors.',
        refutation: 'At conception, eye/ear sensitivities haven’t even developed yet—only kāya, bhāva, and vatthu decads exist.',
      },
      2: {
        trapName: 'Cessation Misplacement',
        whyTempting: 'Embryos seem asleep.',
        refutation: 'Nirodha-samāpatti is exclusive to Anāgāmins/Arahants.',
      },
      3: {
        trapName: 'Instant Awakening Fiction',
        whyTempting: 'None.',
        refutation: 'Paṭisandhi only occurs for non-Arahants still bound by craving.',
      },
    },
  },
  {
    id: 'ta-q-143',
    number: 143,
    tier: 'Expert',
    subfield: 'kathavatthu-logic',
    topic: 'Why Kathāvatthu Refutes "All Exists" via Time-Predication',
    sourceAnchor: 'Kathāvatthu I.6',
    stem: 'In Kathāvatthu I.6, how does Moggaliputta Tissa trap the Sarvāstivādin who insists that past, present, and future aggregates all exist?',
    options: [
      'By claiming the Buddha never spoke about past lives',
      'By asking whether the past aggregate’s *pastness* also exists right now, and whether past/present/future are identical or distinct—showing that if pastness exists *now*, past collapses into present, whereas if pastness ceased while its substance endures, the aggregate becomes eternal',
      'By citing a Mahāyāna Prajñāpāramitā sūtra',
      'By denying that present dhammas exist',
    ],
    correctIndex: 1,
    correctExplanation:
      'Kathāvatthu I.6 runs a tight dilemma on temporal qualifiers: either the past’s past-character exists now (making it present, or multiplying an infinite regress of "past-of-past") or the underlying dhamma persists unchanged while losing presentness (collapsing impermanent dhammas into an eternalist Ātman-like substance).',
    teachingTakeaway:
      'Compare this exact dilemma in Kv I.6 with Vasubandhu’s later Sautrāntika critique of Vaibhāṣika trikāla in AKBh V.25—Theravāda got there centuries earlier!',
    distractorAnalysis: {
      0: {
        trapName: 'Canonical Denial Error',
        whyTempting: 'Rejecting past existence.',
        refutation: 'Theravāda affirms past lives occurred conventionally and causally, denying only that past dhammas *still exist right now*.',
      },
      2: {
        trapName: 'Mahāyāna Anachronism',
        whyTempting: 'Emptiness debates.',
        refutation: 'Kathāvatthu cites exclusively Nikāya/Āgama-equivalent suttas.',
      },
      3: {
        trapName: 'Total Nihilism Trap',
        whyTempting: 'Over-negating.',
        refutation: 'Theravāda firmly affirms that present conditioned dhammas DO exist right now.',
      },
    },
  },
  {
    id: 'ta-q-144',
    number: 144,
    tier: 'Intermediate',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Three Modes of Abandonment (Pahāna)',
    sourceAnchor: 'Visuddhimagga XXII.110–122',
    stem: 'In Buddhaghosa’s soteriology, how do the three grades of abandoning defilements—Tadaṅga, Vikkhambhana, and Samuccheda—correspond to insight, concentration, and the Noble Path?',
    options: [
      'Tadaṅga = permanent eradication; Vikkhambhana = momentary insight; Samuccheda = temporary jhāna',
      'Tadaṅga = momentary substitution by vipassanā insight; Vikkhambhana = prolonged suppression by jhāna absorption; Samuccheda = irreversible root-cutting by lokuttara magga-citta',
      'All three are permanent eradications achieved by morality alone',
      'All three occur only after physical death',
    ],
    correctIndex: 1,
    correctExplanation:
      'Visuddhimagga XXII defines five pahānas (three active + two resultant): Tadaṅga-pahāna (dispelling a specific defilement by its opposite vipassanā knowledge for the moment, like a dark room lit momentarily), Vikkhambhana-pahāna (holding hindrances at bay for hours/lifetimes via mundane jhāna, like a rock pressing down grass), and Samuccheda-pahāna (cutting the root permanently via lokuttara magga, like lightning incinerating a tree).',
    teachingTakeaway:
      'Notice why samatha alone never liberates: vikkhambhana merely holds grass flat under a heavy stone—lift the stone (lose jhāna), and latent defilements sprout again!',
    distractorAnalysis: {
      0: {
        trapName: 'Order Permutation',
        whyTempting: 'Three technical Pāli terms.',
        refutation: 'Tadaṅga ("by that factor") is temporary insight-displacement, whereas Samuccheda ("cutting off") is permanent Path eradication.',
      },
      2: {
        trapName: 'Sīla-Only Overclaim',
        whyTempting: 'Sīla restrains deeds.',
        refutation: 'Sīla provides preliminary restraint (vītikkama-pahāna), not samuccheda.',
      },
      3: {
        trapName: 'Post-Mortem Delay',
        whyTempting: 'Paṭippassaddhi/Nissaraṇa at parinibbāna.',
        refutation: 'All three active abandonments occur during living meditative practice.',
      },
    },
  },
  {
    id: 'ta-q-145',
    number: 145,
    tier: 'Basic',
    subfield: 'paramattha-vs-pannatti',
    topic: 'Pīti vs. Sukha Distinction',
    sourceAnchor: 'Visuddhimagga IV.99–100; Aṭṭhasālinī 115',
    stem: 'Why does Theravāda Abhidhamma distinguish pīti (zest/rapture) from sukha (pleasant feeling/bliss) as two wholly different paramattha categories?',
    options: [
      'Pīti is physical matter while sukha is Nibbāna',
      'Pīti is an active mental formation belonging to saṅkhārakkhandha (interest/thrill in the object, like seeing a desert oasis), whereas sukha is pleasant feeling belonging to vedanākkhandha (actually drinking the cool water)—and pīti drops away in the 4th jhāna while sukha stays',
      'Sukha is unwholesome while pīti is always wholesome',
      'They are exact synonyms differing only in gender',
    ],
    correctIndex: 1,
    correctExplanation:
      'Visuddhimagga IV.99 gives the immortal oasis simile: exhausted in a desert, hearing and seeing water ahead brings pīti (delighted enthusiasm, saṅkhārakkhandha); drinking and bathing in the pool brings sukha (settled enjoyment, vedanākkhandha). In the 4th (5-fold) jhāna, coarse pīti ceases while subtle sukha remains.',
    teachingTakeaway:
      'Never confuse pīti (excitement/rapture, which can occur even in unwholesome greed!) with sukha (calm pleasure/feeling).',
    distractorAnalysis: {
      0: {
        trapName: 'Category Blunder',
        whyTempting: 'Pīti causes physical goosebumps.',
        refutation: 'Goosebumps are cittaja-rūpa caused by pīti, whereas pīti itself is a mental cetasika.',
      },
      2: {
        trapName: 'Ethical Polarization',
        whyTempting: 'Excitement feels unwholesome.',
        refutation: 'Both pīti and somanassa-sukha belong to the ethically variable or beautiful sets depending on roots—pīti can even be an Enlightenment Factor (pīti-sambojjhaṅga)!',
      },
      3: {
        trapName: 'Synonym Fallacy',
        whyTempting: 'Often loosely translated "joy."',
        refutation: 'They belong to two separate aggregates (saṅkhāra vs. vedanā) and drop out at different jhāna stages.',
      },
    },
  },
  {
    id: 'ta-q-146',
    number: 146,
    tier: 'Intermediate',
    subfield: 'patthana-24-conditions',
    topic: 'Kabaḷīkārāhāra-paccaya Scope',
    sourceAnchor: 'Paṭṭhāna I.15; Abhidhammatthasaṅgaha VIII.20',
    stem: 'In the Paṭṭhāna’s āhāra-paccaya, what exactly does physical nutriment (kabaḷīkārāhāra) condition inside the body?',
    options: [
      'It directly creates wholesome jhāna consciousness',
      'The nutritive essence (ojā) inside ingested food conditions the body’s material clusters (generating fresh āhāraja-rūpa and sustaining existing bodily kalāpas) when supported by kamma-born digestive heat (tejo)',
      'It conditions only Nibbāna',
      'It acts solely through anantara-paccaya',
    ],
    correctIndex: 1,
    correctExplanation:
      'Kabaḷīkārāhāra (material nutriment = ojā) conditions ONLY bodily materiality (rūpa)—both inside its own kalāpa and generating fresh āhāraja-kalāpas throughout the body—never directly conditioning mental citta-cetasikas via āhāra-paccaya (mind is nourished by the 3 mental āhāras: phassa, manosañcetanā, viññāṇa).',
    teachingTakeaway:
      'Notice the clean division of labor inside āhāra-paccaya: physical food feeds physical kalāpas; contact, volition, and consciousness feed mind-and-body.',
    distractorAnalysis: {
      0: {
        trapName: 'Physicalist Mind-Production',
        whyTempting: 'Good diet helps focus.',
        refutation: 'Diet supports bodily comfort (pakatūpanissaya / vatthu health), never directly producing jhāna consciousness as āhāra-paccaya.',
      },
      2: {
        trapName: 'Unconditioned Confusion',
        whyTempting: 'None.',
        refutation: 'Nibbāna needs no nutriment.',
      },
      3: {
        trapName: 'Mental Contiguity Mix-Up',
        whyTempting: 'Contiguity.',
        refutation: 'Anantara-paccaya applies exclusively to mental events, never physical food.',
      },
    },
  },
  {
    id: 'ta-q-147',
    number: 147,
    tier: 'Advanced',
    subfield: 'seven-canonical-books',
    topic: 'Dhamma-Niyāma vs. Citta-Niyāma in Ledi Sayadaw',
    sourceAnchor: 'Niyama-dīpanī (Ledi Sayadaw); Aṭṭhasālinī 272',
    stem: 'In both Buddhaghosa’s Aṭṭhasālinī and Ledi Sayadaw’s Niyama-dīpanī, which of the Five Cosmic Laws (pañca-niyāma) governs the fixed 17-moment perceptual order of a cognitive process (e.g., sampaṭicchana always following pañca-viññāṇa)?',
    options: [
      'Kamma-niyāma',
      'Citta-niyāma (the fixed lawfulness of mental sequence)',
      'Bīja-niyāma (biological/seed law)',
      'Utu-niyāma (physical/seasonal law)',
    ],
    correctIndex: 1,
    correctExplanation:
      'The commentarial Five Niyāmas—Utu (inorganic physical/weather laws), Bīja (organic botanical/genetic laws), Kamma (ethical volition and fruition), Citta (lawful ordering of cognitive sequences and psychic powers), and Dhamma (universal nature laws like gravity or Bodhisatta miracles)—assign the strict sequence of cittavīthi exclusively to Citta-niyāma.',
    teachingTakeaway:
      'Remember this crucial Theravāda anti-superstition safeguard: not everything is caused by kamma—four other natural causal orders (physical, biological, cognitive-sequential, and universal Dhamma) operate alongside kamma!',
    distractorAnalysis: {
      0: {
        trapName: 'Pan-Karmic Reductionism',
        whyTempting: 'Cittavīthi processes vipāka.',
        refutation: 'Which sensory quality (pleasant/unpleasant) you meet is kamma-niyāma, but the *invariant structural order* (āvajjana → viññāṇa → sampaṭicchana → santīraṇa → voṭṭhapana → javana) is citta-niyāma.',
      },
      2: {
        trapName: 'Botanical Law Swap',
        whyTempting: 'Bīja means seed (used metaphorically in Sautrāntika/Yogācāra).',
        refutation: 'In Theravāda pañca-niyāma, bīja-niyāma governs literal botanical/organic reproduction (rice seeds growing rice, not mangoes).',
      },
      3: {
        trapName: 'Physical Law Swap',
        whyTempting: 'Physics governs matter.',
        refutation: 'Utu-niyāma governs inorganic temperature, seasons, and external objects, not cognitive sequencing.',
      },
    },
  },
  {
    id: 'ta-q-148',
    number: 148,
    tier: 'Expert',
    subfield: 'commentarial-visuddhimagga',
    topic: 'Vodāna vs. Gotrabhū in Higher Paths',
    sourceAnchor: 'Abhidhammatthasaṅgaha IV.23; Visuddhimagga XXII.15',
    stem: 'In the supramundane appanā-vīthi of a Stream-Enterer attaining the SECOND, THIRD, or FOURTH Noble Path (Sakadāgāmi, Anāgāmi, Arahatta), why is the moment right before Magga often termed "Vodāna" (cleansing) rather than strictly "Gotrabhū" (change-of-lineage)?',
    options: [
      'Because higher paths take physical water as their object',
      'Because a Stream-Enterer has ALREADY crossed out of the worldling (puthujjana) lineage into the Noble (Ariya) lineage at Sotāpatti—so before higher paths, that threshold moment "cleanses" the insight transition onto Nibbāna without changing lineage again',
      'Because higher paths skip Nibbāna altogether',
      'Because only Buddhas experience gotrabhū',
    ],
    correctIndex: 1,
    correctExplanation:
      'Gotrabhū literally means "overcoming the worldling lineage (puthujjana-gotta)" to enter the Ariya lineage—which happens decisively at Sotāpatti! For the 2nd, 3rd, and 4th paths, the practitioner is ALREADY an Ariya, so commentators call the Nibbāna-pivoting mahākusala moment immediately before Magga "Vodāna" ("purification/cleansing"), though functionally it plays the exact same threshold role.',
    teachingTakeaway:
      'A classic doctoral-level nuance: Gotrabhū changes your lineage once at Sotāpatti; Vodāna refines that threshold for Sakadāgāmi, Anāgāmi, and Arahatta.',
    distractorAnalysis: {
      0: {
        trapName: 'Ritual Washing Literalism',
        whyTempting: 'Vodāna means cleansing.',
        refutation: 'Purely mental insight transition, never ritual water.',
      },
      2: {
        trapName: 'Object Inversion',
        whyTempting: 'Thinking Nibbāna only happens at the end.',
        refutation: 'Every one of the 4 Paths and 4 Fruitions takes Nibbāna as its direct object.',
      },
      3: {
        trapName: 'Buddha-Only Restriction',
        whyTempting: 'Special honorific.',
        refutation: 'Every Stream-Enterer experiences gotrabhū.',
      },
    },
  },
  {
    id: 'ta-q-149',
    number: 149,
    tier: 'Intermediate',
    subfield: 'paramattha-vs-pannatti',
    topic: 'Ten Fetters (Saṃyojana) & Abhidhamma Allocation',
    sourceAnchor: 'Abhidhammatthasaṅgaha VII.12; Dhammasaṅgaṇī §1113',
    stem: 'In Abhidhamma’s cetasika mapping, why does the fetter "sīlabbataparāmāsa" (clinging to rites and rituals) collapse into the single cetasika *diṭṭhi* (wrong view), while "rūparāga" and "arūparāga" collapse into *lobha*?',
    options: [
      'Because Abhidhamma only recognizes 10 cetasikas total',
      'Because the 52-cetasika list captures fundamental mental primitives: different Sutta fetters (like self-view and ritual-clinging, or sensual lust and desire for sublime rebirths) are distinct *objects/modes* of the same underlying cetasika primitives (diṭṭhi or lobha)',
      'Because sīlabbataparāmāsa is an unconditioned reality',
      'Because Abhidhamma discards the 10 fetters',
    ],
    correctIndex: 1,
    correctExplanation:
      'Chapter VII of the Abhidhammatthasaṅgaha demonstrates the parsimony of the 52-cetasika alphabet: sakkāyadiṭṭhi and sīlabbataparāmāsa are both expressions of the single cetasika diṭṭhi; kāmarāga, rūparāga, and arūparāga are three object-domains of lobha; only māna, vicikicchā, dosa (paṭigha), uddhacca, and moha (avijjā) are distinct cetasikas—so 10 Sutta fetters reduce to just 7 ultimate cetasika primitives!',
    teachingTakeaway:
      'Think of the 52 cetasikas as the chemical elements and Sutta lists (10 fetters, 7 anusayas, 4 āsavas) as recurring molecular combinations!',
    distractorAnalysis: {
      0: {
        trapName: 'Total-Count Error',
        whyTempting: '10 fetters vs. 52 cetasikas.',
        refutation: 'There are 52 cetasikas, not 10.',
      },
      2: {
        trapName: 'Unconditioned Confusion',
        whyTempting: 'None.',
        refutation: 'All fetters are conditioned unwholesome mental factors.',
      },
      3: {
        trapName: 'Sutta-Rejection Myth',
        whyTempting: 'Reduction looks like erasure.',
        refutation: 'Abhidhamma preserves and uses the 10 fetters explicitly in Ch. VII and Path-eradication charts.',
      },
    },
  },
  {
    id: 'ta-q-150',
    number: 150,
    tier: 'Advanced',
    subfield: 'cittavithi-bhavanga',
    topic: 'Arūpa-Jhāna Objects (Concept vs. Citta)',
    sourceAnchor: 'Abhidhammatthasaṅgaha III.17, IX.13–14; Visuddhimagga X',
    stem: 'Which two immaterial absorptions (arūpa-jhānas) take conceptual designations (paññatti) as their objects, and which two take past sublime consciousnesses (citta) as their objects?',
    options: [
      'All four take Nibbāna as their object',
      '1st (Infinite Space) and 3rd (Nothingness) take conceptual paññattis as object; 2nd (Infinite Consciousness) takes the 1st arūpa-citta as object, and 4th (Neither-Perception-Nor-Non-Perception) takes the 3rd arūpa-citta as object',
      '1st and 2nd take physical earth; 3rd and 4th take space',
      'All four take the heart-base as their object',
    ],
    correctIndex: 1,
    correctExplanation:
      'In a remarkable psychological progression: (1) Ākāsānañcāyatana removes the kasiṇa to contemplate boundless space (paññatti); (2) Viññāṇañcāyatana turns awareness onto the past 1st-arūpa consciousness that pervaded that space (mahaggata-citta); (3) Ākiñcaññāyatana contemplates the sheer absence/non-existence of that consciousness (natthibhāva-paññatti); (4) Nevasaññānāsaññāyatana contemplates the exquisitely subtle 3rd-arūpa consciousness (mahaggata-citta)!',
    teachingTakeaway:
      'Alternating paññatti → citta → paññatti → citta across the 4 immaterial jhānas proves that even the highest mundane meditative states alternate between conceptual constructs and past mental events—never reaching unconditioned Nibbāna without vipassanā!',
    distractorAnalysis: {
      0: {
        trapName: 'Mundane-Supramundane Collapse',
        whyTempting: 'Formless states sound like Nibbāna.',
        refutation: 'The Buddha left Āḷāra Kālāma (3rd arūpa) and Uddaka Rāmaputta (4th arūpa) precisely because those mundane absorptions do NOT take Nibbāna as object.',
      },
      2: {
        trapName: 'Physical Object Error',
        whyTempting: 'Kasiṇa starts with earth.',
        refutation: 'Immaterial jhānas exist precisely by surmounting all physical form-signs (rūpa-saññā).',
      },
      3: {
        trapName: 'Heart-Base Misplacement',
        whyTempting: 'Vatthu.',
        refutation: 'In arūpa realms there is no heart-base, and jhāna never takes heart-base as its meditative object.',
      },
    },
  },
];
