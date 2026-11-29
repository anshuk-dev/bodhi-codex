import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart2: ExamQuestion[] = [
  {
    id: 'ebp-q151',
    number: 151,
    tier: 'Intermediate',
    subfield: 'early-epistemology',
    topic: 'Ten Rejected Grounds in Kālāma Sutta',
    sourceAnchor: 'AN 3.65 (Kesamutti / Kālāma Sutta)',
    stem: 'In AN 3.65 (Kālāma Sutta), why does the Buddha include both traditional authority (anussava, paramparā) and pure rational inference (takka-hetu, naya-hetu) among the ten grounds not to accept a teaching as definitive?',
    options: [
      'Because oral report, unbroken lineage, scripture, and speculative logic can each turn out well-reasoned or ill-reasoned, true or false—so none substitutes for testing whether a practice increases or diminishes greed, hatred, and delusion',
      'Because he teaches that logic and scripture are equally evil and should never be used even provisionally',
      'Because only secret meditation visions verified by a monastery abbot count as knowledge',
      'Because the Kālāmas were already Arahants who no longer needed reasoning or ethical guidance',
    ],
    correctIndex: 0,
    correctExplanation:
      'In AN 3.65 (repeated structurally in MN 95 and MN 101), the ten grounds span *revelation/tradition* (*anussava, paramparā, itikirā, piṭakasampadāna*), *pure reasoning* (*takkahetu, nayahetu, ākāraparivitakka, diṭṭhinijjhānakhanti*), and *personal deference* (*bhabbarūpatā, samaṇo no garu*). None is intrinsically demonic, yet each is fallible; definitive validation requires direct experiential testing of whether actions yield harm (*ahita-dukkha*) or benefit (*hita-sukha*) and are praised by the wise (*viññuppasatthā*).',
    teachingTakeaway:
      'AN 3.65 is neither anti-reason nor anti-tradition: it diagnoses ten *insufficient* grounds for final certainty and anchors ethics in observable psychological consequences.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Intellectual Overreach',
        whyTempting: 'Assumes setting aside *takka* means forbidding all reasoning.',
        refutation: 'Right View and *dhammavicaya* actively employ disciplined inquiry; AN 3.65 only rejects *speculative logic alone* as infallible.',
      },
      2: {
        trapName: 'Esoteric-Guru Substitution',
        whyTempting: 'Replaces rejected external authorities with an abbot.',
        refutation: 'AN 3.65 explicitly rejects "out of respect for our teacher (*samaṇo no garū ti*)" as a decisive proof.',
      },
      3: {
        trapName: 'Audience-Status Fabrication',
        whyTempting: 'Invented backstory for Kesamutta.',
        refutation: 'The Kālāmas were confused householders bewildered by conflicting wandering teachers.',
      },
    },
  },
  {
    id: 'ebp-q152',
    number: 152,
    tier: 'Advanced',
    subfield: 'early-epistemology',
    topic: 'Four Solaces of the Kālāma Sutta',
    sourceAnchor: 'AN 3.65 (Kesamutti / Kālāma Sutta)',
    stem: 'How do the "Four Solaces" (cattāro assāsā) at the climax of AN 3.65 provide a pragmatic rational wager for living free of greed, hatred, and delusion even before one has direct clairvoyant certainty about rebirth?',
    options: [
      'They show that whether or not another world and kammic ripening exist, the purified practitioner wins in this life (peace, non-remorse, safety) AND wins if there is an afterlife—experiencing no downside either way',
      'They promise automatic rebirth in heaven regardless of ethical conduct if one recites the Three Refuges',
      'They prove mathematically that rebirth is impossible, freeing laypeople from religious anxiety',
      'They command Agnostics to suspend all ethical choices until attaining the divine eye',
    ],
    correctIndex: 0,
    correctExplanation:
      'Concluding AN 3.65, the Buddha outlines four *assāsā* (solaces/assurances): (1) if there is an afterlife and kamma-result, the non-malicious practitioner goes to a good destination; (2) if there is no afterlife or kamma-result, here and now they still live free of enmity, affliction, and turmoil; (3) if evil befalls the doer, they do no evil; and (4) even if evil does not befall the doer, they see themselves purified in both respects.',
    teachingTakeaway:
      'Long before Pascal’s Wager, the Kālāma Sutta offered a non-coercive epistemic wager grounded in intrinsic present-life peace rather than fear of divine wrath.',
    distractorAnalysis: {
      1: {
        trapName: 'Fideistic Shortcut',
        whyTempting: 'Substitutes verbal refuge for ethical purification.',
        refutation: 'The four solaces apply specifically to one who has purified mind from *abhijjhā* (covetousness) and *vyāpāda* (ill-will) through *brahmavihāra* cultivation.',
      },
      2: {
        trapName: 'Materialist Reduction',
        whyTempting: 'Confuses epistemological openness with ontological denial.',
        refutation: 'The Buddha presents *both* conditionals ("if there is... if there is not...") to show ethical life is robustly rational for an undecided inquirer.',
      },
      3: {
        trapName: 'Moral Paralysis Error',
        whyTempting: 'Assumes uncertainty blocks action.',
        refutation: 'The solaces empower immediate ethical action despite metaphysical uncertainty.',
      },
    },
  },
  {
    id: 'ebp-q153',
    number: 153,
    tier: 'Expert',
    subfield: 'early-epistemology',
    topic: 'Five Fallible Grounds and Saccānurakkhaṇā',
    sourceAnchor: 'MN 95 (Caṅkī Sutta)',
    stem: 'In MN 95 (Caṅkī Sutta), when young Brahmin Kāpaṭhika asks how someone "guards the truth" (saccānurakkhaṇā), what epistemic discipline does the Buddha prescribe regarding faith, preference, tradition, reasoning, and reflective approval?',
    options: [
      'Because each of those five grounds can turn out "two ways" (empty/false or true), one guards truth by truthfully qualifying one’s stance ("this is my faith/tradition") without jumping to the absolute claim "only this is true, anything else is worthless"',
      'One must publicly denounce all faith and oral tradition as deliberate lies',
      'One must accept only Vedic oral transmission because its memorization lineage has never failed',
      'One achieves final certainty simply by agreeing with reasoned reflection (ākāra-parivitakka)',
    ],
    correctIndex: 0,
    correctExplanation:
      'MN 95 explains that *saddhā* (faith), *ruci* (liking/preference), *anussava* (oral tradition), *ākāra-parivitakka* (reasoned reflection on appearances), and *diṭṭhi-nijjhānakhanti* (acceptance after pondering a view) have "a twofold outcome here and now" (*dvīhi dhammehi*): something well-believed may be hollow and false (*tucchaṃ musā*), while something not believed may turn out factual and true (*bhūtaṃ tacchaṃ*). Therefore, epistemic honesty (*saccānurakkhaṇā*) requires owning the epistemic status of one’s belief without absolutizing it.',
    teachingTakeaway:
      'In MN 95, intellectual humility is "truth-preservation": refusing to overstate your degree of evidence keeps the path open to real discovery.',
    distractorAnalysis: {
      1: {
        trapName: 'Cynical Rejection',
        whyTempting: 'Confuses epistemic modesty with outright rejection of provisional trust.',
        refutation: 'Later in MN 95 itself, provisional *saddhā* serves as Step 2 on the path toward awakening to truth.',
      },
      2: {
        trapName: 'Lineage Absolutism',
        whyTempting: 'Kāpaṭhika’s exact initial Brahmanical stance in MN 95.',
        refutation: 'The Buddha compares unverified generational claims to *andhaveṇīparamparā*—a line of blind men holding each other.',
      },
      3: {
        trapName: 'Armchair Rationalism',
        whyTempting: 'Assumes coherent argument guarantees truth.',
        refutation: 'MN 95 explicitly ranks *ākāra-parivitakka* among the five fallible grounds that still fall short of *saccānubodha*.',
      },
    },
  },
  {
    id: 'ebp-q154',
    number: 154,
    tier: 'Expert',
    subfield: 'early-epistemology',
    topic: 'Twelve-Step Empirical Path to Awakening to Truth',
    sourceAnchor: 'MN 95 (Caṅkī Sutta)',
    stem: 'In MN 95’s twelve-stage progression from guarding truth (saccānurakkhaṇā) to awakening to truth (saccānubodha) and final arrival at truth (saccānupatti), what bridges initial listening to direct experiential verification?',
    options: [
      'Inspecting the teacher’s freedom from greed, hatred, and delusion → approaching and listening → memorizing → examining meaning → reflective acceptance → zeal, desire, weighing, and striving → bodily/direct realization of ultimate truth through wisdom',
      'Blind obedience followed by magical initiation from the teacher',
      'Purely academic debate without personal ethical restraint or meditative striving',
      'Immediate realization upon hearing a single verse without reflection or testing',
    ],
    correctIndex: 0,
    correctExplanation:
      'MN 95 lays out an extraordinary twelve-step epistemic ladder: (1) scrutinizing a teacher for greed/hatred/delusion; (2) placing confidence (*saddhā*) and approaching; (3) attending; (4) lending an ear; (5) hearing Dhamma; (6) retaining it in mind; (7) examining the meaning (*atthūpaparikkhā*); (8) reflective acceptance (*dhammanijjhānakhanti*); (9) zeal (*chanda*); (10) willing endeavor (*ussāha*); (11) weighing/evaluating (*tulanā*); (12) resolute striving (*padhāna*) → seeing ultimate truth directly with the body (*kāyena c’eva paramasaccaṃ sacchikaroti*) and penetrating it with wisdom (*paññāya ca naṃ ativijjha passati*).',
    teachingTakeaway:
      'Early Buddhist epistemology unites behavioral vetting, textual retention, critical hermeneutics (*atthūpaparikkhā*), existential commitment, and first-person experiential verification.',
    distractorAnalysis: {
      1: {
        trapName: 'Authoritarian Mysticism',
        whyTempting: 'Projects guru-transmission models.',
        refutation: 'Step 1 demands moral auditing of the teacher, and Steps 7–11 demand critical examination and weighing.',
      },
      2: {
        trapName: 'Purely Discursive Scholasticism',
        whyTempting: 'Stops at Step 8 (*dhammanijjhānakhanti*).',
        refutation: 'MN 95 insists that reflective acceptance must still ignite *chanda, ussāha, tulanā, padhāna* to reach *kāyena sacchikiriya*.',
      },
      3: {
        trapName: 'Instantaneous Fideism',
        whyTempting: 'Skips the disciplined middle stages.',
        refutation: 'The twelve-stage sequence deliberately explains *how* provisional trust matures into verified knowledge.',
      },
    },
  },
  {
    id: 'ebp-q155',
    number: 155,
    tier: 'Basic',
    subfield: 'early-epistemology',
    topic: 'Line of Blind Men Critique of Unverified Lineage',
    sourceAnchor: 'MN 95 (Caṅkī Sutta); MN 99 (Subha Sutta)',
    stem: 'What flaw in uncritical appeal to ancient unbroken tradition does the Buddha illustrate in MN 95 with the simile of "a line of blind men" (andhaveṇīparamparā)?',
    options: [
      'That if the original founder of an unbroken oral chain lacked direct personal knowledge, mere faithful repetition across generations adds zero epistemic weight—no one in the chain sees',
      'That physically blind people are incapable of attaining nibbāna',
      'That all ancient texts should be burned immediately',
      'That memory capacity inevitably decays after three generations',
    ],
    correctIndex: 0,
    correctExplanation:
      'When Bhāradvāja boasts that the Brahmin sages of old saw and knew the Vedas directly while present Brahmins faithfully transmit them, the Buddha asks whether even *one* Brahmin back to the seventh generation of teachers claims direct personal realization. Since none does, trusting the chain solely for its antiquity resembles *andhaveṇīparamparā*: the first does not see, the middle does not see, the last does not see.',
    teachingTakeaway:
      'Antiquity multiplies transmission, not vision: if the root claim lacks direct verification, a thousand years of repetition does not convert hearsay into knowledge.',
    distractorAnalysis: {
      1: {
        trapName: 'Ableist Literalism',
        whyTempting: 'Takes "blind" physically rather than epistemically.',
        refutation: 'In the Nikāyas, *cakkhu* ("vision") denotes direct insight into Dhamma; blind monk Cakkhupāla (commentary) and others attain Arahantship.',
      },
      2: {
        trapName: 'Scriptural Iconoclasm',
        whyTempting: 'Assumes critiquing lineage means destroying texts.',
        refutation: 'The Buddha values accurate preservation (*dhāreti*) as Step 6 of MN 95, provided it leads to personal verification.',
      },
      3: {
        trapName: 'Information-Loss Hypothesis',
        whyTempting: 'Thinks the issue is telephone-game corruption.',
        refutation: 'Even with *perfect* verbatim preservation, if the first person did not see (*purimo pi na passati*), the whole line lacks direct knowledge.',
      },
    },
  },
  {
    id: 'ebp-q156',
    number: 156,
    tier: 'Advanced',
    subfield: 'early-epistemology',
    topic: 'Direct Interrogation Protocol in Vīmaṃsaka',
    sourceAnchor: 'MN 47 (Vīmaṃsaka Sutta)',
    stem: 'In MN 47 (Vīmaṃsaka Sutta), after an inquiring disciple has carefully observed the Tathāgata’s bodily and verbal conduct over a long period, what final audit step does the Buddha invite—and how must the answer be checked?',
    options: [
      'Asking the Tathāgata directly ("Are defiled states found in you or not?") and verifying whether his claim ("I am purified, driven by fearlessness rather than fear, unbroken in purity") aligns with his observable fearlessness and restraint toward sensual pleasures',
      'Taking a secret vow of silence without ever questioning the teacher',
      'Demanding that the teacher perform three public miracles in the marketplace',
      'Consulting astrologers to verify the thirty-two physical marks of a great man',
    ],
    correctIndex: 0,
    correctExplanation:
      'MN 47 recognizes that an ordinary student cannot read another’s mind directly (*paracittapariyāya*), so it lays down an empirically rigorous two-stage audit: first, long-term observation by eye and ear (testing whether impurity appears intermittently or never, whether fame corrupts him, and whether his restraint springs from fearlessness rather than fear); second, direct cross-examination—inviting the student to test whether the teacher’s self-report coheres with his lived behavior.',
    teachingTakeaway:
      'MN 47 treats a teacher’s awakening claims as an auditable hypothesis subject to longitudinal behavioral testing and direct questioning.',
    distractorAnalysis: {
      1: {
        trapName: 'Sacred-Silence Taboo',
        whyTempting: 'Common in authoritarian guru cultures.',
        refutation: 'MN 47 explicitly commands *tathāgato samannesitabbo* ("the Tathāgata himself should be investigated").',
      },
      2: {
        trapName: 'Thaumaturgy Standard',
        whyTempting: 'Popular confusion of awakening with magic (*DN 11 Kevaddha*).',
        refutation: 'In DN 11, the Buddha rejects psychic miracles as deceptive and identifies the *anusāsanī-pāṭihāriya* (miracle of moral-psychological instruction) as supreme.',
      },
      3: {
        trapName: 'Physiognomic Short-Circuit',
        whyTempting: 'Brahmin method in MN 91 (*Brahmāyu*).',
        refutation: 'MN 47 grounds verification in ethical consistency over time, not bodily marks.',
      },
    },
  },
  {
    id: 'ebp-q157',
    number: 157,
    tier: 'Intermediate',
    subfield: 'early-epistemology',
    topic: 'Ākāravatī Saddhā vs. Amūlikā Saddhā',
    sourceAnchor: 'MN 47 (Vīmaṃsaka Sutta); MN 95',
    stem: 'At the close of MN 47, what term does the Buddha use for the confidence born after rigorous behavioral and doctrinal examination—contrasting it with blind, ungrounded faith?',
    options: [
      'Ākāravatī saddhā (reasoned, evidence-grounded confidence rooted in direct seeing, dassanamūlikā)',
      'Paramparā-saddhā (hereditary clan loyalty)',
      'Diṭṭhupādāna (clinging unconditionally to dogma)',
      'Andha-saddhā (blind devotion praised as highest)',
    ],
    correctIndex: 0,
    correctExplanation:
      'MN 47 culminates in defining *ākāravatī saddhā dassanamūlikā daḷhā*—"confidence based on reasons/evidence, rooted in seeing, firm, not to be shaken by any ascetic, brahmin, deva, Māra, or Brahmā." Far from praising blind credulity (*amūlikā saddhā*), early Buddhism honors trust only insofar as it rests on observable reasons and deepens with personal insight.',
    teachingTakeaway:
      'Early Buddhism does not oppose faith to reason; it opposes *rootless faith* (*amūlikā saddhā*) to *evidence-grounded confidence* (*ākāravatī saddhā*).',
    distractorAnalysis: {
      1: {
        trapName: 'Tribal-Faith Substitution',
        whyTempting: 'Family religion model.',
        refutation: 'Rejected in AN 3.65 (*paramparā*) and MN 95.',
      },
      2: {
        trapName: 'Clinging Conflation',
        whyTempting: 'Mistakes strong confidence for dogmatic attachment.',
        refutation: '*Diṭṭhupādāna* is a form of clinging abandoned by wisdom; *ākāravatī saddhā* is open to evidence.',
      },
      3: {
        trapName: 'Tertullian Fideism Projection',
        whyTempting: 'Projects "I believe because it is absurd" onto Buddhism.',
        refutation: 'MN 47 explicitly requires *dassanamūlikā*—rooted in seeing/understanding.',
      },
    },
  },
  {
    id: 'ebp-q158',
    number: 158,
    tier: 'Advanced',
    subfield: 'early-epistemology',
    topic: 'Daṇḍapāṇī’s Challenge and Non-Quarreling in MN 18',
    sourceAnchor: 'MN 18 (Madhupiṇḍika Sutta)',
    stem: 'In the opening of MN 18 (Madhupiṇḍika Sutta), when the Sakyan Daṇḍapāṇī demands to know what the Buddha teaches, how does the Buddha summarize the practical fruit of understanding papañca before leaving Mahākaccāna to unpack the mechanics?',
    options: [
      'A teaching such that one does not quarrel with anyone in the world (with its devas, Māras, Brahmās, ascetics, or rulers), and perceptions no longer obsess the person who dwells detached from sensual pleasures and doubt',
      'A doctrine that refutes every rival school through aggressive public debate',
      'A doctrine that affirms an eternal self behind all sensory experience',
      'A rule forbidding monks from ever speaking about cognition',
    ],
    correctIndex: 0,
    correctExplanation:
      'Before Mahākaccāna explains the famous sensory-cognitive cascade (*cakkhuñca paṭicca rūpe ca... → phassa → vedanā → saññā → vitakka → papañca*), the Buddha answers Daṇḍapāṇī concisely: he teaches *yathāvādī kho āvuso sadevake loke... na kenaci loke viggayha tiṭṭhati*—non-quarreling with anyone in the cosmos because *saññā* no longer obsesses (*nānusenti*) a mind freed of sensual craving, doubt, and craving for becoming/non-becoming.',
    teachingTakeaway:
      'MN 18 links cognitive psychology directly to social ethics: stopping *papañca* at the root dissolves ideological quarreling in the world.',
    distractorAnalysis: {
      1: {
        trapName: 'Eristic Debate Error',
        whyTempting: 'Assumes philosophical mastery means winning arguments.',
        refutation: 'MN 18 explicitly frames non-quarreling (*na kenaci viggayha tiṭṭhati*) as the hallmark of the Dhamma.',
      },
      2: {
        trapName: 'Upaniṣadic Witness Error',
        whyTempting: 'Reads detachment from perceptions as an eternal *ātman*.',
        refutation: 'The entire exposition operates impersonally via dependent arising (*paṭicca*) with zero enduring self.',
      },
      3: {
        trapName: 'Anti-Analytical Quietism',
        whyTempting: 'Misreads Daṇḍapāṇī’s puzzlement as anti-discourse.',
        refutation: 'The Buddha deliberately entrusts the detailed cognitive analysis to Mahākaccāna, praising it as "honey-ball" (*madhupiṇḍika*) wisdom.',
      },
    },
  },
  {
    id: 'ebp-q159',
    number: 159,
    tier: 'Expert',
    subfield: 'early-epistemology',
    topic: 'Root of Papañca-Saṅkhā in Sutta Nipāta',
    sourceAnchor: 'Sn 4.14 (Tuvaṭaka Sutta); Sn 4.11 (Kalahavivāda Sutta)',
    stem: 'In the Aṭṭhakavagga (Sn 4.14 Tuvaṭaka Sutta), what does the Buddha instruct the seeker to uproot completely in order to cut off the very root of conceptual proliferation (papañca-saṅkhā)?',
    options: [
      'The entire root of proliferation-reckonings: the thought/conceit "I am" (mūlaṃ papañcasaṅkhāya, mantā asmīti sabbam uparundhe)',
      'All memory of language and practical grammar',
      'Every sensory organ through painful fasting',
      'Belief in dependent origination',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sn 4.14 delivers one of the sharpest diagnostic verses in the early canon: *mūlaṃ papañcasaṅkhāya, mantā asmīti sabbam uparundhe*—"Let him completely check the root of proliferation-reckonings, namely the thought/conceit *‘I am’* (*asmīti*)." In Sn 4.11 (*Kalahavivāda*), disputes and lamentations trace back through *chanda*, *piya-appiya*, and *phassa* to *nāmarūpa* and *saññā*—confirming that *papañca* is driven by ego-reckoning.',
    teachingTakeaway:
      'Language and practical concepts continue for an Arahant; what ceases is *asmīti*—the ego-center around which concepts proliferate into clinging and conflict.',
    distractorAnalysis: {
      1: {
        trapName: 'Linguistic Aphasia Myth',
        whyTempting: 'Confuses stopping *papañca* with forgetting how to speak.',
        refutation: 'Sn 4.14 targets *asmīti* ("I am"), not ordinary *vohāra* (conventional speech).',
      },
      2: {
        trapName: 'Sense-Destruction Error',
        whyTempting: 'Confuses cutting ego-root with hurting the body.',
        refutation: 'Self-mortification is explicitly rejected in SN 56.11 and MN 152.',
      },
      3: {
        trapName: 'Anti-Conditionality Error',
        whyTempting: 'Misinterprets *paṭiccasamuppāda* as *papañca*.',
        refutation: 'Understanding dependent origination actually dissolves *papañca*.',
      },
    },
  },
  {
    id: 'ebp-q160',
    number: 160,
    tier: 'Intermediate',
    subfield: 'early-epistemology',
    topic: 'Sixteen Unwise Identity-Questions in MN 2',
    sourceAnchor: 'MN 2 (Sabbāsava Sutta)',
    stem: 'Why does MN 2 (Sabbāsava Sutta) classify questions such as "Did I exist in the past? What was I in the past? How did I become?" as ayoniso manasikāra (unwise attention) that generates the "thicket of views"?',
    options: [
      'Because these questions smuggle an unexamined assumption of an enduring "I" across time, forcing the thinker into one of six dogmatic self-views regardless of how they answer',
      'Because the Buddha forbids all curiosity about history or memory',
      'Because past lives do not exist according to the Nikāyas',
      'Because only monks over forty are permitted to ask metaphysical questions',
    ],
    correctIndex: 0,
    correctExplanation:
      'In MN 2, asking "Was I in the past? Am I now? Will I be in the future?" exemplifies *ayoniso manasikāra* because the question presupposes an essential self (*I*) seeking permanence or annihilation. As a result, one falls into one of six views ("I have a self", "I have no self", "I perceive self by self", "I perceive non-self by self", "I perceive self by non-self", or "this self of mine speaks, feels, and experiences kamma everywhere permanently"). *Yoniso manasikāra* shifts instead to the Four Noble Truths.',
    teachingTakeaway:
      'Some questions trap you whichever way you answer because their *presupposition* ("I" as an enduring entity) is flawed—a classic case of *paṭipucchā* or *ṭhapanīya* framing.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Historical Misreading',
        whyTempting: 'Overgeneralizes from identity-questions to all historical inquiry.',
        refutation: 'The Buddha himself recalls past lives (*pubbenivāsānussati*) as impersonal conditioned streams without reifying an *ātman*.',
      },
      2: {
        trapName: 'Annihilationist Misreading',
        whyTempting: 'Assumes rejecting "Will I be?" means rejecting rebirth.',
        refutation: 'Notice MN 2 rejects BOTH "I have a self" AND "I have no self" as dogmatic views born of *ayoniso manasikāra*!',
      },
      3: {
        trapName: 'Seniority-Gate Myth',
        whyTempting: 'Arbitrary age restriction.',
        refutation: 'MN 2 addresses all practitioners regardless of age.',
      },
    },
  },
  {
    id: 'ebp-q161',
    number: 161,
    tier: 'Expert',
    subfield: 'early-epistemology',
    topic: 'Six Views Including "I Have No Self" in MN 2',
    sourceAnchor: 'MN 2 (Sabbāsava Sutta)',
    stem: 'In MN 2 (Sabbāsava Sutta), why is even the proposition "I have no self" (natthi me attā ti) listed among the six dogmatic views (diṭṭhigatāni) that become a "thicket, wilderness, and fetter of views"?',
    options: [
      'Because the Buddha secretly affirmed an eternal ātman',
      'Because MN 2 is a late Mahāyāna interpolation',
      'Because asserting "I have no self" as an ideological dogma born of unwise attention still presupposes an "I" being annihilated (ucchedadiṭṭhi) rather than penetrating conditioned processes via the Four Noble Truths',
      'Because grammatical negation is always invalid in Pali',
    ],
    correctIndex: 2,
    correctExplanation:
      'A profound subtlety in MN 2: alongside *atthi me attā* ("I have a self"), *natthi me attā* ("I have no self") also appears as a *diṭṭhi-kantara* ("wilderness of views") when held as a speculative *diṭṭhi* ("as true and real") generated by *ayoniso manasikāra*. In early Buddhism, *anattā* is an experiential deconstruction of clinging to the five aggregates (*etaṃ mama, eso’ham asmi, eso me attā*—none of this is mine, I, or self), NOT an annihilationist slogan "there is an I that gets wiped out."',
    teachingTakeaway:
      '*Anattā* is diagnostic ("all dhammas are not-self"), not an ideological dogma "I have no self" that feeds annihilationist pride.',
    distractorAnalysis: {
      0: {
        trapName: 'Attavāda Revivalism',
        whyTempting: 'Seizes on the critique of *natthi me attā* to smuggle *ātman* back in.',
        refutation: 'MN 2 explicitly rejects *atthi me attā* right alongside *natthi me attā*, and SN 44.10 explains why neither *atthattā* nor *natthattā* was affirmed to Vacchagotta.',
      },
      1: {
        trapName: 'Stratigraphy Escape Hatch',
        whyTempting: 'Dismisses awkward early texts as late.',
        refutation: 'MN 2 is core early Nikāya material with close parallels in Madhyama Āgama (MĀ 10).',
      },
      3: {
        trapName: 'Linguistic Absurdity',
        whyTempting: 'Blames Pali grammar.',
        refutation: 'The critique is epistemic-soteriological, not grammatical.',
      },
    },
  },
  {
    id: 'ebp-q162',
    number: 162,
    tier: 'Basic',
    subfield: 'early-epistemology',
    topic: 'Pragmatic Urgency of the Poisoned Arrow',
    sourceAnchor: 'MN 63 (Cūḷamāluṅkya Sutta)',
    stem: 'In MN 63 (Cūḷamāluṅkya Sutta), why does the Buddha refuse Māluṅkyaputta’s ultimatum to answer whether the cosmos is eternal or finite before continuing his practice?',
    options: [
      'Because the Buddha secretly did not know cosmology and was embarrassed to admit it',
      'Because cosmology is taught only to lay kings, never to monks',
      'Because those ten speculative theses are unbeneficial, irrelevant to the fundamentals of the holy life, and do not lead to disenchantment, dispassion, cessation, peace, direct knowledge, awakening, and nibbāna—like refusing medical extraction of a poisoned arrow until knowing the archer’s caste and bow wood',
      'Because cosmic eternity is impossible to express in human language',
    ],
    correctIndex: 2,
    correctExplanation:
      'When Māluṅkyaputta threatens to disrobe unless given answers to the ten *avyākata* views, the Buddha declares he never promised to explain those views as part of the training. Just as a man struck by a poisoned arrow would die before learning the archer’s clan, height, complexion, or arrow-feather species, solving speculative cosmology leaves birth, aging, sorrow, and suffering untouched; therefore the Buddha declares only the Four Noble Truths (*dukkha*, its origin, cessation, and path).',
    teachingTakeaway:
      'MN 63 distinguishes *theoretical curiosity* from *therapeutic relevance*: awakening requires treating the arrow of craving first.',
    distractorAnalysis: {
      0: {
        trapName: 'Agnostic Ignorance Projection',
        whyTempting: 'Reads silence as ignorance.',
        refutation: 'In SN 56.31 (*Siṃsapā Sutta*), the Buddha compares what he knows directly to the leaves of the whole forest versus the handful he teaches because it is soteriologically useful.',
      },
      1: {
        trapName: 'Lay-vs.-Monastic Fabrication',
        whyTempting: 'Arbitrary audience split.',
        refutation: 'The *avyākata* are set aside for both lay wanderers (like Vacchagotta) and monks (like Māluṅkyaputta).',
      },
      3: {
        trapName: 'Pure Ineffability Reduction',
        whyTempting: 'Conflates MN 63’s pragmatic argument with MN 72’s semantic argument.',
        refutation: 'In MN 63, the stated reason for setting the questions aside is explicitly pragmatic (*na atthasaṃhitaṃ... na nibbānāya saṃvattati*).',
      },
    },
  },
  {
    id: 'ebp-q163',
    number: 163,
    tier: 'Advanced',
    subfield: 'early-epistemology',
    topic: 'Extinguished Flame and Failure of the Tetralemma',
    sourceAnchor: 'MN 72 (Aggivacchagotta Sutta)',
    stem: 'In MN 72 (Aggivacchagotta Sutta), why does the Buddha say "does not apply" (na upeti) to ALL four options—the Tathāgata "exists," "does not exist," "both exists and does not exist," or "neither exists nor does not exist" after death?',
    options: [
      'Because the Tathāgata transforms into an invisible cosmic energy field floating northward',
      'Because the Buddha wanted to confuse Vacchagotta with paradoxes until he gave up thinking',
      'Because existence/non-existence in saṃsāra is predicated upon grasping the fuel of the five aggregates; once form, feeling, perception, formations, and consciousness are abandoned at the root like a palm stump, spatial-ontological coordinates cease to apply—like asking where an extinguished fire went',
      'Because "neither exists nor does not exist" is actually the true secret metaphysical doctrine',
    ],
    correctIndex: 2,
    correctExplanation:
      'In MN 72, the Buddha asks Vacchagotta: when a fire fed by grass and sticks goes out from lack of fuel, did it go east, west, north, or south? Vacchagotta immediately sees the category error: "does not apply" (*na upeti*). Likewise, any *saṅkhā* (reckoning/designation) by which one defines a Tathāgata—namely the five aggregates—has been cut off at the root (*ucchinnamūlo tālāvatthukato*); freed from aggregate-reckoning (*rūpasaṅkhāvimutto...*), the Tathāgata is profound, immeasurable, hard to fathom like the great ocean.',
    teachingTakeaway:
      'Rejecting all four corners of the tetralemma (*catuṣkoṭi*) is not irrational mysticism—it exposes a false presupposition shared by all four options.',
    distractorAnalysis: {
      0: {
        trapName: 'Subtle-Fuel Eternalism',
        whyTempting: 'Reifies nibbāna into a surviving ethereal substance.',
        refutation: 'Directly contradicts the extinguished-fire analogy where directional relocation *na upeti*.',
      },
      1: {
        trapName: 'Zen-Shock Backprojection',
        whyTempting: 'Reads MN 72 as an irrational kōan tactic.',
        refutation: 'The Buddha uses lucid Socratic analogy (*fire + fuel*) to lead Vacchagotta to rational clarity (*pasīdati*).',
      },
      3: {
        trapName: 'Fourth-Corner Trap',
        whyTempting: 'Mistakes the 4th *koṭi* ("neither exists nor doesn’t") for the Buddha’s view.',
        refutation: 'MN 72 explicitly says *na upeti* to the fourth position just as firmly as to the first three.',
      },
    },
  },
  {
    id: 'ebp-q164',
    number: 164,
    tier: 'Advanced',
    subfield: 'early-epistemology',
    topic: 'Bhikkhunī Khemā on the Immeasurable Tathāgata',
    sourceAnchor: 'SN 44.1 (Khemā Sutta)',
    stem: 'In SN 44.1 (Khemā Sutta), what analogy does the eminent nun Khemā give King Pasenadi to explain why a Tathāgata cannot be measured or categorized after death through the five aggregates?',
    options: [
      'A royal treasury whose gold coins are locked behind seven iron doors',
      'A bird that flies too high for royal archers to shoot down',
      'An accountant able to count the grains of sand in the Ganges or drops of water in the great ocean—since form, feeling, perception, formations, and consciousness by which one might define a Tathāgata have been abandoned, he is profound and immeasurable like the ocean',
      'A secret Sanskrit manuscript written in invisible ink',
    ],
    correctIndex: 2,
    correctExplanation:
      'In SN 44.1 (matching the Buddha’s own reply word for word later when Pasenadi tests him), Bhikkhunī Khemā asks the king whether any royal mathematician could count all the sand grains in the Ganges or all the water-gallons in the great ocean. When he says no, she explains that a Tathāgata released from reckoning by the five aggregates is *gambhīro appameyyo duppariyogāho seyyathāpi mahāsamuddo*—deep, immeasurable, hard to fathom like the great ocean.',
    teachingTakeaway:
      'SN 44.1 highlights both epistemic limits of aggregate-based predication and the canonical authority of enlightened women (*bhikkhunīs*) teaching kings the deepest ontology.',
    distractorAnalysis: {
      0: {
        trapName: 'Hidden-Substance Error',
        whyTempting: 'Suggests a hidden core inside a vault.',
        refutation: 'Khemā uses the *ocean* simile specifically for immeasurability once aggregate-reckonings vanish, not a locked-away soul.',
      },
      1: {
        trapName: 'High-Flight Relocation Myth',
        whyTempting: 'Echoes *Dhp 92* (sky-track of birds) out of context.',
        refutation: 'SN 44.1 specifically uses the Ganges sand and great ocean analogies.',
      },
      3: {
        trapName: 'Esoteric-Text Invention',
        whyTempting: 'Wholly absent from the Nikāyas.',
        refutation: 'The Dhamma is open and non-esoteric (*DN 16*—no closed fist of a teacher).',
      },
    },
  },
  {
    id: 'ebp-q165',
    number: 165,
    tier: 'Intermediate',
    subfield: 'early-epistemology',
    topic: 'Water-Snake and Raft Similes in MN 22',
    sourceAnchor: 'MN 22 (Alagaddūpama Sutta)',
    stem: 'What twin epistemological warnings do the Water-Snake Simile (alagaddūpama) and the Raft Simile (kullūpama) deliver together in MN 22?',
    options: [
      'Avoid studying Dhamma texts completely, and throw away ethics as soon as you begin meditating',
      'Only monks may study texts, while laypeople should focus solely on building physical boats',
      'Learning Dhamma out of pride to win debates and criticize others is like grabbing a venomous snake by the tail (it bites you); conversely, clinging possessively even to wholesome teachings (dhammā) after crossing the flood—instead of using them functionally—violates the instrumental logic of the raft',
      'Wholesome teachings (dhammā) and unwholesome deeds (adhammā) are equally arbitrary illusions',
    ],
    correctIndex: 2,
    correctExplanation:
      'MN 22 opens by rebuking Ariṭṭha and warns against *duggahīta* (wrongly grasped Dhamma): studying *sutta, geyya, veyyākaraṇa...* merely for disputatious blame (*upārambhānisaṃsā*) and debate-victory (*itivādappamokkhānisaṃsā*) backfires like grabbing a water snake wrongly. Later, the Raft Simile (*kullūpama*) teaches that the Dhamma is for crossing over (*nittharaṇatthāya*), not for hoarding (*na gahaṇatthāya*): "Knowing the Dhamma as like a raft, you should abandon even wholesome states (*dhammā pi vo pahātabbā*), how much more unwholesome states (*pageva adhammā*)!"',
    teachingTakeaway:
      'MN 22 guards against both *eristic scholasticism* (weaponizing scripture) and *epistemic hoarding* (clinging to tools after they have done their liberating work).',
    distractorAnalysis: {
      0: {
        trapName: 'Antinomian Premature Abandonment',
        whyTempting: 'Dumps the raft *mid-river* before crossing.',
        refutation: 'In MN 22, one abandons the raft *tiṇṇo pāraṅgato*—"having crossed over and gone to the far shore," never mid-stream.',
      },
      1: {
        trapName: 'Literal Vocational Misreading',
        whyTempting: 'Takes "raft" literally.',
        refutation: 'The raft explicitly represents *dhamma* as a soteriological vehicle.',
      },
      3: {
        trapName: 'Moral-Equivalence Collapse',
        whyTempting: 'Flattens *dhammā* and *adhammā*.',
        refutation: 'Notice the words *pageva adhammā* ("how much more unwholesome states")—*adhammā* are abandoned *first* to build the raft!',
      },
    },
  },
  {
    id: 'ebp-q166',
    number: 166,
    tier: 'Advanced',
    subfield: 'early-epistemology',
    topic: 'Elephant’s Footprint Simile on Withholding Final Certainty',
    sourceAnchor: 'MN 27 (Cūḷahatthipadopama Sutta)',
    stem: 'In MN 27 (Cūḷahatthipadopama Sutta), why does a skilled elephant-tracker still withhold the definitive conclusion "This is a great bull elephant!" even after seeing huge footprints, high bark-scrapings, and broken branches?',
    options: [
      'Because footprints and broken branches belong to female dwarf elephants or tall she-elephants—so indirect inferential signs remain fallible until one sees the bull elephant directly with one’s own eyes',
      'Because elephants do not leave tracks in Indian forests',
      'Because inference is always false and deceptive',
      'Because only a king is legally allowed to identify an elephant',
    ],
    correctIndex: 0,
    correctExplanation:
      'In MN 27, the Buddha uses this vivid tracker analogy to warn Brahmin Jāṇussoṇi against premature final conclusions: even deep ethical purity, jhāna attainments, and psychic recollections of past lives are like *footprints and tree-scrapings* (*tathāgatapada*)—valuable inferential clues, yet still inconclusive (*na tveva tāva niṭṭhaṃ gacchati*) because high attainments also exist in intermediate stages. Only with direct destruction of the influxes (*āsavakkhaya*, the elephant seen face-to-face) does the noble disciple reach definitive certainty (*niṭṭhaṃ gacchati*).',
    teachingTakeaway:
      'MN 27 models disciplined epistemic restraint: treat profound spiritual experiences as encouraging *tracks*, not premature proof of final awakening.',
    distractorAnalysis: {
      1: {
        trapName: 'Factual Absurdity',
        whyTempting: 'Arbitrary filler.',
        refutation: 'The entire sutta hinges on real tracking.',
      },
      2: {
        trapName: 'Radical Skepticism Error',
        whyTempting: 'Conflates fallible clues with useless clues.',
        refutation: 'Tracks genuinely guide the tracker *to* the elephant—they are indispensable guides, just not yet the final proof.',
      },
      3: {
        trapName: 'Political-Gatekeeping Invention',
        whyTempting: 'Irrelevant to MN 27.',
        refutation: 'The tracker is an ordinary forest expert (*nāgavanika*).',
      },
    },
  },
  {
    id: 'ebp-q167',
    number: 167,
    tier: 'Intermediate',
    subfield: 'early-epistemology',
    topic: 'Fourfold Typology of Answering Questions',
    sourceAnchor: 'AN 4.42 (Pañhabyākaraṇa Sutta); DN 33',
    stem: 'According to AN 4.42 (Pañhabyākaraṇa Sutta), what are the four canonical ways a skilled teacher classifies and responds to philosophical or practical questions?',
    options: [
      'True, false, poetic, and mythological',
      'Yes, no, maybe, and secret initiation',
      'Categorical/unqualified answer (ekaṃsa-vyākaraṇīya), analytical/distinguishing answer (vibhajja-vyākaraṇīya), counter-questioning to clarify terms (paṭipucchā-vyākaraṇīya), and setting aside (ṭhapanīya)',
      'Oral answer, written answer, silent nod, and ritual chant',
    ],
    correctIndex: 2,
    correctExplanation:
      'AN 4.42 outlines the Buddha’s famous hermeneutical fourfold matrix: (1) *ekaṃsa-vyākaraṇīya* (direct categorical answer, e.g., "Is form impermanent? Yes"); (2) *vibhajja-vyākaraṇīya* (analytical distinction, e.g., "Is every ascetic rebirth-bound? Distinguish between those with and without clinging"); (3) *paṭipucchā-vyākaraṇīya* (clarifying ambiguous terms via counter-question, e.g., "In relation to what do you ask if consciousness is superior?"); and (4) *ṭhapanīya* (setting aside ill-posed/unhelpful questions like the ten *avyākata*).',
    teachingTakeaway:
      'AN 4.42 shows that early Buddhism possesses a rigorous meta-logic of inquiry: knowing *how* a question must be dissected or set aside is half of wisdom.',
    distractorAnalysis: {
      0: {
        trapName: 'Literary-Genre Swap',
        whyTempting: 'Unrelated literary categories.',
        refutation: 'AN 4.42 classifies response-strategies, not literary genres.',
      },
      1: {
        trapName: 'Vague Agnostic/Esoteric Mix',
        whyTempting: 'Confuses analytical clarity with hedging or secrecy.',
        refutation: 'Setting aside (*ṭhapanīya*) exposes conceptual misfires transparently rather than hiding secrets.',
      },
      3: {
        trapName: 'Medium-Over-Method Error',
        whyTempting: 'Focuses on delivery format.',
        refutation: 'The four modes concern logical-pragmatic structure.',
      },
    },
  },
  {
    id: 'ebp-q168',
    number: 168,
    tier: 'Expert',
    subfield: 'early-epistemology',
    topic: 'Devadaha Critique of Five Grounds Against Jains',
    sourceAnchor: 'MN 101 (Devadaha Sutta)',
    stem: 'In MN 101 (Devadaha Sutta), how does the Buddha empirically dismantle the Nigaṇṭha claim that present painful austerities automatically burn off past bad kamma, even without relying on their scripture?',
    options: [
      'By appealing to a newer Vedic scripture revealed only to Sakyans',
      'By agreeing that pain burns karma, but claiming Jain fasting is not painful enough',
      'By asking ten empirical questions about whether they personally know they existed before, did bad deeds, burned off exact amounts of dukkha, or know what pain remains—exposing that their doctrine rests solely on the five fallible grounds (faith, approval, hearsay, reasoning, reflective bias) without direct verification',
      'By declaring that physical pain is merely an illusion of matter',
    ],
    correctIndex: 2,
    correctExplanation:
      'In MN 101, the Buddha first cross-examines the Nigaṇṭhas on direct epistemic access: do you know whether you existed in the past, what specific deeds you did, how much dukkha was exhausted, or what remains? When they admit "No," he observes that their thesis rests purely on the five fallible grounds (*saddhā, ruci, anussava, ākāraparivitakka, diṭṭhinijjhānakhanti*)—which can turn out hollow and false—and pairs this with his own empirical experiment showing effort is fruitful when rooted in abandoning *kāmacchanda* and *saṅkhārā*, not self-torture.',
    teachingTakeaway:
      'MN 101 turns epistemological accountability directly into clinical testing of soteriological claims: if you cannot observe the mechanism, you cannot guarantee the cure.',
    distractorAnalysis: {
      0: {
        trapName: 'Competing-Revelation Error',
        whyTempting: 'Assumes sectarian debate means trading holy books.',
        refutation: 'The Buddha never counters rival scriptures by demanding blind faith in his own.',
      },
      1: {
        trapName: 'Escalation-of-Pain Misreading',
        whyTempting: 'Assumes the Buddha wanted harder austerities.',
        refutation: 'MN 101 explicitly characterizes painful striving as *saphala* only when abandoning unwholesome states smoothly, contrasting it with fruitless self-torture.',
      },
      3: {
        trapName: 'Pain-Denial Idealism',
        whyTempting: 'Projects later illusionism.',
        refutation: 'Painful *vedanā* is empirically real in the Nikāyas; what is rejected is its *soteriological efficacy* as penance.',
      },
    },
  },
  {
    id: 'ebp-q169',
    number: 169,
    tier: 'Expert',
    subfield: 'early-epistemology',
    topic: 'Phenomenological Diagnosis of 62 Views in Brahmajāla',
    sourceAnchor: 'DN 1 (Brahmajāla Sutta)',
    stem: 'In DN 1 (Brahmajāla Sutta), rather than inventing a sixty-third metaphysical system to refute the sixty-two eternalist and annihilationist views, how does the Buddha neutralize all sixty-two at once?',
    options: [
      'By proving logically that the universe is exactly 10,000 years old',
      'By banning monks from remembering meditation experiences',
      'By showing that all sixty-two speculative views arise strictly conditioned by sensory contact (phassa) and feeling (vedanā) paired with craving—so directly seeing the arising, passing, gratification, danger, and escape of the six bases of contact frees one without needing to adopt any speculative corner',
      'By declaring all sixty-two views equally true from different angles',
    ],
    correctIndex: 2,
    correctExplanation:
      'DN 1 is a tour de force of epistemological phenomenology: it classifies 62 views (eternalists who over-extrapolate limited past-life recall; partial-eternalists; logic-choppers *takkī*; eel-wrigglers; annihilationists), and then reveals their *common condition*: *tad api phassapaccayā* ("even that view is conditioned by sensory contact!"). Without *phassa*, none of those views could arise; knowing the six *phassāyatanā* as they really are (*yathābhūtaṃ*) liberates the Tathāgata beyond the net of views (*diṭṭhijāla*).',
    teachingTakeaway:
      'DN 1 diagnoses metaphysics through cognitive genealogy: even grand cosmic theories are symptoms of *phassa*, *vedanā*, and *taṇhā*.',
    distractorAnalysis: {
      0: {
        trapName: '63rd-System Trap',
        whyTempting: 'Assumes refuting theories requires offering a rival cosmology.',
        refutation: 'DN 1 explicitly steps outside the *net* (*jāla*) rather than weaving another thread inside it.',
      },
      1: {
        trapName: 'Anti-Memory Prohibition',
        whyTempting: 'Notices past-life recall misled eternalists in DN 1.',
        refutation: 'Past-life recall itself is a valid *abhiññā*—the error was *false over-generalization* ("what I remember is eternal") from partial data.',
      },
      3: {
        trapName: 'Relativist Perspectivism',
        whyTempting: 'Projects Jain *anekāntavāda* synthesis.',
        refutation: 'DN 1 treats all 62 as *entanglements* rooted in *avijjā* and *taṇhā*, not partial facets of truth.',
      },
    },
  },
  {
    id: 'ebp-q170',
    number: 170,
    tier: 'Advanced',
    subfield: 'early-epistemology',
    topic: 'Epistemic Middle Way in Kaccānagotta Sutta',
    sourceAnchor: 'SN 12.15 (Kaccānagotta Sutta)',
    stem: 'In SN 12.15 (Kaccānagotta Sutta), how does Right View avoid both ontological poles—absolute "existence" (atthitā) and absolute "non-existence" (natthitā)?',
    options: [
      'By asserting that things both totally exist and totally do not exist simultaneously',
      'By concluding that nothing can ever be known with certainty',
      'By declaring the physical world completely nonexistent like a hallucination',
      'Through direct insight into conditioned arising (lokasamudaya)—which dispels "non-existence"—paired with direct insight into conditioned cessation (lokanirodha)—which dispels "existence"—leaving only arising and ceasing of dukkha via Dependent Origination',
    ],
    correctIndex: 3,
    correctExplanation:
      'Cited centuries later by Nāgārjuna (*MMK* 15.7), SN 12.15 defines Right View as stepping between *sabbaṃ atthīti* ("everything exists [substantially]") and *sabbaṃ natthīti* ("nothing exists"): when one sees with right wisdom *lokasamudaya* (how the world/experience actually arises in dependence), the notion of *non-existence* does not occur; when one sees *lokanirodha* (how it ceases), the notion of *existence* (permanence/substantiality) does not occur—so one avoids clinging to any self.',
    teachingTakeaway:
      'SN 12.15 grounds the Middle Way epistemically in *empirical observation of arising and ceasing*, preempting both eternalist substance and nihilistic void.',
    distractorAnalysis: {
      0: {
        trapName: 'Dialetheic Synthesis Error',
        whyTempting: 'Reads "middle" as combining both extremes.',
        refutation: '*Majjhena dhammaṃ deseti* rejects *ubho ante* (both extremes) rather than fusing them.',
      },
      1: {
        trapName: 'Pyrrhonian Skepticism',
        whyTempting: 'Mistakes non-reification for skepticism.',
        refutation: 'Kaccānagotta gains positive *sammā-diṭṭhi*—clear knowing without perplexity (*na kaṅkhati na vicikicchati*).',
      },
      2: {
        trapName: 'Subjective-Illusion Collapse',
        whyTempting: 'Slides straight into *sabbaṃ natthīti*.',
        refutation: 'SN 12.15 explicitly rules out *natthitā* via real conditioned arising (*lokasamudaya*).',
      },
    },
  },
  {
    id: 'ebp-q171',
    number: 171,
    tier: 'Intermediate',
    subfield: 'early-epistemology',
    topic: 'Four Grounds for Assessing Character Over Time',
    sourceAnchor: 'AN 4.192 (Ṭhāna Sutta); Ud 6.2',
    stem: 'In AN 4.192 (Ṭhāna Sutta), why does the Buddha warn King Pasenadi against judging the inner purity of ascetics merely from ragged robes, silence, or outward demeanor, naming four concrete tests instead?',
    options: [
      'A person’s virtue (sīla) is known by living together, integrity (soceyya) by dealings/transactions, fortitude (thāma) in misfortune, and wisdom (paññā) through repeated conversation—each over a long time with close attention',
      'One must inspect their horoscope, palm lines, dietary strictness, and clan lineage',
      'Outward silence and emaciation always guarantee inner Arahantship',
      'Only a Buddha can ever judge anyone’s character; ordinary people should never evaluate teachers or companions',
    ],
    correctIndex: 0,
    correctExplanation:
      'When King Pasenadi assumes a procession of dusty, silent wanderers must be Arahants, the Buddha reminds him in AN 4.192 (and Ud 6.2) that royal spies sometimes wear ascetic disguise! Genuine character is empirically knowable only via four longitudinal contexts: *saṃvāsena sīlaṃ* (virtue by living together), *saṃvohārena soceyyaṃ* (honesty/purity through practical dealings), *āpadāsu thāmo* (resilience in adversity), and *sākacchāya paññā* (wisdom through sustained dialogue)—all conditioned by *dīghena addhunā* (a long time) and *manasikāro* (attentive observation by the wise).',
    teachingTakeaway:
      'Early Buddhist social epistemology rejects spiritual theatre ("costume holiness") in favor of longitudinal behavioral verification.',
    distractorAnalysis: {
      1: {
        trapName: 'Divinatory / Caste Substitution',
        whyTempting: 'Reflects Brahmanical/folk assessment habits.',
        refutation: 'All four *ṭhānas* in AN 4.192 are interpersonal empirical observations.',
      },
      2: {
        trapName: 'Appearance-Equivalence Fallacy',
        whyTempting: 'Pasenadi’s exact mistake in Ud 6.2.',
        refutation: 'The Buddha explicitly exposes Pasenadi’s error as judging by external costume.',
      },
      3: {
        trapName: 'Moral-Judgment Paralysis',
        whyTempting: 'Assumes only omniscience allows discernment.',
        refutation: 'AN 4.192 empowers ordinary wise people (*viññunā*) to evaluate integrity empirically.',
      },
    },
  },
  {
    id: 'ebp-q172',
    number: 172,
    tier: 'Advanced',
    subfield: 'early-epistemology',
    topic: 'Critique of Groundless Talk in MN 79 & DN 9',
    sourceAnchor: 'MN 79 (Cūḷasakuludāyi Sutta); DN 9 (Poṭṭhapāda Sutta)',
    stem: 'In MN 79 and DN 9, why does the Buddha mock claims about an "exclusively pleasant world" or an "entirely happy self" as "appāṭihīrakataṃ bhāsitaṃ" (unsubstantiated, laughable talk)?',
    options: [
      'Because he compares the speaker to a man proclaiming love for the "most beautiful woman in the country" while admitting he has no idea of her caste, name, height, complexion, or village',
      'Because happiness does not exist anywhere in human experience',
      'Because philosophical dialogue is inappropriate in royal parks',
      'Because the speaker failed to chant Vedic meters correctly',
    ],
    correctIndex: 0,
    correctExplanation:
      'In MN 79 (to Udāyi) and DN 9 (to Poṭṭhapāda), when rivals assert an unobservable "exclusively pleasant world" (*ekantasukho loko*) or an unseen supreme self, the Buddha asks whether they have *personally seen or experienced* it or know a direct path to it. When they admit "No," he compares their discourse to a man professing deep passion for *janapadakalyāṇī* ("the beauty queen of the land") without knowing her appearance, family, or whereabouts—exposing metaphysical assertions detached from direct experience as *appāṭihīrakataṃ* (unfounded/groundless).',
    teachingTakeaway:
      'The *janapadakalyāṇī* parable is the Buddha’s sharpest epistemic razor against vacuous metaphysical speculation divorced from experiential evidence.',
    distractorAnalysis: {
      1: {
        trapName: 'Pessimistic Denial',
        whyTempting: 'Assumes Buddhism denies all joy.',
        refutation: 'In MN 79 itself, the Buddha affirms higher *jhānic* happiness (*ekantasukha* states experienced directly), contrasting verified experience with speculative hearsay.',
      },
      2: {
        trapName: 'Venue Fabrication',
        whyTempting: 'Arbitrary social rule.',
        refutation: 'Both MN 79 and DN 9 take place openly in parks with wanderers.',
      },
      3: {
        trapName: 'Prosodic Pedantry',
        whyTempting: 'Vedic ritual critique.',
        refutation: 'The critique targets lack of empirical grounding (*jānaṃ passaṃ*), not pronunciation.',
      },
    },
  },
  {
    id: 'ebp-q173',
    number: 173,
    tier: 'Intermediate',
    subfield: 'early-epistemology',
    topic: 'Truth, Benefit, and Timing Matrix in MN 58',
    sourceAnchor: 'MN 58 (Abhayarājakumāra Sutta)',
    stem: 'In MN 58 (Abhayarājakumāra Sutta), what three variables govern which statements the Tathāgata utters—and under what exact condition will he utter a statement that displeases the listener?',
    options: [
      'He only speaks statements that please listeners, never anything uncomfortable',
      'He prioritizes whether a statement wins political alliances over whether it is true',
      'He speaks harsh insults whenever someone disagrees with him in debate',
      'He tests statements across Truth/Falsity, Beneficial/Unbeneficial, and Pleasing/Displeasing: he NEVER speaks false or unbeneficial words; he speaks factual, beneficial words that are displeasing only if he knows the right time—out of compassion, like extracting a pebble choking an infant’s throat',
    ],
    correctIndex: 3,
    correctExplanation:
      'When Prince Abhaya asks (at Nigaṇṭha Nātaputta’s prompting) whether the Buddha ever utters words displeasing to others, the Buddha rejects a simplistic yes/no (*vibhajja-vyākaraṇīya*!) and lays out six combinations of (true vs. untrue) × (beneficial *atthasaṃhita* vs. unbeneficial) × (pleasing vs. displeasing). Of the six, he utters ONLY two: words that are true and beneficial—whether pleasing OR displeasing—knowing the right time (*kālaññū*) strictly out of compassion (*anukampā*), just as a loving parent pulls a stick or pebble from a child’s mouth even if it draws a little blood.',
    teachingTakeaway:
      'MN 58 unites epistemic veracity (*bhūta, taccha*), consequential ethics (*atthasaṃhita*), and compassionate timing (*kālaññū*), proving compassion is not sugary people-pleasing.',
    distractorAnalysis: {
      0: {
        trapName: 'Nice-Only Distortion',
        whyTempting: 'Abhaya’s trap set by the Jains.',
        refutation: 'Would prevent a teacher from ever correcting harmful delusion.',
      },
      1: {
        trapName: 'Machiavellian Pragmatism',
        whyTempting: 'Sacrifices truth for utility.',
        refutation: 'MN 58 strictly rules out all untrue (*abhūta, ataccha*) speech, even if beneficial or pleasing.',
      },
      2: {
        trapName: 'Harshness License',
        whyTempting: 'Justifies verbal aggression as "brutal honesty."',
        refutation: 'Must satisfy *atthasaṃhita* (genuinely beneficial), *kālaññū* (timely), and *anukampā* (compassion, like rescuing a choking child).',
      },
    },
  },
  {
    id: 'ebp-q174',
    number: 174,
    tier: 'Expert',
    subfield: 'early-epistemology',
    topic: 'Sabba Sutta: Experience Bounds the "All"',
    sourceAnchor: 'SN 35.23 (Sabba Sutta)',
    stem: 'In SN 35.23 (Sabba Sutta), what does the Buddha define as "the All" (sabba), and why does he warn that anyone claiming to reject this All and set forth another "All" engages in mere empty speech (vācāvatthukam eva)?',
    options: [
      'The All is the Vedic creator god Brahmā; rejecting him is heresy',
      'The All excludes mental thoughts and deals only with the five physical senses',
      'The All is exclusively physical atoms invisible to the mind',
      'The All is strictly the six internal sense-bases and six external sense-objects (eye & forms through mind & mental phenomena); positing a realm entirely beyond any sensory or mental experience exceeds the bounds of knowable reality (avisayasmiṃ)',
    ],
    correctIndex: 3,
    correctExplanation:
      'In SN 35.23, the Buddha defines *sabbaṃ* phenomenologically: eye and forms, ear and sounds, nose and odors, tongue and tastes, body and tangibles, mind (*mano*) and mental phenomena (*dhammā*). Anyone claiming "setting aside this All, I proclaim another All" speaks empty words (*vācāvatthuka*) and faces perplexity when questioned, because any proposed "beyond" lies outside every possible domain of cognition (*avisayasmiṃ*).',
    teachingTakeaway:
      'SN 35.23 is early Buddhism’s empirical-phenomenological boundary: philosophy investigates *lived experience* across the six sense doors, never transcendent entities unmanifest to mind or senses.',
    distractorAnalysis: {
      0: {
        trapName: 'Theistic Ontology',
        whyTempting: 'Upaniṣadic *sarvam idam brahma* echo.',
        refutation: 'SN 35.23 deliberately replaces cosmic substance with the twelve *āyatanas*.',
      },
      1: {
        trapName: 'Five-Sense Empiricism',
        whyTempting: 'Locks Buddhism into Lockean five-sense empiricism.',
        refutation: 'Including *mano-dhammā* makes contemplative introspection and mathematical/ethical insight integral parts of experience.',
      },
      2: {
        trapName: 'Physicalist Truncation',
        whyTempting: 'Omits *mano* and *dhammā*.',
        refutation: 'Mind and mental phenomena are explicitly the sixth pair inside *sabbaṃ*.',
      },
    },
  },
  {
    id: 'ebp-q175',
    number: 175,
    tier: 'Advanced',
    subfield: 'early-epistemology',
    topic: 'Diṭṭhi-Rāga and Non-Clinging to Views in Aṭṭhakavagga',
    sourceAnchor: 'Sn 4.9 (Māgandiya Sutta); Sn 4.5 (Paramatthaka Sutta)',
    stem: 'In the Aṭṭhakavagga (Sn 4.5, Sn 4.9), how does the Buddha diagnose ideological fanaticism ("Nothing else is pure; my view alone is supreme") without endorsing relativistic indifference?',
    options: [
      'He declares that all contradictory views are equally liberating',
      'He replaces views with devotion to Vedic fire sacrifice',
      'He commands followers never to hold any ethical preference whatsoever',
      'He diagnoses attachment to views (diṭṭhi-rāga) as rooted in conceit and sensory-cognitive grasping ("comparing oneself as equal, inferior, or superior")—so the sage who sees rightly neither idolizes views as absolute purity nor enters sectarian quarrels',
    ],
    correctIndex: 3,
    correctExplanation:
      'Throughout the *Aṭṭhakavagga* (Sn 4.3, 4.5, 4.9, 4.12), the Buddha critiques sectarian debaters who proclaim *idam eva saccaṃ, mogham aññaṃ* ("only this is true, anything else is worthless") and measure rivals as equal, inferior, or superior (*vidhāsu na vikampati*). Importantly, this is NOT relativism: the sage abandons *clinging to views* (*diṭṭhupādāna* / *diṭṭhi-nissaya*) precisely because purity comes from directly seeing the cessation of craving (*bhava-taṇhā* and *vibhava-taṇhā*), not by winning verbal turf wars.',
    teachingTakeaway:
      'Rejecting *attachment to views* (*diṭṭhi-rāga*) is the antidote to dogmatism—not an excuse for anything-goes relativism.',
    distractorAnalysis: {
      0: {
        trapName: 'Relativist Misreading of Aṭṭhakavagga',
        whyTempting: 'Some scholars misread Sn 4 as total Pyrrhonian skepticism.',
        refutation: 'Even Sn 4 affirms concrete liberation from greed, conceit, and becoming (*dukkhassa antakaro*), distinguishing wise discernment from clinging.',
      },
      1: {
        trapName: 'Vedic Regression',
        whyTempting: 'Māgandiya’s own initial assumption of external purity.',
        refutation: 'Sn 4.9 explicitly rejects external purity (*nāññena suddhi*).',
      },
      2: {
        trapName: 'Ethical Indifference',
        whyTempting: 'Confuses relinquishing *diṭṭhi-rāga* with abandoning *sīla*.',
        refutation: 'The *muni* in Sn 4 maintains impeccable harmlessness and self-restraint.',
      },
    },
  },
  {
    id: 'ebp-q176',
    number: 176,
    tier: 'Intermediate',
    subfield: 'early-epistemology',
    topic: 'Mahāpadesā: Four Great References for Authenticating Teachings',
    sourceAnchor: 'DN 16 (Mahāparinibbāna Sutta); AN 4.180',
    stem: 'In DN 16 and AN 4.180, when someone claims "I heard this directly from the Buddha / from an elder / from learned monks," what method do the Four Great References (cattāro mahāpadesā) prescribe?',
    options: [
      'Accept it immediately if the speaker holds a high monastic title, or reject it harshly if the speaker is junior',
      'Accept every statement that mentions emptiness regardless of ethical content',
      'Cast lots in front of a stūpa to decide authenticity',
      'Neither blindly accept nor blindly scorn the claim; carefully note the exact words and compare/collate them against the Sutta and Vinaya (suttē otāretabbāni vinayē sandassetabbāni)—accepting them as Buddhavacana only if they harmonize',
    ],
    correctIndex: 3,
    correctExplanation:
      'Anticipating post-parinibbāna transmission disputes, DN 16 and AN 4.180 establish the *Mahāpadesā* ("Four Great Authorities/References"): even if someone invokes the Buddha himself, a senior Saṅgha, learned elders, or a single specialist scholar, one must *n’eva abhinanditabbaṃ na paṭikkositabbaṃ* (neither applaud nor scorn prematurely), but take the phrasing carefully and test whether it fits in the Suttas (*sutte otāretabbāni*) and appears in the Vinaya (*vinaye sandassetabbāni*).',
    teachingTakeaway:
      'Early Buddhism institutionalized *intersubjective textual-ethical falsifiability* rather than infallible papal or institutional decree.',
    distractorAnalysis: {
      0: {
        trapName: 'Status-Driven Epistemology',
        whyTempting: 'Reverts to *bhabbarūpatā* or *garu* authority.',
        refutation: 'The entire point of *Mahāpadesā* is that even invoking the Buddha or renowned elders does not bypass verification against Sutta and Vinaya.',
      },
      1: {
        trapName: 'Slogan-Based Validation',
        whyTempting: 'Ignores Vinaya ethical harmony.',
        refutation: 'Both Sutta harmony and Vinaya alignment are explicitly required.',
      },
      2: {
        trapName: 'Divinatory Chance',
        whyTempting: 'Unrelated ritual practice.',
        refutation: 'DN 16 prescribes disciplined textual-doctrinal cross-checking.',
      },
    },
  },
  {
    id: 'ebp-q177',
    number: 177,
    tier: 'Basic',
    subfield: 'lay-civic-monastic-ethics',
    topic: 'Lay Ethical Hygiene & Wealth Dissipation in DN 31',
    sourceAnchor: 'DN 31 (Siṅgālovāda Sutta)',
    stem: 'Before mapping the six relational directions in DN 31 (Siṅgālovāda Sutta), what structural foundation of practical lay ethics does the Buddha teach young Siṅgāla?',
    options: [
      'Selling all property immediately and retreating to a Himalayan cave',
      'Giving 100% of household income to royal tax collectors',
      'Performing morning water-offerings while reciting Sanskrit astronomy',
      'Abandoning the four defilements of action (killing, stealing, sexual misconduct, lying), avoiding the four biases (desire, hatred, delusion, fear), and avoiding six channels that dissipate wealth (intoxicants, roaming streets at odd hours, frequenting shows, gambling, bad companions, and laziness)',
    ],
    correctIndex: 3,
    correctExplanation:
      'Often called the "Householder’s Vinaya" (*gihi-vinaya*), DN 31 systematically protects lay flourishing before even addressing social reciprocity: (1) abstaining from four *kamma-kilesā* (taking life, taking what is not given, sexual misconduct, lying); (2) avoiding four *agati* (partiality via desire, hatred, delusion, fear); and (3) guarding against six *apāyamukhāni* (alcohol/intoxicants, nocturnal street-roaming, addictive entertainments, gambling, toxic associates, and habitual idleness)—showing each with six concrete practical consequences.',
    teachingTakeaway:
      'DN 31 grounds social responsibility in personal self-governance, sobriety, and financial realism—not ascetic flight.',
    distractorAnalysis: {
      0: {
        trapName: 'Monastic-Only Misprojection',
        whyTempting: 'Assumes Buddhism has no genuine lay path.',
        refutation: 'DN 31 explicitly outlines thriving, responsible householder life.',
      },
      1: {
        trapName: 'Absurd Civic Exaggeration',
        whyTempting: 'Unrelated fiscal claim.',
        refutation: 'DN 31 counsels balanced wealth-stewardship (*bhogānaṃ ādiya*), not impoverishment.',
      },
      2: {
        trapName: 'Literal Siṅgāla Ritual',
        whyTempting: 'Siṅgāla’s initial superstitious water-worship.',
        refutation: 'The Buddha explicitly reorients him away from blind ritual.',
      },
    },
  },
  {
    id: 'ebp-q178',
    number: 178,
    tier: 'Basic',
    subfield: 'lay-civic-monastic-ethics',
    topic: 'Four False Friends vs. Four True Friends in DN 31',
    sourceAnchor: 'DN 31 (Siṅgālovāda Sutta)',
    stem: 'How does DN 31 train a householder to distinguish "false friends" (amitta-patirūpaka) from genuine "good-hearted friends" (suhada mitta)?',
    options: [
      'True friends are always from one’s own caste and praise everything one does',
      'False friends are solely people who practice different religions',
      'True friends lend money with 50% monthly interest and encourage gambling',
      'False friends fall into four types—takers (aññadatthuhara), smooth-talkers (vacīparama), flatterers (anuppiyabhāṇī), and ruin-companions (apāyasahāya)—whereas true friends are helpers in distress (upakāra), steadfast in good and bad times (samānasukhadukkha), wise counselors of what is beneficial (atthakkhāyī), and compassionate sympathizers (anukampaka)',
    ],
    correctIndex: 3,
    correctExplanation:
      'DN 31 provides one of antiquity’s sharpest interpersonal diagnostics. Four *false* friends masquerade as allies: the *taker* (gives little, wants much, acts out of fear or self-interest), the *mere talker* (offers past/future/empty favors yet drops out when needed), the *flatterer* (approves both your bad and good acts, praises to your face, backbites behind), and the *ruin-mate* (encourages drink, late nights, shows, gambling). Four *true* friends guard you when heedless, share resources in hardship, restrain you from harm (*pāpā nivāreti*), and rejoice in your prosperity.',
    teachingTakeaway:
      'DN 31 defines friendship not by sycophancy or clan loyalty, but by moral courage, reliability under stress, and care for long-term well-being.',
    distractorAnalysis: {
      0: {
        trapName: 'Caste / Echo-Chamber Error',
        whyTempting: 'Mistakes flattery for loyalty.',
        refutation: 'Unqualified approval of bad deeds is explicitly classified as *anuppiyabhāṇī* (the false flatterer).',
      },
      1: {
        trapName: 'Sectarian Prejudice',
        whyTempting: 'Confuses ethical character with creed.',
        refutation: 'All eight types are defined purely by behavioral integrity and care.',
      },
      2: {
        trapName: 'Predatory Finance / Vice Mix',
        whyTempting: 'Contradicts *apāyasahāya* warning.',
        refutation: 'Encouraging gambling is explicitly marked as a false ruin-companion.',
      },
    },
  },
  {
    id: 'ebp-q179',
    number: 179,
    tier: 'Intermediate',
    subfield: 'lay-civic-monastic-ethics',
    topic: 'Employer–Employee Reciprocity in DN 31',
    sourceAnchor: 'DN 31 (Siṅgālovāda Sutta)',
    stem: 'In DN 31’s "nadir" (heṭṭhimā disā) relationship between masters/employers and servants/workers, what five concrete duties bind the employer—far beyond mere avoidance of physical cruelty?',
    options: [
      'Assigning work strictly by birth-caste and paying only once a year',
      'Treating laborers as disposable property with no reciprocal obligations',
      'Prohibiting workers from eating until the employer sleeps',
      'Assigning tasks according to strength/capacity (yathābalaṃ kammantasaṃvidhāna), providing adequate food and wages, caring for them during sickness, sharing rare delicacies, and granting timely leave/rest (samaye vossajjana)',
    ],
    correctIndex: 3,
    correctExplanation:
      'While ancient societies often treated servants as mere instruments, DN 31 enshrines dignified fivefold labor ethics for employers: (1) matching workload to actual capacity (*yathābalaṃ*); (2) providing proper food and wages (*bhattavetanānuppadāna*); (3) nursing/medical care when ill (*gilānupaṭṭhāna*); (4) sharing special delicacies (*acchariyānaṃ rasānaṃ saṃvibhāga*); and (5) releasing them from work at appropriate times / granting holidays (*samaye vossajjana*). Workers reciprocate with punctuality, honesty, competence, and goodwill.',
    teachingTakeaway:
      'DN 31 models early Buddhist economic justice as reciprocal dignity: humane workload, fair wages, healthcare, shared abundance, and rest.',
    distractorAnalysis: {
      0: {
        trapName: 'Caste-Labor Projection',
        whyTempting: 'Reflects *Manusmṛti*-style hierarchy.',
        refutation: 'DN 31 grounds labor ethics in individual capacity (*yathābalaṃ*) and mutual care, never birth caste.',
      },
      1: {
        trapName: 'One-Way Obedience Error',
        whyTempting: 'Assumes only workers have duties.',
        refutation: 'Every one of the six directions in DN 31 is strictly bidirectional (five duties each way).',
      },
      2: {
        trapName: 'Feudal Servitude Norm',
        whyTempting: 'Historical norm the Buddha actively reforms.',
        refutation: 'Contradicts sharing delicacies and timely rest.',
      },
    },
  },
  {
    id: 'ebp-q180',
    number: 180,
    tier: 'Advanced',
    subfield: 'lay-civic-monastic-ethics',
    topic: 'Structural Poverty-Crime Cascade in Cakkavatti-sīhanāda',
    sourceAnchor: 'DN 26 (Cakkavatti-sīhanāda Sutta)',
    stem: 'In DN 26 (Cakkavatti-sīhanāda Sutta), what chain of political-economic causation triggers the collapse of civic morality, rising violent crime, and shrinking human flourishing?',
    options: [
      'Citizens failing to memorize enough Vedic sacrifices to rain-gods',
      'An inevitable cosmic astrological curse unconnected to human policy',
      'Monastics refusing to crown the king with divine oil',
      'A ruler failing to provide wealth/capital to the destitute (adhanānaṃ dhane ananuppadīyamāne) → widespread poverty → theft → the king first giving money to thieves, then swinging blindly to harsh capital punishment → thieves arming themselves and murdering victims to silence witnesses',
    ],
    correctIndex: 3,
    correctExplanation:
      'DN 26 presents a stunningly modern sociological diagnosis: when a successor king governs by his own whim and fails to distribute resources to the poor (*adhanānaṃ dhane ananuppadīyamāne*), poverty spreads (*dāliddiyaṃ vepullam agamāsi*), which breeds theft. When the king reacts erratically—first rewarding a thief with cash (encouraging copycats), then abruptly swinging to execution—criminals conclude "we must carry sharp swords and kill those we rob so none can identify us." Poverty → lethal policing → escalation of violence.',
    teachingTakeaway:
      'DN 26 treats crime as an emergent failure of economic distribution and erratic state violence, not innate moral depravity of the poor.',
    distractorAnalysis: {
      0: {
        trapName: 'Ritual-Disaster Causation',
        whyTempting: 'Traditional Vedic framing.',
        refutation: 'DN 26 attributes collapse purely to economic neglect and misgovernance.',
      },
      1: {
        trapName: 'Cosmic Fatalism',
        whyTempting: 'Reads declining lifespans as automatic destiny.',
        refutation: 'The cascade is explicitly triggered by a concrete policy decision (*adhanānaṃ dhane ananuppadīyamāne*).',
      },
      2: {
        trapName: 'Theocratic Coronation Myth',
        whyTempting: 'Confuses Buddhist kingship with divine right.',
        refutation: 'Kingship relies on *dhamma* policy and advisory wisdom, not priestly coronation magic.',
      },
    },
  },
  {
    id: 'ebp-q181',
    number: 181,
    tier: 'Intermediate',
    subfield: 'lay-civic-monastic-ethics',
    topic: 'Wheel-Turning Monarch’s Ecological & Civic Duties',
    sourceAnchor: 'DN 26 (Cakkavatti-sīhanāda Sutta)',
    stem: 'When the noble Wheel-Turning Monarch (Cakkavattī) asks the sage what constitutes "noble wheel-turning conduct" (ariya cakkavattivatta) in DN 26, which duties define righteous governance?',
    options: [
      'Conquering neighboring kingdoms by surprise attack and taxing farmers heavily',
      'Abolishing all laws and leaving the realm without civic protection',
      'Building monumental tombs while forbidding public criticism',
      'Establishing righteous guard and protection (dhammikaṃ rakkhāvaraṇaguttiṃ) for royal household, army, nobles, vassals, brahmins/householders, town and country folk, ascetics, AND even beasts and birds (migapakkhīsu); preventing wrongdoing; alleviating poverty; and consulting wise renunciants',
    ],
    correctIndex: 3,
    correctExplanation:
      'The royal sage in DN 26 defines *cakkavattivatta* through five pillars: (1) revering and relying on *Dhamma*; (2) providing just protection not only across every human class (urban, rural, clergy) but explicitly extending ecological care to *migapakkhīsu* ("beasts and birds"); (3) ensuring no crime (*adhamma*) spreads in the realm; (4) giving wealth to the destitute (*adhanānaṃ dhanam anuppadeyyāsi*); and (5) periodically approaching virtuous ascetics to ask what is wholesome and what leads to long-term welfare.',
    teachingTakeaway:
      'Early Buddhist political ethics integrates economic security, multi-class inclusion, non-human ecological protection (*migapakkhīsu*), and ethical accountability to independent sages.',
    distractorAnalysis: {
      0: {
        trapName: 'Arthaśāstra Realpolitik Mix',
        whyTempting: 'Reflects Kautilyan expansionism.',
        refutation: 'A true *cakkavattī* conquers *adandena asatthena dhammena* ("without rod or sword, by righteousness").',
      },
      1: {
        trapName: 'Anarchic Abdication',
        whyTempting: 'Confuses non-violence with zero governance.',
        refutation: '*Rakkhāvaraṇagutti* ("righteous guard and protection") is explicitly mandated.',
      },
      2: {
        trapName: 'Monumental Despotism',
        whyTempting: 'Ancient imperial vanity.',
        refutation: 'Opposite of *dhammika* stewardship.',
      },
    },
  },
  {
    id: 'ebp-q182',
    number: 182,
    tier: 'Advanced',
    subfield: 'lay-civic-monastic-ethics',
    topic: 'Satirical Critique of Mouth-Born Caste in Aggañña',
    sourceAnchor: 'DN 27 (Aggañña Sutta)',
    stem: 'In DN 27 (Aggañña Sutta), what concrete empirical observation does the Buddha invoke right at the beginning to expose the Brahmanical claim that Brahmins are "born from Brahmā’s mouth" (brahmuno mukhato jātā)?',
    options: [
      'Ancient Sanskrit inscriptions proving Brahmins arrived from central Asia',
      'That Vedic hymns cannot be spoken in the Magadhan language',
      'That only Khattiyas have physical bodies while Brahmins are made of light',
      'That Brahmin women are visibly seen menstruating, conceiving, giving birth, and nursing infants just like everyone else—making the "mouth-born" myth a direct slander against reality',
    ],
    correctIndex: 3,
    correctExplanation:
      'Addressing two Brahmin novices (Vāseṭṭha and Bhāradvāja) ostracized by their peers, the Buddha replies with pointed empirical irony: Brahmins boast "we are white caste, true heirs of Brahmā, born from his mouth," forgetting (*aporāṇaṃ asarantā*) that *brāhmaṇiyo pi dissanti utuniyo pi gabbhiniyo pi vijāyamānā pi pāyamānā pi* ("Brahmin women are plainly seen having periods, becoming pregnant, giving birth, and nursing!"). Thus Brahmins are born of human wombs (*yonijā*), not Brahmā’s mouth, and good/bad kamma occurs equally across all four castes.',
    teachingTakeaway:
      'DN 27 uses empirical biology and dry humor to puncture religious birth-supremacy before giving its evolutionary-contractual account of society.',
    distractorAnalysis: {
      0: {
        trapName: 'Modern Historiography Anachronism',
        whyTempting: 'Projects 19th-century Aryan migration debate.',
        refutation: 'DN 27 uses universally observable human birth physiology, not philological history.',
      },
      1: {
        trapName: 'Linguistic Dispute Error',
        whyTempting: 'Unrelated to DN 27’s opening.',
        refutation: 'The opening specifically dismantles *mukhato jātā* ("mouth-born") via *yonijā* ("womb-born").',
      },
      2: {
        trapName: 'Cosmic-Light Misreading',
        whyTempting: 'In the Aggañña myth, *all* early beings were luminous before greed.',
        refutation: 'Luminous beings preceded all four social divisions equally.',
      },
    },
  },
  {
    id: 'ebp-q183',
    number: 183,
    tier: 'Expert',
    subfield: 'lay-civic-monastic-ethics',
    topic: 'Biological Unity & Borderland Caste Mobility in MN 93',
    sourceAnchor: 'MN 93 (Assalāyana Sutta)',
    stem: 'In MN 93 (Assalāyana Sutta), which empirical arguments does the Buddha marshal to refute the young scholar Assalāyana’s defense of hereditary varṇa purity?',
    options: [
      'Only that rebirth happens randomly without moral causes',
      'That caste should be abolished solely through violent peasant uprisings',
      'That Khattiyas are biologically superior to Brahmins by divine decree',
      'That in borderlands like Yona and Kamboja there are only two classes (masters and slaves) that openly reverse; that fire lit by a Khattiya, Brahmin, or Caṇḍāla burns identically; that mixed-caste unions produce viable fertile offspring unlike horse-and-donkey hybrids; and that good/bad kamma yields equal results regardless of birth',
    ],
    correctIndex: 3,
    correctExplanation:
      'MN 93 is the Nikāyas’ richest philosophical dismantling of caste essentialism: (1) *cultural contingency*: in *Yona-Kamboja* (Greco-Bactrian/northwestern borderlands), the rigid fourfold *varṇa* does not even exist—today’s master can become tomorrow’s slave and vice versa; (2) *causal/moral symmetry*: ethical and unethical actions ripen identically regardless of caste; (3) *physical symmetry*: fire kindled from sandalwood by a Brahmin and fire kindled from dog-trough wood by an outcaste produce the exact same light and heat; and (4) *biological species unity*: unlike mares and donkeys producing sterile mules, children of Brahmin and Caṇḍāla parents resemble both and belong to one human species.',
    teachingTakeaway:
      'MN 93 combines comparative anthropology, thermodynamics/fire analogy, reproductive biology, and moral universalism to prove *varṇa* is pure social convention, not natural kind.',
    distractorAnalysis: {
      0: {
        trapName: 'Acausal-Rebirth Misreading',
        whyTempting: 'Ignores how MN 93 uses *kamma* symmetry.',
        refutation: 'MN 93 appeals precisely to uniform kammic accountability across all four classes.',
      },
      1: {
        trapName: 'Armed-Revolution Projection',
        whyTempting: 'Anachronistic politics.',
        refutation: 'The Buddha dismantles caste ideologically and within the open-admission Saṅgha (*Vinaya* ocean metaphor).',
      },
      2: {
        trapName: 'Khattiya-Supremacy Distortion',
        whyTempting: 'In DN 27/3, Khattiyas are sometimes listed first in lineage priority.',
        refutation: 'MN 93 explicitly affirms moral equality across all castes and points out *none* is intrinsically pure.',
      },
    },
  },
  {
    id: 'ebp-q184',
    number: 184,
    tier: 'Basic',
    subfield: 'lay-civic-monastic-ethics',
    topic: 'Deed Over Birth in Vasala and Vāseṭṭha Suttas',
    sourceAnchor: 'Sn 1.7 (Vasala Sutta); Sn 3.9 (Vāseṭṭha Sutta)',
    stem: 'How does the famous refrain of Sn 1.7 (Vasala Sutta) and its biological counterpart in Sn 3.9 (Vāseṭṭha Sutta) redefine social nobility and degradation?',
    options: [
      'Not by birth is one an outcaste (vasala), not by birth a brahmin; by action (kamma) is one an outcaste, by action is one a brahmin—because unlike grass, worms, birds, and cattle, human beings exhibit no distinct biological species-marks (liṅgaṃ jātimayaṃ) dividing castes',
      'Nobility depends strictly on vegetarian diet and speaking fluent Sanskrit',
      'All four castes remain spiritually fixed until the next cosmic cycle',
      'Only forest-dwelling hermits can attain the status of true brahmin',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Sn 1.7, confronted by Aggikabhāradvāja who shouts "Stay back, shaveling outcaste!", the Buddha recites the immortal couplet: *Na jaccā vasalo hoti, na jaccā hoti brāhmaṇo; kammanā vasalo hoti, kammanā hoti brāhmaṇo*—identifying deceit, cruelty, anger, debt-cheating, and arrogance as the true marks of a *vasala*. In Sn 3.9, he completes the case biologically: plants, insects, quadrupeds, snakes, fish, and birds have distinct species-marks (*liṅgaṃ jātimayaṃ*), whereas among human bodies (*manussesu*) no such biological mark separates farmer, artisan, merchant, soldier, priest, or king; distinctions are purely occupational designations (*vohāra*).',
    teachingTakeaway:
      'Early Buddhism decouples spiritual worth from hereditary birth completely: "brahmin" and "outcaste" name moral-behavioral realities, not bloodlines.',
    distractorAnalysis: {
      1: {
        trapName: 'Ritual-Diet / Language Error',
        whyTempting: 'External cultural markers.',
        refutation: 'Sn 1.7 defines nobility strictly by ethical conduct (*kamma*) and freedom from defilements.',
      },
      2: {
        trapName: 'Caste-Permanence Concession',
        whyTempting: 'Misreads kamma as locking people into caste.',
        refutation: 'Sn 1.7 and Sn 3.9 explicitly reject birth-based identity altogether.',
      },
      3: {
        trapName: 'Monastic-Only Restriction',
        whyTempting: 'Excludes ethical householders.',
        refutation: 'Ethical householders avoiding deception, harm, and greed avoid *vasala* status.',
      },
    },
  },
  {
    id: 'ebp-q185',
    number: 185,
    tier: 'Intermediate',
    subfield: 'lay-civic-monastic-ethics',
    topic: 'Samānattatā in the Four Bases of Social Solidarity',
    sourceAnchor: 'AN 4.32 (Saṅgaha Sutta); DN 31',
    stem: 'In the four Bases of Social Solidarity (cattāri saṅgahavatthūni: generosity, kind speech, beneficial action, and samānattatā), what civic virtue does the fourth factor—samānattatā—contribute?',
    options: [
      'Abolishing all personal property into a central monastery vault',
      'Agreeing silently with every popular opinion',
      'Forcing everyone in the community to wear identical clothing',
      'Impartiality / treating others as equals and sharing their joys and burdens without condescension or class arrogance (literally "evenness/sameness of self/stance")',
    ],
    correctIndex: 3,
    correctExplanation:
      'In AN 4.32 and DN 31, the four *saṅgahavatthus* hold communities together "like the linchpin of a moving chariot": *dāna* (generosity), *peyyavajja* (endearing/courteous speech), *atthacariyā* (working for others’ actual welfare), and *samānattatā*—impartiality, non-condescension, sitting/standing on equal terms across social ranks, and practicing what one preaches consistently across all contexts.',
    teachingTakeaway:
      'Charity (*dāna*) without *samānattatā* (equal respect/non-condescension) slides into paternalism; the Buddha builds egalitarian dignity right into social solidarity.',
    distractorAnalysis: {
      0: {
        trapName: 'Forced-Collectivism Misreading',
        whyTempting: 'Confuses egalitarian demeanor with property confiscation.',
        refutation: 'Lay followers retain household property (*AN 8.54*) while sharing generously and treating people equitably.',
      },
      1: {
        trapName: 'Conformist Agreement',
        whyTempting: 'Confuses equanimous respect with spinelessness.',
        refutation: 'Paired with *atthacariyā* (beneficial action), true solidarity sometimes corrects harm gently.',
      },
      2: {
        trapName: 'Uniformity Literalism',
        whyTempting: 'Takes "sameness" externally.',
        refutation: '*Samānattatā* refers to non-discriminatory attitude and shared standing, not dress code.',
      },
    },
  },
  {
    id: 'ebp-q186',
    number: 186,
    tier: 'Basic',
    subfield: 'lay-civic-monastic-ethics',
    topic: 'Four Happinesses of a Householder in AN 4.62',
    sourceAnchor: 'AN 4.62 (Ānaṇya Sutta)',
    stem: 'Speaking to the wealthy banker Anāthapiṇḍika in AN 4.62 (Ānaṇya Sutta), which of the four kinds of lay happiness does the Buddha rank supreme—not worth even a sixteenth part of the previous three?',
    options: [
      'Accumulating vast gold without spending any of it',
      'Living in total poverty without earning a livelihood',
      'Hosting lavish royal banquets to win political titles',
      'The happiness of blamelessness (anavajja-sukha)—knowing one’s bodily, verbal, and mental conduct is irreproachable—surpassing the happiness of possessing wealth (atthi-sukha), enjoying wealth (bhoga-sukha), and being free from debt (anaṇa-sukha)',
    ],
    correctIndex: 3,
    correctExplanation:
      'Far from shaming lay wealth, AN 4.62 validates four genuine lay happinesses when wealth is *dhammaladdhā* (righteously earned through one’s own energetic sweat): (1) *atthi-sukha* (financial security/ownership), (2) *bhoga-sukha* (enjoying wealth and making merit), (3) *anaṇa-sukha* (freedom from crushing debt), and (4) *anavajja-sukha* (the deep psychological ease of blameless ethics in deed, word, and thought)—declaring the first three "not worth a sixteenth fraction" of moral blamelessness.',
    teachingTakeaway:
      'AN 4.62 affirms honest financial stability and debt-freedom while placing ethical integrity (*anavajja-sukha*) squarely at the apex of lay flourishing.',
    distractorAnalysis: {
      0: {
        trapName: 'Miserly Hoarding Error',
        whyTempting: 'Misreads *atthi-sukha* as endless accumulation.',
        refutation: 'AN 4.62 balances *atthi-sukha* immediately with *bhoga-sukha* (wise enjoyment and generosity) and ranks both below blamelessness.',
      },
      1: {
        trapName: 'Mandatory-Poverty Fallacy',
        whyTempting: 'Confuses monastic mendicancy with lay ethics.',
        refutation: 'AN 4.62 explicitly praises righteously earned wealth (*uṭṭhānādhigatehi bhogehi*) and debt-freedom.',
      },
      2: {
        trapName: 'Status-Display Distortion',
        whyTempting: 'Worldly prestige metric.',
        refutation: 'Conspicuous vanity invites pride rather than *anavajja-sukha*.',
      },
    },
  },
  {
    id: 'ebp-q187',
    number: 187,
    tier: 'Intermediate',
    subfield: 'lay-civic-monastic-ethics',
    topic: 'Dīghajāṇu Sutta: Four Worldly & Four Spiritual Conditions',
    sourceAnchor: 'AN 8.54 (Dīghajāṇu / Vyagghapajja Sutta)',
    stem: 'In AN 8.54 (Dīghajāṇu Sutta), what four practical habits constitute "samajīvikatā" and its companion conditions for worldly welfare (diṭṭhadhammahitasukha) for householders?',
    options: [
      'Diligent skill in one’s livelihood (uṭṭhāna-sampadā), careful protection of earnings (ārakkha-sampadā), ethical friendships (kalyāṇamittatā), and balanced living within one’s means (samajīvikatā)—paired with four spiritual blessings of faith, virtue, generosity, and wisdom',
      'Taking high-interest loans to invest aggressively while neglecting family',
      'Retiring from all work at age twenty-five',
      'Memorizing protective charms to attract treasure',
    ],
    correctIndex: 0,
    correctExplanation:
      'When the Koliyan layman Dīghajāṇu asks for a teaching that brings well-being *both* in this present worldly life and in future/spiritual life, the Buddha lays out two parallel tetrads: (A) Worldly: *uṭṭhāna-sampadā* (initiative and professional competence), *ārakkha-sampadā* (protecting earnings from theft, fire, floods, or reckless heirs), *kalyāṇamittatā* (associating with ethical, wise peers), and *samajīvikatā* (balanced budgeting—neither miserly starvation nor extravagant overspending); (B) Spiritual: *saddhā, sīla, cāga* (generosity), and *paññā* (discerning arising and ceasing).',
    teachingTakeaway:
      'AN 8.54 seamlessly bridges responsible financial/vocational competence with ethical generosity and liberating wisdom.',
    distractorAnalysis: {
      1: {
        trapName: 'Reckless Speculation Trap',
        whyTempting: 'Violates *anaṇa-sukha* and *samajīvikatā*.',
        refutation: 'AN 8.54 explicitly warns against living beyond one’s means (*udumbarakhādikā*, shaking the fig tree recklessly).',
      },
      2: {
        trapName: 'Premature-Idleness Misreading',
        whyTempting: 'Confuses renunciation with laziness.',
        refutation: '*Uṭṭhāna-sampadā* explicitly commands energetic skill (*dakkho analaso*).',
      },
      3: {
        trapName: 'Magical-Prosperity Projection',
        whyTempting: 'Folk wealth-ritualism.',
        refutation: 'All four conditions in AN 8.54 are practical, secularly intelligible habits.',
      },
    },
  },
  {
    id: 'ebp-q188',
    number: 188,
    tier: 'Basic',
    subfield: 'lay-civic-monastic-ethics',
    topic: 'Five Forbidden Lay Trades in Vaṇijjā Sutta',
    sourceAnchor: 'AN 5.177 (Vaṇijjā Sutta)',
    stem: 'In AN 5.177 (Vaṇijjā Sutta), which five specific trades are explicitly forbidden to lay followers (upāsakas) under Right Livelihood?',
    options: [
      'Farming, carpentry, weaving, medicine, and teaching grammar',
      'Selling fruit, salt, timber, cloth, and lamps',
      'Banking, shipping, pottery, masonry, and music',
      'Trade in weapons (satthavaṇijjā), trade in living beings/human trafficking (sattavaṇijjā), trade in flesh/slaughter (maṃsavaṇijjā), trade in intoxicants (majjavaṇijjā), and trade in poisons (visavaṇijjā)',
    ],
    correctIndex: 3,
    correctExplanation:
      'AN 5.177 gives the classic canonical ethics code for lay commerce: *pañcimā bhikkhave vaṇijjā upāsakena akaraṇīyā*—arms dealing (*sattha*), slave/human or live-animal trafficking (*satta*), meat/butchery (*maṃsa*), alcohol/intoxicants (*majja*), and poisons (*visa*). Every one of the five involves profiting directly from killing, enslaving, intoxicating, or poisoning sentient beings.',
    teachingTakeaway:
      'Lay Right Livelihood (*AN 5.177*) establishes clear supply-chain ethics: do not profit from instruments of violence, trafficking, slaughter, addiction, or poison.',
    distractorAnalysis: {
      0: {
        trapName: 'Monastic-vs.-Lay Confusion',
        whyTempting: 'Monks don’t farm or practice medicine for pay, so learners generalize to laypeople.',
        refutation: 'Farming, medicine, and craftsmanship are fully legitimate for lay *upāsakas*.',
      },
      1: {
        trapName: 'Ordinary Commerce Misreading',
        whyTempting: 'Assumes Buddhism bans all trade.',
        refutation: 'Bankers and merchants like Anāthapiṇḍika and Citta were model lay disciples.',
      },
      2: {
        trapName: 'Arbitrary Occupation Ban',
        whyTempting: 'Invented list.',
        refutation: 'Not in AN 5.177.',
      },
    },
  },
  {
    id: 'ebp-q189',
    number: 189,
    tier: 'Intermediate',
    subfield: 'lay-civic-monastic-ethics',
    topic: 'Four Wholesome Uses of Wealth in Pattakamma',
    sourceAnchor: 'AN 4.61 (Pattakamma Sutta); AN 5.41',
    stem: 'In AN 4.61 (Pattakamma Sutta), after wealth is earned righteously without fraud or oppression, what four noble uses (patta-kamma, "fitting deeds") make a householder’s wealth blamelessly fulfilled even if it fluctuates?',
    options: [
      'Burying all coins in clay pots, buying royal titles, bribing judges, and financing wars',
      'Giving everything away on day one without keeping emergency reserves',
      'Spending 100% on one’s own luxury while ignoring parents and taxes',
      'Nourishing oneself, parents, spouse, children, and workers in ease; shielding against disasters (fire, floods, kings, thieves); offering the fivefold bali (to relatives, guests, ancestors, state taxes, and deities); and supporting virtuous renunciants who tame themselves',
    ],
    correctIndex: 3,
    correctExplanation:
      'AN 4.61 outlines a deeply humane fourfold household stewardship: (1) making oneself, parents, family, friends, and workers happy and secure; (2) keeping safety reserves against calamities (*āpadāsu*); (3) fulfilling the five *balis*—duty to kin (*ñāti*), guests (*atithi*), departed ancestors (*pubbapeta*), civic taxes (*rāja-bali*), and tutelary deities (*devatā*); and (4) offering support to ethical, contemplative renunciants. Whoever uses wealth thus has no regret (*avippaṭisārī*) whether wealth increases or diminishes.',
    teachingTakeaway:
      'AN 4.61 refuses false guilt about enjoying honest prosperity: caring for family, staff, emergency reserves, civic taxes, and spiritual teachers are all praised equally.',
    distractorAnalysis: {
      0: {
        trapName: 'Corrupt-Hoarding Mix',
        whyTempting: 'Echoes fears mentioned in *AN 5.41* as calamities.',
        refutation: 'Buried/unused wealth is explicitly deemed wasted (*anattano paribhogāya*).',
      },
      1: {
        trapName: 'Reckless Improvidence',
        whyTempting: 'Romanticizes zero savings.',
        refutation: 'The second *pattakamma* explicitly mandates setting aside protection against fires, floods, theft, and disaster.',
      },
      2: {
        trapName: 'Atomistic Hedonism',
        whyTempting: 'Drops obligations to parents, workers, and community.',
        refutation: 'Caring for parents, staff, and *pañcabali* (including *rāja-bali* taxes) is integral to *pattakamma*.',
      },
    },
  },
  {
    id: 'ebp-q190',
    number: 190,
    tier: 'Basic',
    subfield: 'lay-civic-monastic-ethics',
    topic: 'Self-Love Grounding Universal Non-Harm in Mallikā Sutta',
    sourceAnchor: 'SN 3.8 (Mallikā Sutta); Ud 5.1; Dhp 129–130',
    stem: 'In SN 3.8 (Mallikā Sutta) and Ud 5.1, when King Pasenadi and Queen Mallikā admit that after searching the whole mind they find no one dearer to themselves than themselves, what ethical conclusion does the Buddha immediately draw?',
    options: [
      'Therefore, maximize your personal power at the expense of weaker neighbors',
      'Therefore, love is merely an illusion that should be suppressed by hostility',
      'Therefore, self-care and empathy are logically impossible without belief in an eternal soul',
      'Because the self is equally dear to every other being just as it is to you, one who truly loves oneself should never harm another (tasmā na hiṃse paraṃ attakāmo)',
    ],
    correctIndex: 3,
    correctExplanation:
      'In SN 3.8 / Ud 5.1, Pasenadi and Mallikā discover honestly that *natthi koc’añño attanā piyataro* ("no one is dearer to oneself than oneself"). Rather than condemning them as selfish, the Buddha endorses their candor and pivots empathetically: "Having traversed all directions with the mind, one finds none anywhere dearer than oneself; likewise, to every other person their own self is dear—*therefore, one who desires one’s own welfare should never harm another* (*tasmā na hiṃse paraṃ attakāmo*)."',
    teachingTakeaway:
      'Early Buddhist ethics harnesses universal self-cherishing as the bridge to universal *ahimsā* via empathetic reciprocity (*attūpanāyika*).',
    distractorAnalysis: {
      0: {
        trapName: 'Egoistic Predation',
        whyTempting: 'Thrasymachus-style inference from self-preference.',
        refutation: 'The Buddha flips self-preference symmetrically across *all* agents (*evam piyo puthu attā paresaṃ*).',
      },
      1: {
        trapName: 'Stoic/Ascetic Self-Hatred',
        whyTempting: 'Assumes Buddhism hates self-love.',
        refutation: 'The Buddha explicitly validates *attakāma* ("wishing well to oneself") as the seed of *mettā* (loving-kindness).',
      },
      2: {
        trapName: 'Metaphysical Soul Requirement',
        whyTempting: 'Reads *attā* here as eternal Vedic *ātman*.',
        refutation: 'In SN 3.8, *attā* is the reflexive pronoun ("oneself" / empirical life-care), paired with *Dhp 129* ("all fear punishment, all love life").',
      },
    },
  },
  {
    id: 'ebp-q191',
    number: 191,
    tier: 'Intermediate',
    subfield: 'lay-civic-monastic-ethics',
    topic: 'Six Cordial Qualities (Sāraṇīya Dhammā) in Community',
    sourceAnchor: 'MN 48 (Kosambiya Sutta); MN 104; AN 6.12',
    stem: 'In MN 48 (Kosambiya Sutta), what six "qualities creating affection and respect" (sāraṇīyā dhammā) does the Buddha prescribe to unify a quarreling monastic community?',
    options: [
      'Appointing an infallible abbot with absolute punishment powers',
      'Expelling any monk who disagrees on minor regional customs',
      'Dividing the monastery into silent solitary cells where monks never speak',
      'Loving bodily, verbal, and mental acts toward companions both in public and private; sharing righteous alms-gains in common without holding back; maintaining unbroken moral integrity (sīla) with peers; and holding noble, liberating Right View (diṭṭhi-sāmaññatā) in common',
    ],
    correctIndex: 3,
    correctExplanation:
      'Addressing the famous Kosambī schism, MN 48 lays down six *sāraṇīyā dhammā* ("principles making for remembrance, affection, respect, harmony, and unity"): (1–3) *mettā* in body, speech, and mind openly and privately (*āvi c’eva raho ca*); (4) *sādhāraṇabhogī* (sharing lawful alms-food fairly from the bowl); (5) *sīla-sāmaññatā* (unbroken, liberating virtue shared equally); and (6) *diṭṭhi-sāmaññatā* (shared commitment to the noble liberating view that frees from suffering).',
    teachingTakeaway:
      'Communal harmony in the early Saṅgha rests on private-and-public *mettā*, economic sharing, ethical equality, and shared emancipatory purpose—not autocracy.',
    distractorAnalysis: {
      0: {
        trapName: 'Monarchical Abbot Projection',
        whyTempting: 'Later hierarchical monastery models.',
        refutation: 'The Buddha deliberately refused to appoint a single personal successor (*DN 16*), placing Dhamma-Vinaya as teacher.',
      },
      1: {
        trapName: 'Purge Mentality',
        whyTempting: 'Factual opposite of Kosambiya reconciliation.',
        refutation: 'Even in MN 104 (*Sāmagāma*), minor Vinaya differences are handled by patience and consensus, not petty expulsions.',
      },
      2: {
        trapName: 'Atomized Silence Error',
        whyTempting: 'Mistakes non-interaction for harmony.',
        refutation: 'Active *mettā* and shared alms-distribution build positive *sāmaggi* (concord).',
      },
    },
  },
  {
    id: 'ebp-q192',
    number: 192,
    tier: 'Expert',
    subfield: 'lay-civic-monastic-ethics',
    topic: 'Ariyakanta-Sīla and Direct Insight in Kosambiya',
    sourceAnchor: 'MN 48 (Kosambiya Sutta)',
    stem: 'In the second half of MN 48 (Kosambiya Sutta), what seven inner marks of a Stream-enterer (including "knowledge that cannot be shared with worldlings") explain why genuine ethical harmony springs naturally from awakening rather than mere legal enforcement?',
    options: [
      'Mastery of secret Sanskrit mantras passed down only to senior monks',
      'Claiming exemption from all Vinaya rules due to superior wisdom',
      'Attaining psychic levitation and never making any minor oversight of etiquette',
      'Knowing that even if one commits a minor monastic offense, one immediately confesses and restrains oneself out of care; possessing keen willingness toward the threefold training; and directly seeing the Four Noble Truths such that no outside teacher could shake one’s inner clarity',
    ],
    correctIndex: 3,
    correctExplanation:
      'MN 48 shows that *Ariyakanta-sīla* and *sotāpatti* do not mean robotic perfection in trivial manners: a Stream-enterer may occasionally slip into a minor Vinaya infraction (*āpatti*), YET immediately recognizes, confesses, and corrects it—like a tender baby pulling its hand back instantly from hot embers! This authentic self-accountability (*ñāṇaṃ ariyaṃ lokuttaraṃ asādhāraṇaṃ puthujjanehi*) makes communal reconciliation possible without coercion.',
    teachingTakeaway:
      'Awakening does not produce infallible etiquette robots; it produces *zero defensiveness*—immediate, humble self-correction the moment harm or error appears.',
    distractorAnalysis: {
      0: {
        trapName: 'Esoteric-Badge Misreading',
        whyTempting: 'Misinterprets "not shared with worldlings" (*asādhāraṇaṃ puthujjanehi*).',
        refutation: 'What is unshared with worldlings is direct Stream-entry insight into *dukkha* and non-defensive conscience, not secret rituals.',
      },
      1: {
        trapName: 'Antinomian Exemption',
        whyTempting: 'Claims insight cancels Vinaya accountability.',
        refutation: 'MN 48 makes immediate confession and training-zeal the very hallmark of *sotāpatti*.',
      },
      2: {
        trapName: 'Perfectionist Myth',
        whyTempting: 'Assumes noble ones never make minor Vinaya slips.',
        refutation: 'MN 48 explicitly uses the infant-and-ember simile to explain how a Stream-enterer *does* slip yet swiftly amends.',
      },
    },
  },
  {
    id: 'ebp-q193',
    number: 193,
    tier: 'Intermediate',
    subfield: 'lay-civic-monastic-ethics',
    topic: 'Ten Purposes of Vinaya Case-Law Rules',
    sourceAnchor: 'Vinaya Piṭaka (Pārājika I; AN 10.31)',
    stem: 'In the Vinaya Piṭaka (and AN 10.31), why did the Buddha enact monastic training rules (sikkhāpada) incrementally only when concrete abuses arose—and for what overarching aims?',
    options: [
      'To enforce timeless cosmic taboos revealed at the moment of awakening regardless of social context',
      'To serve ten practical communal-soteriological purposes: welfare and comfort of the Saṅgha, restraint of unruly individuals, ease of well-behaved monastics, curbing present and future influxes, inspiring faith in non-believers and deepening it in believers, establishing the true Dhamma, and upholding discipline',
      'To turn monasteries into profit-making tax shelters',
      'To mimic Brahmanical ritual purity codes word for word',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Vinaya *Suttavibhaṅga* (and AN 10.31), the Buddha refused Sāriputta’s early request to legislate rules preemptively; he enacted *sikkhāpada* as responsive case-law only when specific taints (*āsavaṭṭhānīyā dhammā*) manifested in the growing Saṅgha. Every rule cites ten explicit goals: *saṅghasuṭṭhutāya* (excellence of Saṅgha), *saṅghaphāsutāya* (harmony/comfort of Saṅgha), restraining the shameless, easing the conscientious, checking present/future *āsavas*, inspiring confidence (*appasannānaṃ pasādāya*), and enduring Dhamma (*saddhammaṭṭhitiyā*).',
    teachingTakeaway:
      'Vinaya is pragmatic, case-based communal ethics—designed for collective psychological health and public credibility, never arbitrary taboo.',
    distractorAnalysis: {
      0: {
        trapName: 'Divine-Code Legalism',
        whyTempting: 'Projects Sinai/Dharmaśāstra timeless legislation.',
        refutation: 'The Buddha explicitly postponed legislating until real behavioral problems surfaced.',
      },
      2: {
        trapName: 'Economic-Institution Fabrication',
        whyTempting: 'Anachronistic institutional cynicism.',
        refutation: 'Monks were barred from handling gold/silver (*Nissaggiya Pācittiya* 18).',
      },
      3: {
        trapName: 'Vedic-Purity Mimicry',
        whyTempting: 'Confuses Vinaya with caste-pollution taboos.',
        refutation: 'Vinaya prioritizes intention (*cetanā*), communal harmony, and public trust over ritual pollution.',
      },
    },
  },
  {
    id: 'ebp-q194',
    number: 194,
    tier: 'Intermediate',
    subfield: 'lay-civic-monastic-ethics',
    topic: 'Seven Conditions of Non-Decline (Aparihāniyā Dhammā)',
    sourceAnchor: 'DN 16 (Mahāparinibbāna Sutta); AN 7.21–23',
    stem: 'In DN 16 (Mahāparinibbāna Sutta), what civic model from the Vajjian confederacy does the Buddha adapt immediately into the Seven Conditions of Non-Decline for the monastic Saṅgha?',
    options: [
      'Hereditary royal succession to the eldest son',
      'Regular, frequent assemblies; meeting and dispersing in concord; neither abolishing established norms nor enacting arbitrary novelties; honoring elders; respecting women; caring for shrines/heritage; and protecting worthy sages—transposed for the Saṅgha into regular assemblies, concord, respecting training rules, honoring senior elders, non-subjugation to craving, delight in forest solitude, and mindful welcome toward peers',
      'Centralized military taxation and secret surveillance',
      'Abolishing all group meetings in favor of total individualism',
    ],
    correctIndex: 1,
    correctExplanation:
      'At the opening of DN 16, King Ajātasattu’s minister Vassakāra learns that the Vajjian republic cannot be conquered as long as it practices seven *aparihāniyā dhammā* (frequent assemblies, consensus/concord, constitutional fidelity, honoring elders, protecting women/daughters, maintaining ancestral shrines, and guarding Arahants). Immediately afterward, the Buddha summons the Rājagaha monks and adapts all seven structurally for the Saṅgha’s democratic self-governance.',
    teachingTakeaway:
      'Early monastic governance (*Saṅghakamma*) was explicitly modeled on *republican deliberative assemblies*, not autocratic monarchy.',
    distractorAnalysis: {
      0: {
        trapName: 'Monarchical Succession Error',
        whyTempting: 'Magadhan/monarchical pattern.',
        refutation: 'Contrasts sharply with the Vajjian confederacy (*gaṇa-saṅgha*) praised in DN 16.',
      },
      2: {
        trapName: 'Imperial Police State',
        whyTempting: 'Ajātasattu’s predatory ambition.',
        refutation: 'Ajātasattu represents imperial aggression that fails against civic concord.',
      },
      3: {
        trapName: 'Hyper-Individualism',
        whyTempting: 'Overreads "forest solitude."',
        refutation: 'Condition 1 and 2 literally require *frequent communal assemblies* and concord.',
      },
    },
  },
  {
    id: 'ebp-q195',
    number: 195,
    tier: 'Expert',
    subfield: 'lay-civic-monastic-ethics',
    topic: 'Dilemma of Righteous Kingship Without Harm in SN 4.20',
    sourceAnchor: 'SN 4.20 (Rajja Sutta)',
    stem: 'In SN 4.20 (Rajja Sutta), when the Buddha ponders "Is it possible to exercise rulership righteously without killing or causing to kill, without conquering or causing to conquer, without sorrowing or causing sorrow?"—how does Māra tempt him, and what does the Buddha’s reply reveal about early Buddhist political realism?',
    options: [
      'The Buddha accepts Māra’s offer to turn the Himalayas into gold and become emperor',
      'Māra urges him to take worldly kingship right away; the Buddha rejects Māra’s bait, warning that even a mountain of pure gold cannot satisfy sensual desires—implicitly leaving open the deep structural tension between coercive state sovereignty and strict ahimsā',
      'The Buddha declares that violent military conquest is completely harmless if done by Buddhists',
      'The Buddha asserts that kings have a divine duty to execute heretics',
    ],
    correctIndex: 1,
    correctExplanation:
      'SN 4.20 captures a razor-sharp philosophical moment: the Buddha genuinely contemplates *dhammena rajjaṃ kāretuṃ* (non-violent governance without *hanantaṃ ghātentaṃ*), and Māra pounces, offering miraculous wealth ("turn the Himalayas into gold!") if the Buddha will assume imperial power. The Buddha sees through the temptation immediately—noting that even a twin-peaked mountain of gold cannot sate craving (*kāmesu*)—and refuses worldly sovereignty, exposing how hard non-violent statecraft is when craving governs politics.',
    teachingTakeaway:
      'SN 4.20 refuses naive triumphalism: while DN 5 and DN 26 urge rulers toward non-violence and economic welfare, the Buddha remains sober about the moral hazards of coercive state power.',
    distractorAnalysis: {
      0: {
        trapName: 'Imperial-Messiah Temptation',
        whyTempting: 'Māra’s exact proposal.',
        refutation: 'The Buddha flatly rejects Māra’s golden-mountain sovereignty.',
      },
      2: {
        trapName: 'Just-War Distortion',
        whyTempting: 'Later apologetics for state violence.',
        refutation: 'SN 4.20 explicitly equates righteous ideal kingship with *ahanantaṃ aghātentaṃ* ("not killing, not causing to kill").',
      },
      3: {
        trapName: 'Inquisition Projection',
        whyTempting: 'Wholly alien to the Nikāyas.',
        refutation: 'Contradicts every precept and royal teaching in the canon.',
      },
    },
  },
  {
    id: 'ebp-q196',
    number: 196,
    tier: 'Intermediate',
    subfield: 'lay-civic-monastic-ethics',
    topic: 'Simile of the Two-Handled Saw in MN 21',
    sourceAnchor: 'MN 21 (Kakacūpama Sutta)',
    stem: 'In MN 21 (Kakacūpama Sutta), how extreme is the standard of non-retaliatory goodwill (mettā) the Buddha sets for his disciples when provoked by unjust abuse or violence?',
    options: [
      'Retaliate politely only if the offender strikes first',
      'Even if bandits were to sever one limb from limb with a two-handled saw, anyone who gave rise to mental hate would not be carrying out the Buddha’s teaching—one must instead keep the mind unaffected, speak no evil words, abide compassionate, and pervade even the bandits with boundless loving-kindness',
      'Suppress anger externally while secretly wishing the bandits bad kamma',
      'Defend oneself with verbal curses so the aggressor learns ethics',
    ],
    correctIndex: 1,
    correctExplanation:
      'Rebuking the monk Moḷiyaphagguna (who grew angry whenever nuns were criticized) and citing the story of the servant Kāḷī testing her seemingly "gentle" mistress Vedehikā, MN 21 delivers the famous *Kakacūpama* ("Simile of the Saw"): true patience is tested not when things go smoothly, but under brutal provocation. Five speech standards (timely, true, gentle, beneficial, with *mettā*-mind) culminate in radiating earth-vast, Ganges-vast, sky-vast, immeasurable *mettā* even toward one’s torturers.',
    teachingTakeaway:
      'MN 21 separates *convenient politeness* (Vedehikā when unprovoked) from *authentic mettā* that refuses hatred even under violent assault.',
    distractorAnalysis: {
      0: {
        trapName: 'Proportional-Retaliation Norm',
        whyTempting: 'Standard lex talionis or self-defense ethics.',
        refutation: 'MN 21 sets the internal psychological standard of *zero mental hatred* (*manopadosa*) even in extremity.',
      },
      2: {
        trapName: 'Polite-Resentment Hypocrisy',
        whyTempting: 'Passive-aggressive restraint.',
        refutation: 'MN 21 insists on *avyāpādacitta* (mind without ill-will) internally as well as gentle speech externally.',
      },
      3: {
        trapName: 'Corrective-Abuse Excuse',
        whyTempting: 'Frames anger as pedagogical.',
        refutation: 'Harsh, hateful words violate the five criteria of rightful speech in MN 21.',
      },
    },
  },
  {
    id: 'ebp-q197',
    number: 197,
    tier: 'Intermediate',
    subfield: 'lay-civic-monastic-ethics',
    topic: 'Inner Bathing vs. Sacred Rivers in MN 7',
    sourceAnchor: 'MN 7 (Vatthūpama Sutta)',
    stem: 'In MN 7 (Vatthūpama Sutta), after listing sixteen mental defilements (upakkilesā) compared to stains on cloth, how does the Buddha answer the Brahmin Sundarika Bhāradvāja’s question about bathing in the sacred Bāhukā River?',
    options: [
      'He confirms the Bāhukā washes away minor sins, while the Ganges washes away major sins',
      'He rejects external river-lustrations as powerless to cleanse cruel, lying, greedy hearts ("What can the Bāhukā, Sundarikā, or Gayā do? They cannot purify a dark, cruel doer!"), declaring that the truly clean bathe right here in truthfulness, harmlessness, generosity, and non-stealing',
      'He prohibits monastics from bathing physically for hygiene',
      'He advises offering milk-rice to river spirits instead of water',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 7 opens with the clean-cloth dye analogy: just as stained cloth cannot take pure dye, a mind stained by sixteen *upakkilesā* (covetousness, ill-will, anger, malice, contempt, insolence, envy, stinginess, deceit, fraud, obstinacy, rivalry, conceit, arrogance, vanity, heedlessness) cannot reach a bright destination or awakening. When Sundarika asks if the Buddha bathes in the sacred Bāhukā, the Buddha replies in ringing verses: for the pure in heart, every day is an auspicious holy day (*niccaṃ phaggū*); bathe right here in *sīla*, friendliness toward all beings, non-stealing, and truth—making *this* the real pilgrimage.',
    teachingTakeaway:
      'MN 7 transvalues external ritual ablution into inner psychological-moral cleansing: water washes dust off skin, never malice off intention.',
    distractorAnalysis: {
      0: {
        trapName: 'River-Hierarchy Compromise',
        whyTempting: 'Typical Brahmanical *tīrtha* ranking.',
        refutation: 'MN 7 explicitly names seven sacred rivers (Bāhukā, Adhikakkā, Gayā, Sundarikā, Sarassatī, Payāga, Bāhumatī) and declares *none* can wash away cruelty.',
      },
      2: {
        trapName: 'Hygiene Prohibition Error',
        whyTempting: 'Misunderstands critique of ritual bathing.',
        refutation: 'Vinaya permits normal bodily hygiene; what is mocked is superstitious sin-washing (*pāpakammā na suddhati*).',
      },
      3: {
        trapName: 'Alternative-Ritual Swap',
        whyTempting: 'Note Sundarika actually asks about *offering* leftover oblation afterward!',
        refutation: 'In MN 7’s companion discourse (Sn 3.4), the Buddha rejects sacrificial superstition in favor of inner purity.',
      },
    },
  },
  {
    id: 'ebp-q198',
    number: 198,
    tier: 'Basic',
    subfield: 'lay-civic-monastic-ethics',
    topic: 'Ethical Transvaluation of Brahmā-Union in DN 13',
    sourceAnchor: 'DN 13 (Tevijja Sutta)',
    stem: 'In DN 13 (Tevijja Sutta), how does the Buddha refute Brahmin claims that ritual hymns unite one with Brahmā, and what practical path does he put in their place?',
    options: [
      'He teaches that Brahmā demands animal blood sacrifices every solstice',
      'He shows that none of the Brahmins has seen Brahmā (like a man building a staircase to an unseen mansion) and contrasts anger/possessive Brahmins with a purified Brahmā—redefining "the path to companionship with Brahmā" as ethical restraint and radiating the four immeasurable Brahmavihāras',
      'He teaches that chanting Pali suttas automatically grants divine union without ethics',
      'He denies that ethical goodness has any positive cosmological effect',
    ],
    correctIndex: 1,
    correctExplanation:
      'In DN 13, Vāseṭṭha and Bhāradvāja debate which Vedic school’s path leads to *Brahmā-sahavyatā* (companionship with Brahmā). The Buddha points out that neither they nor their teachers back seven generations have seen Brahmā—comparing them to a lover longing for an unseen beauty queen or someone building a staircase to a palace whose location they cannot name. Worse, Brahmā is without anger, malice, defilement, and has self-mastery, whereas the Vedic priests cling to wealth, wives, hatred, and delusion (*like cannot unite with unlike*). He then reveals the true *Brahmavihāra* path: ethics, sense-restraint, shedding the five hindrances, and pervading every direction with *mettā, karuṇā, muditā, upekkhā*.',
    teachingTakeaway:
      'DN 13 executes a masterclass in ethical transvaluation: "union with the Divine" ceases to be magical ritual and becomes resembling selfless, boundless love.',
    distractorAnalysis: {
      0: {
        trapName: 'Sacrificial Inversion',
        whyTempting: 'Completely contradicts *ahimsā* and DN 5.',
        refutation: 'Early Buddhism opposes blood sacrifice everywhere.',
      },
      2: {
        trapName: 'Pali-Mantra Substitution',
        whyTempting: 'Replaces Vedic chanting with Buddhist chanting.',
        refutation: 'DN 13 demands real ethical transformation and *Brahmavihāra* meditation, not magical recitation.',
      },
      3: {
        trapName: 'Cosmological Denial',
        whyTempting: 'Assumes the Buddha denied Brahmā-realm rebirth altogether.',
        refutation: 'The Buddha confirms in DN 13 (and MN 97) that the four *Brahmavihāras* genuinely lead to *Brahmā-sahavyatā*—while ultimate nibbāna transcends even Brahmā’s heaven.',
      },
    },
  },
  {
    id: 'ebp-q199',
    number: 199,
    tier: 'Expert',
    subfield: 'lay-civic-monastic-ethics',
    topic: 'Six Elements of Escape in AN 6.13',
    sourceAnchor: 'AN 6.13 (Nissāraṇīya Sutta)',
    stem: 'In AN 6.13 (Nissāraṇīya Sutta), what pair of contemplative "escapes" (nissāraṇīyā dhātuyo) crowns the four Brahmavihāras—protecting even compassion and equanimity from subtle ego-distortion or conceptual grasping?',
    options: [
      'Devotion to astrology and ritual fasting',
      'Signless liberation of mind (animittā cetovimutti) as the escape from all distracting signs/themes (sabbanimittānam anusāri viññāṇa), and uprooting the conceit "I am" (asmimānasamugghāta) as the escape from perplexing "how/why" doubt-arrows',
      'Withdrawal into permanent sleep and refusal to help others',
      'Replacing equanimity with fierce sectarian debate',
    ],
    correctIndex: 1,
    correctExplanation:
      'AN 6.13 pairs the four *Brahmavihāras* (*mettā* escaping *vyāpāda*, *karuṇā* escaping *vihesā* cruelty, *muditā* escaping *arati* discontent/envy, *upekkhā* escaping *rāga* lust/bias) with two deeper emancipatory escapes: (5) *animittā cetovimutti* (signless concentration/release) as the escape from chasing sensory/conceptual signs, and (6) *asmimānasamugghāta* (uprooting the "I am" conceit) as the definitive escape from the dart of perplexity ("how could this happen?").',
    teachingTakeaway:
      'AN 6.13 integrates social-emotional ethics (*Brahmavihāras*) directly with deep non-ego insight (*animitta* and *asmimāna-samugghāta*): boundless love matures fully only when "I am" dissolves.',
    distractorAnalysis: {
      0: {
        trapName: 'Astrological / Ascetic Intrusion',
        whyTempting: 'Foreign practices.',
        refutation: 'Neither appears in AN 6.13.',
      },
      2: {
        trapName: 'Quietistic Withdrawal',
        whyTempting: 'Misreads "escape" (*nissaraṇa*) as apathy.',
        refutation: '*Nissaraṇa* is escaping *defilements* (ill-will, cruelty, envy, bias, conceit), not escaping compassionate engagement.',
      },
      3: {
        trapName: 'Polemical Replacement',
        whyTempting: 'Opposite of *upekkhā* and *animitta*.',
        refutation: 'Debate obsession is an *upakkilesa* of mind (*MN 18*).',
      },
    },
  },
  {
    id: 'ebp-q200',
    number: 200,
    tier: 'Basic',
    subfield: 'lay-civic-monastic-ethics',
    topic: 'Five Precepts Framed as Five Great Gifts in AN 8.39',
    sourceAnchor: 'AN 8.39 (Abhisanda Sutta)',
    stem: 'How does AN 8.39 (Abhisanda Sutta) positively reframe the Five Lay Precepts—ordinarily viewed as negative "don’ts"—as "Five Great Gifts" (pañca mahādānāni)?',
    options: [
      'By equating each precept with donating five gold coins to a stūpa',
      'By showing that abstaining from killing, stealing, sexual misconduct, lying, and intoxicants actually bestows the priceless gift of freedom from fear (abhaya), freedom from enmity (avera), and freedom from affliction (abyāpajjha) upon immeasurable sentient beings—and thereby shares in that fearlessness oneself',
      'By limiting the precepts strictly to full-moon Uposatha days',
      'By ranking ritual alms-giving strictly above ethical non-harm',
    ],
    correctIndex: 1,
    correctExplanation:
      'AN 8.39 transforms "mere negative rules" into proactive cosmic generosity: the noble disciple who refrains from killing, stealing, sexual harm, falsehood, and heedlessness-breeding intoxicants gives *immeasurable beings* (*aparimāṇānaṃ sattānaṃ*) the gift of safety from fear, hostility, and harm (*abhayaṃ deti, averaṃ deti, abyāpajjhaṃ deti*)—and having gifted safety universally, becomes a participant in that same safety and peace (*imassa ca abhayassa averassa abyāpajjhassa bhāgī hoti*).',
    teachingTakeaway:
      'In early Buddhism, keeping the Five Precepts is not timid self-denial; it is an active, universal gift of safety to every creature you encounter.',
    distractorAnalysis: {
      0: {
        trapName: 'Monetary-Merit Substitution',
        whyTempting: 'Reduces *mahādāna* to cash offerings.',
        refutation: 'AN 8.39 explicitly elevates ethical restraint *above* material giving as the *mahādānāni* ("streams of merit").',
      },
      2: {
        trapName: 'Uposatha-Only Truncation',
        whyTempting: 'Confuses the 8 Uposatha precepts with the permanent 5 precepts.',
        refutation: 'The Five Precepts are continuous daily practice.',
      },
      3: {
        trapName: 'Material-Over-Moral Inversion',
        whyTempting: 'Opposite of AN 8.39 and DN 5.',
        refutation: 'Both suttas rank moral *sīla* far higher than material *dāna*.',
      },
    },
  },
  {
    id: 'ebp-q201',
    number: 201,
    tier: 'Intermediate',
    subfield: 'lay-civic-monastic-ethics',
    topic: 'Maternal Mettā and Non-Clinging to Views in Sn 1.8',
    sourceAnchor: 'Sn 1.8 (Karaṇīyamettā Sutta)',
    stem: 'In the final stanza of Sn 1.8 (Karaṇīyamettā Sutta), what meditative-soteriological realization completes the famous "as a mother would guard her only child" cultivation of boundless goodwill?',
    options: [
      'Taking a vow to rule over all living beings as a loving king',
      'Retaining intense personal attachment exclusively to one’s biological family',
      'Not falling into speculative views (diṭṭhiñca anupagamma), being virtuous, endowed with vision (dassanena sampanno), and removing greed for sensual pleasures—thereby never coming to lie in a womb again',
      'Abandoning ethical discipline once goodwill becomes warm and pleasant',
    ],
    correctIndex: 2,
    correctExplanation:
      'Sn 1.8 is far more than a sweet poem about kindness: its final verse (*diṭṭhiñca anupagamma, sīlavā dassanena sampanno, kāmesu vineyya gedhaṃ, na hi jātuggabbhaseyya punar eti*) fuses unbounded maternal *mettā* with *diṭṭhi-renunciation*, *sīla*, *dassana* (Stream-entry/direct vision), and release from sensual greed (*kāmesu gedhaṃ*)—culminating in Non-Returning (*na punar eti gabbhaseyyaṃ*).',
    teachingTakeaway:
      'In Sn 1.8, *mettā* is not sentimental attachment; it matures seamlessly into non-clinging insight and liberation from rebirth.',
    distractorAnalysis: {
      0: {
        trapName: 'Paternalistic Sovereignty Swap',
        whyTempting: 'Turns care into political dominion.',
        refutation: 'Sn 1.8 explicitly forbids wishing harm or dominating (*na paro paraṃ nikubbetha*).',
      },
      1: {
        trapName: 'Near-Enemy Family Bias',
        whyTempting: 'Takes the maternal simile literally as exclusive family partiality.',
        refutation: 'The stanza uses maternal courage as an *intensity benchmark* applied equally to *sabba-bhūtesu* ("all beings, weak or strong, seen or unseen").',
      },
      3: {
        trapName: 'Antinomian Warmth Trap',
        whyTempting: 'Drops *sīlavā*.',
        refutation: 'The closing verse explicitly demands *sīlavā* alongside *dassanena sampanno*.',
      },
    },
  },
  {
    id: 'ebp-q202',
    number: 202,
    tier: 'Basic',
    subfield: 'lay-civic-monastic-ethics',
    topic: 'Seven Self-Inflicted Harms of Anger in AN 7.60',
    sourceAnchor: 'AN 7.60 (Kodhana Sutta)',
    stem: 'In AN 7.60 (Kodhana Sutta), what irony about anger (kodha) does the Buddha highlight by listing seven outcomes an enemy wishes upon an adversary?',
    options: [
      'Anger frightens enemies so effectively that it guarantees peaceful community leadership',
      'Anger gives immediate physical strength without any psychological cost',
      'Anger is justified whenever an opponent speaks foolishly',
      'An angry person voluntarily inflicts upon themselves all seven misfortunes their worst enemy prays for—ugliness, painful sleep, mistaking harm for profit, loss of wealth, loss of reputation, alienation of friends, and post-mortem woe',
    ],
    correctIndex: 3,
    correctExplanation:
      'AN 7.60 presents a surgical psychological observation: whatever an ill-wisher hopes will happen to someone they hate ("May they be ugly, sleep poorly, ruin their own interests, lose wealth and respect, lose friends, and fall into misery!"), *kodha* delivers *directly inside the angry person* before it ever touches the target.',
    teachingTakeaway:
      'Anger masquerades as self-defense, yet functionally works as an inside agent doing your enemy’s work on your own nervous system and relationships.',
    distractorAnalysis: {
      0: {
        trapName: 'Intimidation-Respect Confusion',
        whyTempting: 'Assumes rage earns lasting authority.',
        refutation: 'AN 7.60 notes anger alienates friends and destroys reputation (*ayaso hoti*).',
      },
      1: {
        trapName: 'Adrenaline Illusion',
        whyTempting: 'Confuses short-term arousal with real benefit.',
        refutation: 'AN 7.60 points out anger clouds judgment so one harms oneself (*anatthaṃ gaṇhāti*).',
      },
      2: {
        trapName: 'Righteous-Rage License',
        whyTempting: 'Common moralistic defense of hostility.',
        refutation: 'Earlier in *SN 1.71* (*Ghatvā*), killing anger (*kodhaṃ jhatvā*) is the sole killing the noble ones praise.',
      },
    },
  },
  {
    id: 'ebp-q203',
    number: 203,
    tier: 'Basic',
    subfield: 'soteriological-fruition',
    topic: 'Mirror of the Dhamma for Self-Verifying Stream-Entry',
    sourceAnchor: 'DN 16 (Mahāparinibbāna Sutta); SN 55.8–9',
    stem: 'Why does the Buddha give Ānanda the "Mirror of the Dhamma" (dhammādāsa) in DN 16 and SN 55.8 when Ānanda asks about the future destiny of deceased disciples in Nādikā?',
    options: [
      'So a noble disciple possessing the four factors of Stream-Entry (verified confidence in Buddha, Dhamma, Saṅgha, and unbroken noble virtue) can directly verify their own irreversible destiny without relying on a psychic oracle',
      'So monks can gaze into polished bronze mirrors to divine past lives',
      'To prove that laypeople cannot attain Stream-Entry until dying',
      'To establish a priesthood that sells absolution certificates',
    ],
    correctIndex: 0,
    correctExplanation:
      'Tired of being asked post-mortem destinies one by one, the Buddha teaches Ānanda the *Dhammādāsa* ("Mirror of the Dhamma"): any noble disciple endowed with *aveccappasāda* (experientially verified confidence) in Buddha, Dhamma, and Saṅgha plus *ariyakanta-sīla* (virtues dear to the noble ones, unbroken and conducive to *samādhi*) can declare for themselves: "Destroyed for me are hell, animal womb, hungry-ghost realm, and lower states; I am a *sotāpanna*, not liable to fall back, assured of full awakening!"',
    teachingTakeaway:
      'Stream-Entry in early Buddhism is *self-verifiable in this life* through transparent diagnostic markers, never outsourced to priestly guesswork.',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Scrying Misreading',
        whyTempting: 'Takes *ādāsa* ("mirror") as divination tool.',
        refutation: '*Dhammādāsa* is an epistemic metaphor for four clear self-diagnostic criteria.',
      },
      2: {
        trapName: 'Post-Mortem-Only Myth',
        whyTempting: 'Assumes fruits occur only after death.',
        refutation: 'Nādikā laypeople (both men and women) had already realized these fruits while alive.',
      },
      3: {
        trapName: 'Sacerdotal Gatekeeping',
        whyTempting: 'Directly opposed to the Buddha’s stated reason for giving the teaching.',
        refutation: 'The mirror explicitly empowers the practitioner to know for themselves (*attanā va attānaṃ byākareyya*).',
      },
    },
  },
  {
    id: 'ebp-q204',
    number: 204,
    tier: 'Basic',
    subfield: 'soteriological-fruition',
    topic: 'Fingernail Dust vs. Great Earth Simile for Stream-Entry',
    sourceAnchor: 'SN 13.1 (Nakhasikhā Sutta)',
    stem: 'In SN 13.1 (Nakhasikhā Sutta), what does the Buddha illustrate by comparing a tiny speck of dust lifted onto his fingernail against the vast great earth?',
    options: [
      'How tiny a Stream-enterer’s remaining wisdom is compared to a worldling’s',
      'How tiny a tiny pebble weighs compared to royal donations',
      'How vast the remaining suffering (dukkha) of at most seven future births is compared to the mountain of saṃsāric suffering already exhausted upon attaining Stream-Entry',
      'How small the human planet is compared to outer space',
    ],
    correctIndex: 2,
    correctExplanation:
      'In the *Abhisamaya-saṃyutta* (SN 13.1–11), using ten dramatic proportion similes (fingernail dust vs. great earth, two drops vs. the ocean, tiny gravel vs. Mount Sineru), the Buddha tells monks that for a noble disciple who has broken through to the Four Noble Truths (*abhisamaya*), the *dukkha* already extinguished is like the whole earth, whereas what remains across at most seven births (*sattakkhattuparama*) is like the pinch of dust on a fingernail.',
    teachingTakeaway:
      'Stream-Entry is not a minor consolation prize: breaking the first three fetters eliminates the overwhelming preponderance of future *saṃsāric* suffering.',
    distractorAnalysis: {
      0: {
        trapName: 'Inverted Proportion Error',
        whyTempting: 'Reverses what is tiny vs. what is vast.',
        refutation: 'The fingernail dust represents *remaining* dukkha; the great earth represents *already exhausted* dukkha.',
      },
      1: {
        trapName: 'Material-Donation Misreading',
        whyTempting: 'Unrelated to SN 13.',
        refutation: 'SN 13 compares quantities of *dukkha* before and after *dhammābhisamaya*.',
      },
      3: {
        trapName: 'Cosmological Scale Swap',
        whyTempting: 'Modern astronomy projection.',
        refutation: 'The simile is strictly soteriological, not astrophysical.',
      },
    },
  },
  {
    id: 'ebp-q205',
    number: 205,
    tier: 'Intermediate',
    subfield: 'soteriological-fruition',
    topic: 'Guaranteed Fruition of Saddhānusārī & Dhammānusārī',
    sourceAnchor: 'SN 25.1–10 (Okkantika-saṃyutta)',
    stem: 'According to SN 25 (Okkantika-saṃyutta), what extraordinary soteriological guarantee applies to both the Faith-Follower (saddhānusārī) and the Dhamma-Follower (dhammānusārī) who deeply accept that the six sense bases and aggregates are impermanent and unstable?',
    options: [
      'They may still fall back into animal or hell rebirths if they do not ordain immediately',
      'They must wait another hundred cosmic eons before entering the noble stream',
      'They have entered the fixed course of rightness (okkantā sammattaniyāmaṃ), transcended the plane of worldlings, and are incapable of dying without first realizing the fruit of Stream-Entry (abhabbo kālaṃ kātuṃ yāva na sotāpattiphalaṃ sacchikaroti)',
      'Only the Dhammānusārī attains liberation; the Saddhānusārī remains a worldling',
    ],
    correctIndex: 2,
    correctExplanation:
      'Across all ten suttas of SN 25 (eye, forms, eye-consciousness, contact, feeling, perception, volition, craving, elements, aggregates), the Buddha places *both* the *saddhānusārī* (who places serene trust in this teaching of impermanence) and the *dhammānusārī* (who gains moderate reflective acceptance through wisdom) inside the *sammattaniyāma* ("fixed course of rightness"): neither can commit the five heinous deeds, and neither can pass away without attaining *sotāpattiphala*.',
    teachingTakeaway:
      'Even the *path-moment* leading into Stream-Entry (*saddhānusārī* / *dhammānusārī*) already secures irreversible momentum before death.',
    distractorAnalysis: {
      0: {
        trapName: 'Reversible-Status Error',
        whyTempting: 'Assumes path-attainers can still fall to lower realms.',
        refutation: 'SN 25 explicitly affirms they have *puthujjanabhūmiṃ vītivatto* ("transcended the worldling plane").',
      },
      1: {
        trapName: 'Infinite-Delay Myth',
        whyTempting: 'Confuses early-Buddhism Stream-Entry with cosmic Bodhisatta timelines.',
        refutation: 'SN 25 guarantees realization *before physical death* in this very life (*yāva na sotāpattiphalaṃ sacchikaroti*).',
      },
      3: {
        trapName: 'Intellectualist Bias',
        whyTempting: 'Privileges analytical *dhammānusārī* over trusting *saddhānusārī*.',
        refutation: 'Every single sutta in SN 25 gives *both* identical soteriological assurance.',
      },
    },
  },
  {
    id: 'ebp-q206',
    number: 206,
    tier: 'Advanced',
    subfield: 'soteriological-fruition',
    topic: 'Threefold Training Matrix Across Four Stages',
    sourceAnchor: 'AN 3.85–86 (Sekha Suttas)',
    stem: 'In AN 3.85–86 (Sekha Suttas), how do the Threefold Trainings—virtue (sīla), concentration (samādhi), and wisdom (paññā)—align differentially across the four stages of awakening?',
    options: [
      'A Sotāpanna fulfills paññā completely first, and only later learns sīla',
      'All four stages have identical levels of samādhi and paññā, differing only in robes',
      'All four stages skip samādhi completely if paññā is strong',
      'Sotāpanna and Sakadāgāmī have fulfilled sīla completely while practicing samādhi and paññā in measure; Anāgāmī has fulfilled sīla and samādhi completely while practicing paññā in measure; only the Arahant fulfills all three completely',
    ],
    correctIndex: 3,
    correctExplanation:
      'AN 3.85–86 offer one of the cleanest structural maps in the canon: *sīlasu paripūrakārī* (complete in ethical discipline) characterizes *Sotāpanna* and *Sakadāgāmī* (with partial *samādhi* and *paññā*); *samādhismiṃ paripūrakārī* joins *sīla* at the *Anāgāmī* stage (explaining why sensual lust and ill-will—the core *samādhi*-blocks—are completely gone); and only the *Arahant* is *paripūrakārī* in *sīla, samādhi,* AND *paññā*.',
    teachingTakeaway:
      'AN 3.85–86 prove that mature ethical perfection arrives right at Stream-Entry, whereas deep *samādhi* maturity defines Non-Returning and complete *paññā* crowns Arahantship.',
    distractorAnalysis: {
      0: {
        trapName: 'Inverted Sequence Error',
        whyTempting: 'Puts full *paññā* before *sīla*.',
        refutation: 'Full *paññā* (*āsavakkhaya*) defines Arahantship, not Stream-Entry.',
      },
      1: {
        trapName: 'Flat-Equality Myth',
        whyTempting: 'Ignores progressive elimination of fetters.',
        refutation: 'AN 3.85–86 explicitly differentiates partial (*mattaso kārī*) from complete (*paripūrakārī*) mastery.',
      },
      2: {
        trapName: 'Samādhi-Deletion Error',
        whyTempting: 'Ultra-dry-insight misreading.',
        refutation: 'Both *Sotāpanna* (*mattaso*) and *Anāgāmī* (*paripūrakārī*) cultivate *samādhi*.',
      },
    },
  },
  {
    id: 'ebp-q207',
    number: 207,
    tier: 'Expert',
    subfield: 'soteriological-fruition',
    topic: 'Three Sub-Types of Sotāpanna by Spiritual Faculties',
    sourceAnchor: 'AN 3.86; AN 9.12; SN 48.24',
    stem: 'In AN 3.86 and AN 9.12, what three sub-classifications distinguish Stream-enterers (Sotāpannas) according to the sharpness of their five spiritual faculties (indriyāni)?',
    options: [
      'One-seeder (ekabījī—at most one more human birth), clan-to-clan (kolaṅkola—two or three good births), and seven-times-at-most (sattakkhattuparama—at most seven births among humans and devas)',
      'Forest-dweller, village-dweller, and royal-chaplain',
      'Beginner-translator, intermediate-preacher, and master-abbot',
      'Eternal-stream, broken-stream, and dry-stream',
    ],
    correctIndex: 0,
    correctExplanation:
      'While all *Sotāpannas* have cut fetters 1–3 and cannot fall to lower realms (*avinipātadhammo*), AN 3.86 and AN 9.12 grade their remaining *saṃsāric* trajectory by faculty strength (*SN 48.24*): *ekabījī* takes only one more human existence before Arahantship; *kolaṅkola* wanders through two or three good families; *sattakkhattuparama* completes the journey in at most seven births among devas and humans.',
    teachingTakeaway:
      'Even within Stream-Entry, early Buddhism tracks fine-grained variation in remaining residual momentum (*ekabījī, kolaṅkola, sattakkhattuparama*).',
    distractorAnalysis: {
      1: {
        trapName: 'Monastic-Lifestyle Confusion',
        whyTempting: 'Sociological types unrelated to rebirth caps.',
        refutation: 'The three sub-types specifically measure remaining rebirth horizons.',
      },
      2: {
        trapName: 'Academic-Rank Fabrication',
        whyTempting: 'Institutional roles.',
        refutation: 'Absent from Nikāya fruition maps.',
      },
      3: {
        trapName: 'Fictional Typology',
        whyTempting: 'Play on "stream."',
        refutation: 'Stream-Entry is never "broken" (*niyato sambodhiparāyaṇo*).',
      },
    },
  },
  {
    id: 'ebp-q208',
    number: 208,
    tier: 'Intermediate',
    subfield: 'soteriological-fruition',
    topic: 'Why the Once-Returner (Sakadāgāmī) Still Returns Once',
    sourceAnchor: 'MN 14 (Cūḷadukkhakkhandha); AN 3.86; AN 10.13',
    stem: 'What differentiates the Once-Returner (Sakadāgāmī) from both the Stream-enterer and the Non-returner regarding the fourth and fifth fetters (sensual desire and ill-will)?',
    options: [
      'The Sakadāgāmī has completely eradicated sensual desire and ill-will, whereas the Anāgāmī still has them weakly',
      'The Sakadāgāmī has cut fetters 1–3 AND substantially attenuated (tanubhūtā) greed, hatred, and delusion (sensual desire and ill-will) without fully severing them—hence returning once more to this world before making an end of suffering',
      'The Sakadāgāmī has not yet cut identity-view (sakkāya-diṭṭhi)',
      'The Sakadāgāmī attains awakening solely by giving lavish alms without any insight',
    ],
    correctIndex: 1,
    correctExplanation:
      'In the classic Nikāya formula (AN 3.86; MN 6), the *Sakadāgāmī* has permanently destroyed the first three fetters AND significantly thinned out (*tanuttā*) *rāga, dosa, moha* (specifically weakening *kāma-rāga* and *vyāpāda*). Because sensual craving is attenuated rather than uprooted (*anabhisambhuṇitvā* vs. *anavasesappahāna*), it still pulls for at most one return (*sakid eva imaṃ lokaṃ āgantvā*)—contrasting with the *Anāgāmī*, who severs *kāma-rāga* and *vyāpāda* completely.',
    teachingTakeaway:
      '*Sakadāgāmī* marks genuine *qualitative attenuation* of greed and anger prior to their *complete surgical eradication* at Non-Returning.',
    distractorAnalysis: {
      0: {
        trapName: 'Sakadāgāmī–Anāgāmī Inversion',
        whyTempting: 'Swaps the third stage with the second stage.',
        refutation: 'Complete eradication of *kāma-rāga* and *vyāpāda* defines *Anāgāmī* (*orambhāgiyānaṃ saṃyojanānaṃ parikkhayā*).',
      },
      2: {
        trapName: 'Fetter-Regression Error',
        whyTempting: 'Forgets each stage builds cumulatively on prior cuts.',
        refutation: '*Sakkāya-diṭṭhi* is permanently severed already at Stream-Entry.',
      },
      3: {
        trapName: 'Merit-Only Misreading',
        whyTempting: 'Reduces noble fruition to generosity.',
        refutation: 'All four noble paths require direct *dhammacakkhu* / *vipassanā* insight.',
      },
    },
  },
  {
    id: 'ebp-q209',
    number: 209,
    tier: 'Expert',
    subfield: 'soteriological-fruition',
    topic: 'Five Sub-Types of Non-Returner (Anāgāmī)',
    sourceAnchor: 'AN 9.12; DN 33 (Saṅgīti Sutta); SN 46.3',
    stem: 'Which five trajectories distinguish Non-returners (Anāgāmīs) who pass away before realizing Arahantship in this life, as cataloged in AN 9.12 and SN 46.3?',
    options: [
      'Returning once as a king, twice as a merchant, thrice as a monk, four times as a deva, or five times as a nāga',
      'Attaining parinibbāna immediately in the Pure Abodes or after brief rebirths strictly on earth',
      'Antarā-parinibbāyī (in the interval before landing), upahacca-parinibbāyī (soon after arising in Pure Abodes), asaṅkhāra-parinibbāyī (without strenuous prompting), sasaṅkhāra-parinibbāyī (with deliberate exertion), and uddhaṃsota-akaniṭṭhagāmī (ascending upstream through the five Pure Abodes to Akaniṭṭha)',
      'Falling back down into sensual-realm human birth if meditative bliss fades',
    ],
    correctIndex: 2,
    correctExplanation:
      'AN 9.12, DN 33, and SN 46.3 classify five non-returning trajectories beyond the sensual realm (*kāma-dhātu*): (1) *antarā-parinibbāyī* (realizing nibbāna "in-between" or early in the Pure Abodes lifespan); (2) *upahacca-parinibbāyī* (beyond the midpoint / upon touching down); (3) *asaṅkhāra-parinibbāyī* (effortlessly); (4) *sasaṅkhāra-parinibbāyī* (with deliberate meditative exertion); and (5) *uddhaṃsota-akaniṭṭhagāmī* (passing upward successively from *Aviha* through *Atappa, Sudassa, Sudassī* to *Akaniṭṭha*).',
    teachingTakeaway:
      'Even among Non-Returners, the Nikāyas map precise speed and effort differentials—while ruling out any return to the turbulent sensual world.',
    distractorAnalysis: {
      0: {
        trapName: 'Sensual-Rebirth Contradiction',
        whyTempting: 'Confuses *Anāgāmī* with *Sotāpanna*.',
        refutation: 'An *Anāgāmī* ("non-returner") by definition *anāvattidhammo*—never returns to *kāmaloka*.',
      },
      1: {
        trapName: 'Earth-Rebirth Mix',
        whyTempting: 'Places post-mortem *Anāgāmī* births back on earth.',
        refutation: 'Post-mortem *Anāgāmīs* arise exclusively in the *Suddhāvāsa* (Pure Abodes) or fine-material Brahmā planes.',
      },
      3: {
        trapName: 'Regression Myth',
        whyTempting: 'Conflates *Anāgāmī* with ordinary *puthujjana* jhāna practitioners (*AN 4.123*).',
        refutation: 'All five *Anāgāmī* types are irreversible (*na puna imaṃ lokaṃ āgacchati*).',
      },
    },
  },
  {
    id: 'ebp-q210',
    number: 210,
    tier: 'Advanced',
    subfield: 'soteriological-fruition',
    topic: 'Infant Simile and Latent Tendencies (Anusaya) in MN 64',
    sourceAnchor: 'MN 64 (Mahāmāluṅkya Sutta)',
    stem: 'In MN 64 (Mahāmāluṅkya Sutta), why does the Buddha refute Māluṅkyaputta’s assumption that a newborn baby cannot possess the five lower fetters because the baby has no conscious thoughts of self-theories, doubt, rules, sex, or hatred?',
    options: [
      'Because babies already remember advanced Sanskrit philosophy from past lives',
      'Because newborn babies immediately speak harsh words when hungry',
      'Because Māluṅkyaputta is confusing conscious overt obsession (pariyuṭṭhāna) with latent underlying tendencies (anusaya): even though a baby lacks conceptual "identity-view" or "sensual objects," the latent disposition toward all five lower fetters already lies dormant in its psychological continuum',
      'Because the five lower fetters are physically inherited strictly from parents’ bloodline',
    ],
    correctIndex: 2,
    correctExplanation:
      'Māluṅkyaputta protests: "An innocent infant lying on its back has no notion of ‘identity,’ ‘teachings,’ ‘rituals,’ ‘sensual pleasures,’ or ‘beings’—so how could the five lower fetters arise in it?" The Buddha immediately distinguishes *active occurrence* from *anusaya* (dormant/latent tendency): *sakkāyadiṭṭhānusayo tassa anuseti yeva* ("the underlying tendency to identity-view lies latent in it nonetheless!"). Likewise, merely suppressing overt lust in *jhāna* without uprooting the *anusaya* leaves the fetter intact.',
    teachingTakeaway:
      'MN 64 introduces a vital depth-psychology distinction: *absence of conscious symptom* (whether in an infant or a calm meditator) ≠ *uprooting of latent tendency (anusaya)*.',
    distractorAnalysis: {
      0: {
        trapName: 'Pre-Birth Scholasticism',
        whyTempting: 'Fabricated cognitive claim.',
        refutation: 'MN 64 explicitly concedes the infant lacks conscious notions (*na ca tassa... hoti*).',
      },
      1: {
        trapName: 'Behavioral Overreading',
        whyTempting: 'Focuses on crying.',
        refutation: 'The argument turns strictly on dormant *anusaya* beneath conscious articulation.',
      },
      3: {
        trapName: 'Genetic Determinism',
        whyTempting: 'Biological inheritance error.',
        refutation: '*Anusayas* belong to conditioned mental continuity (*kilesa-saṅkhāra*), not parental blood.',
      },
    },
  },
  {
    id: 'ebp-q211',
    number: 211,
    tier: 'Expert',
    subfield: 'soteriological-fruition',
    topic: 'Laundered Cloth Simile: Sakkāya-Diṭṭhi vs. Asmimāna',
    sourceAnchor: 'SN 22.89 (Khemaka Sutta)',
    stem: 'In SN 22.89 (Khemaka Sutta), what subtle psychological residue does the dying monk Khemaka illustrate with freshly laundered cloth that still carries the faint scent of soap-alkali and cow-dung?',
    options: [
      'That a noble trainee can intellectually and experientially reject every self-view across all five aggregates ("neither form nor feeling... is self")—and yet still feel a subtle, unlocated visceral sense of "I am" (asmimāna) lingering across the aggregates like scent in clean cloth until full Arahantship',
      'That monks should wash their robes with scented flowers before entering jhāna',
      'That a Stream-enterer secretly believes in an eternal cosmic soul outside the aggregates',
      'That physical cleanliness is more important than mental wisdom',
    ],
    correctIndex: 0,
    correctExplanation:
      'When senior elders ask sick Khemaka whether he still sees self or belonging-to-self in any of the five aggregates, he says "No—none of the five is self or mine." Yet he admits honestly: "I am not yet an Arahant; with respect to the five clinging-aggregates, *‘I am’* (*asmīti*) has not yet been uprooted—though I do not regard *‘this I am’* (*ayam aham asmīti*)." Just as clean laundered cloth retains a lingering alkali odor until stored in a scented chest, *asmimāna* (subtle non-conceptual ego-scent) persists after theoretical *sakkāya-diṭṭhi* collapses, fading completely only upon contemplating rise-and-fall until Arahantship.',
    teachingTakeaway:
      'SN 22.89 solves a huge contemplative puzzle: why someone who genuinely knows "no aggregate is self" can still feel a diffuse, unlocated "I am" vibe—and how rise-and-fall insight wears it away.',
    distractorAnalysis: {
      1: {
        trapName: 'Robes-Care Literalism',
        whyTempting: 'Takes the cloth laundry simile literally.',
        refutation: 'Khemaka explicitly introduces the cloth as an analogy (*seyyathāpi*) for *asmimāna* in an *ariyasāvaka*.',
      },
      2: {
        trapName: 'Transcendental-Self Projection',
        whyTempting: 'Reads unlocated "I am" as validation of an extra-aggregate *ātman*.',
        refutation: 'Khemaka calls that lingering "I am" a *defilement/conceit* to be completely eradicated (*samugghātaṃ gacchati*) to become an Arahant!',
      },
      3: {
        trapName: 'Hygiene Substitution',
        whyTempting: 'Unrelated.',
        refutation: 'Misses the soteriological point entirely.',
      },
    },
  },
  {
    id: 'ebp-q212',
    number: 212,
    tier: 'Expert',
    subfield: 'soteriological-fruition',
    topic: 'Conceiving (Maññitaṃ) as Disease and Boil in MN 140',
    sourceAnchor: 'MN 140 (Dhātuvibhaṅga Sutta)',
    stem: 'In MN 140 (Dhātuvibhaṅga Sutta), why does the Buddha tell the former king Pukkusāti that thoughts such as "I am," "I am this," "I shall be," or "I shall not be" are "a disease, a boil, a dart"?',
    options: [
      'Because grammatical future tenses are inherently sinful in Pali',
      'Because all such identity-conceivings (maññitāni) are agitated ego-constructions born of clinging to the six elements and six contact-bases; only by ceasing all conceiving across past, present, and future does one become a "sage at peace" (muni santo) beyond birth and death',
      'Because Pukkusāti should stop eating solid food while meditating in the potter’s shed',
      'Because kings are incapable of understanding non-self',
    ],
    correctIndex: 1,
    correctExplanation:
      'In the dramatic nocturnal encounter in a potter’s shed (MN 140), after guiding Pukkusāti through the six elements, six contact-bases, and progressive equanimity refined like gold in a furnace, the Buddha diagnoses *maññitaṃ* ("ego-conceiving"): *"I am" is a conceiving; "I am this" is a conceiving; "I shall be / not be / endowed with form / formless / percipient / non-percipient / neither"* are all conceivings—a disease (*rogo*), boil (*gaṇḍo*), and dart (*sallaṃ*). Overcoming all conceivings, the sage is at peace (*muni santo*), neither born nor aging nor dying.',
    teachingTakeaway:
      'MN 140 shows that ego-liberation dissolves not only present "I am," but *temporal projection* ("I will be / I will not be") as forms of *maññitaṃ*.',
    distractorAnalysis: {
      0: {
        trapName: 'Grammatical Taboo Error',
        whyTempting: 'Confuses existential conceiving with ordinary verb tenses.',
        refutation: 'An Arahant uses future verbs conventionally (*SN 1.25*) without ego-conceiving.',
      },
      2: {
        trapName: 'Ascetic-Fasting Intrusion',
        whyTempting: 'Invented detail.',
        refutation: 'MN 140 focuses on elements, feelings, equanimity, and abandoning *maññitaṃ*.',
      },
      3: {
        trapName: 'Status-Exclusion Fallacy',
        whyTempting: 'Pukkusāti had just abdicated kingship.',
        refutation: 'Pukkusāti immediately attains Non-Returning (*opapātiko*) that very night upon hearing the discourse!',
      },
    },
  },
  {
    id: 'ebp-q213',
    number: 213,
    tier: 'Advanced',
    subfield: 'soteriological-fruition',
    topic: 'Sevenfold Typology of Noble Persons in MN 70',
    sourceAnchor: 'MN 70 (Kīṭāgiri Sutta)',
    stem: 'In MN 70 (Kīṭāgiri Sutta), which two of the seven types of noble persons have "no further task to accomplish with diligence" (na appamādena karaṇīyaṃ), and what separates the remaining five trainees (sekhas)?',
    options: [
      'Only the Saddhānusārī and Dhammānusārī are finished; the other five are still beginners',
      'All seven noble persons must still strive to avoid falling back into lower realms',
      'Only the Ubhatobhāga-vimutta Arahant is finished; the Paññā-vimutta Arahant is merely a trainee',
      'Both Ubhatobhāga-vimutta (dual-liberated) and Paññā-vimutta (wisdom-liberated) Arahants have completed the task with nothing left to do through diligence; the remaining five (Kāyasakkhī, Diṭṭhippatta, Saddhāvimutta, Dhammānusārī, Saddhānusārī) are still trainees (sekhas) whose influxes are not yet fully destroyed',
    ],
    correctIndex: 3,
    correctExplanation:
      'MN 70 preserves the canonical sevenfold noble taxonomy: (1) *Ubhatobhāga-vimutta* (touched the formless *vimokkhas* with the body AND destroyed *āsavas* via wisdom); (2) *Paññā-vimutta* (did not dwell in the formless *vimokkhas* yet completely destroyed *āsavas* via wisdom). Both 1 and 2 are fully awakened Arahants (*katakaraṇīya*, task completed)! Types 3–5 (*kāyasakkhī* "body-witness," *diṭṭhippatta* "vision-attained," *saddhāvimutta* "faith-released") and 6–7 (*dhammānusārī*, *saddhānusārī*) are *sekhas* who still have fetters to finish with diligence (*appamādena karaṇīyaṃ*).',
    teachingTakeaway:
      'MN 70 keeps *meditative range* (formless *vimokkhas*) distinct from *liberative completeness* (*āsavakkhaya*): both *ubhatobhāga-vimutta* and *paññā-vimutta* stand equal as finished Arahants.',
    distractorAnalysis: {
      0: {
        trapName: 'Entry-vs.-Summit Inversion',
        whyTempting: 'Reverses the bottom two with the top two.',
        refutation: '*Saddhānusārī* and *Dhammānusārī* are entering Stream-Entry; the top two are Arahants.',
      },
      1: {
        trapName: 'Reversible-Arahant Error',
        whyTempting: 'Denies finality of *āsavakkhaya*.',
        refutation: 'MN 70 explicitly calls the top two *katakaraṇīya* ("done what had to be done") and incapable of heedless relapse.',
      },
      2: {
        trapName: 'Paññā-vimutta Downgrade',
        whyTempting: 'Assumes *paññā-vimutta* is second-class.',
        refutation: 'MN 70 explicitly groups *paññā-vimutta* right alongside *ubhatobhāga-vimutta* as having destroyed the *āsavas* completely.',
      },
    },
  },
  {
    id: 'ebp-q214',
    number: 214,
    tier: 'Expert',
    subfield: 'soteriological-fruition',
    topic: 'Epistemic Sequence in Susīma Sutta (SN 12.70)',
    sourceAnchor: 'SN 12.70 (Susīma Sutta)',
    stem: 'In SN 12.70 (Susīma Sutta), when Susīma is baffled that newly declared Arahants possess neither psychic supernormal powers (iddhi, divine ear, mind-reading) nor peaceful formless attainments, what two-step epistemic sequence does the Buddha declare invariable?',
    options: [
      'First psychic levitation arises; afterward dependent origination is inferred',
      'First comes knowledge of the stability of Dhamma (dhammaṭṭhiti-ñāṇa, knowing dependent origination); afterward comes knowledge of Nibbāna (nibbāne ñāṇaṃ)',
      'First one masters all four formless spheres; afterward one hears about dependent origination',
      'First one claims Arahantship by faith; afterward wisdom slowly catches up over lifetimes',
    ],
    correctIndex: 1,
    correctExplanation:
      'Susīma infiltrated the Saṅgha to steal the secret of *iddhis*, and was shocked when *paññā-vimutta* monks candidly denied having psychic powers or *arūpa* attainments yet confirmed *khīṇā jāti* (Arahantship). Asking the Buddha how this is possible, Susīma hears the landmark principle: *pubbe kho Susīma dhammaṭṭhitiñāṇaṃ, pacchā nibbāne ñāṇaṃ*—"First, Susīma, comes knowledge of the regularity/causal stability of Dhamma [dependent arising and impermanence of the five aggregates]; afterward comes knowledge of Nibbāna."',
    teachingTakeaway:
      'SN 12.70 establishes causal insight (*dhammaṭṭhiti-ñāṇa*)—not psychic powers or formless trances—as the invariable epistemic gateway to Nibbāna.',
    distractorAnalysis: {
      0: {
        trapName: 'Siddhi-First Distortion',
        whyTempting: 'Susīma’s exact expectation.',
        refutation: 'The *paññā-vimutta* monks explicitly lack the five mundane *abhiññās* and *arūpa* spheres.',
      },
      2: {
        trapName: 'Arūpa-Prerequisite Error',
        whyTempting: 'Contradicts the *paññā-vimutta* profile in SN 12.70.',
        refutation: 'The monks specifically answer "No" when asked if they dwell in those peaceful *arūpa* liberations.',
      },
      3: {
        trapName: 'Faith-Before-Knowledge Misreading',
        whyTempting: 'Assumes premature declaration.',
        refutation: 'Final liberation is verified directly only after *dhammaṭṭhiti-ñāṇa* matures into *nibbāne ñāṇaṃ*.',
      },
    },
  },
  {
    id: 'ebp-q215',
    number: 215,
    tier: 'Intermediate',
    subfield: 'soteriological-fruition',
    topic: 'Four Modes of Progress (Paṭipadā) in AN 4.162–163',
    sourceAnchor: 'AN 4.162–163 (Vitthāra & Asubha Suttas)',
    stem: 'In AN 4.162–163, what four modes of practice (catasso paṭipadā) show that speed of awakening and affective comfort along the path vary across practitioners without invalidating any of the four?',
    options: [
      'Painful progress with slow direct knowledge, painful progress with quick direct knowledge, pleasant progress with slow direct knowledge, and pleasant progress with quick direct knowledge',
      'Strict monasticism, lax monasticism, wealthy lay life, and hermit life',
      'Sudden enlightenment without ethics, gradual enlightenment without meditation, devotional chanting, and ritual silence',
      'Four caste-specific paths corresponding to Khattiya, Brahmin, Vessa, and Sudda',
    ],
    correctIndex: 0,
    correctExplanation:
      'AN 4.162–163 trace the four combinations of affective difficulty (*dukkhā* vs. *sukhā*, e.g., wrestling fiercely with stubborn defilements or relying on *asubha* reflections vs. gliding effortlessly through the four *jhānas*) × speed of faculty maturation (*dandhābhiññā* slow vs. *khippābhiññā* swift, depending on whether the five faculties—faith, energy, mindfulness, concentration, wisdom—are dull or keen). All four lead to *āsavakkhaya*!',
    teachingTakeaway:
      'Early Buddhism normalizes diverse contemplative temperaments: struggling slowly does not mean your path is broken, and gliding swiftly through *jhāna* is not the sole valid route.',
    distractorAnalysis: {
      1: {
        trapName: 'Sociological-Lifestyle Swap',
        whyTempting: 'Unrelated status categories.',
        refutation: 'The four *paṭipadās* measure affective ease and speed of insight.',
      },
      2: {
        trapName: 'Sectarian Polemic Projection',
        whyTempting: 'Projects later Chan sudden/gradual split.',
        refutation: 'All four *paṭipadās* involve ethical discipline and the five faculties (*saddhā, viriya, sati, samādhi, paññā*).',
      },
      3: {
        trapName: 'Varṇa-Path Fabrication',
        whyTempting: 'Contradicts universal Dharma.',
        refutation: 'The Buddha never assigns meditative paths by birth caste.',
      },
    },
  },
  {
    id: 'ebp-q216',
    number: 216,
    tier: 'Expert',
    subfield: 'soteriological-fruition',
    topic: 'White-Lotus vs. Red-Lotus Contemplative in AN 4.87',
    sourceAnchor: 'AN 4.87 (Putta Sutta)',
    stem: 'In AN 4.87 (Putta Sutta), what distinguishes the "white-lotus contemplative" (samaṇapuṇḍarīka) from the "red-lotus contemplative" (samaṇapaduma) among four types of ascetics?',
    options: [
      'Both have completely destroyed the taints (āsavas) and attained liberation of mind and wisdom here and now; the samaṇapuṇḍarīka does NOT dwell touching the eight meditative liberations with the body (paññā-vimutta), whereas the samaṇapaduma DOES dwell touching the eight liberations (ubhatobhāga-vimutta)',
      'The samaṇapuṇḍarīka is an unawakened beginner, whereas the samaṇapaduma is a Stream-enterer',
      'The samaṇapuṇḍarīka wears white lay clothes, whereas the samaṇapaduma wears red robes',
      'The samaṇapuṇḍarīka practices loving-kindness only, whereas the samaṇapaduma practices compassion only',
    ],
    correctIndex: 0,
    correctExplanation:
      'AN 4.87 (often paired with AN 4.88–90) classifies four ascetics: (1) *samaṇamacala* ("unshakeable ascetic") = the trainee (*sekha*, compared to a crown prince assured of kingship); (2) *samaṇapuṇḍarīka* ("white-lotus ascetic") = an Arahant who has destroyed the *āsavas* without dwelling in the eight *vimokkhas*; (3) *samaṇapaduma* ("red-lotus ascetic") = an Arahant who has destroyed the *āsavas* AND dwells touching the eight *vimokkhas* with the body; and (4) *samaṇesu samaṇasukhumāla* ("most refined ascetic") = an Arahant living delicately on requisites chiefly when specifically invited, largely unassailed by ailments.',
    teachingTakeaway:
      'Notice the subtle cross-sutta mapping: AN 4.87’s *white-lotus* vs. *red-lotus* distinction echoes MN 70’s *paññā-vimutta* vs. *ubhatobhāga-vimutta* Arahants—and places *both* lotuses at full *āsavakkhaya*!',
    distractorAnalysis: {
      1: {
        trapName: 'Sekha-Confusion Error',
        whyTempting: 'Confuses the *white-lotus* ascetic with the first type (*samaṇamacala*).',
        refutation: 'In AN 4.87, it is *samaṇamacala* who is the *sekha* trainee; both *puṇḍarīka* and *paduma* have fully destroyed the *āsavas*.',
      },
      2: {
        trapName: 'Color-of-Robes Literalism',
        whyTempting: 'Takes lotus colors as garment codes.',
        refutation: 'White and red lotuses symbolize contemplative distinction in *vimokkha* mastery, not dress.',
      },
      3: {
        trapName: 'Brahmavihāra Split Guess',
        whyTempting: 'Arbitrary thematic split.',
        refutation: 'The exact defining variable in AN 4.87 is touching vs. not touching the *aṭṭha vimokkhā* (*kāyena phusitvā viharati*).',
      },
    },
  },
  {
    id: 'ebp-q217',
    number: 217,
    tier: 'Expert',
    subfield: 'soteriological-fruition',
    topic: 'The Unfindable Tathāgata Here and Now in MN 22',
    sourceAnchor: 'MN 22 (Alagaddūpama Sutta)',
    stem: 'In MN 22 (Alagaddūpama Sutta), when critics accuse the Buddha of being an annihilationist (venayiko) who teaches the destruction of an existing being, how does his declaration that a liberated monk is "untraceable" (ananuvejjo) refute the charge?',
    options: [
      'He admits the Arahant’s soul escapes to an invisible planet out of Indra’s sight',
      'He points out that a monk with a liberated mind cannot be pinned down or located inside any aggregate even right here in this present life (diṭṭhe va dhamme ananuvejjo), so "annihilation of a real being" rests on a false reification of self',
      'He withdraws the teaching of non-self so as not to offend critics',
      'He teaches that every Arahant is reborn eternally in the Thirty-Three Heaven',
    ],
    correctIndex: 1,
    correctExplanation:
      'In MN 22, the Buddha notes that when a monk’s mind is liberated (*evaṃ vimuttacittaṃ bhikkhuṃ*), not even the devas led by Indra, Brahmā, and Pajāpati searching thoroughly can discern "here rests the consciousness of a Tathāgata" (*idaṃ nissitaṃ tathāgatassa viññāṇan ti*). Why? Because *"a Tathāgata is untraceable even here and now in this very visible life"* (*diṭṭhe va dhamme ahaṃ tathāgataṃ ananuvejjo ti vadāmi*)—refuting both eternalist substance and annihilationist destruction of an entity.',
    teachingTakeaway:
      'Annihilationism presupposes an existing substantial self that gets destroyed at death; MN 22 undercuts that presupposition *before death* by showing the liberated one is already unfindable in the aggregates.',
    distractorAnalysis: {
      0: {
        trapName: 'Stealth-Soul Eternalism',
        whyTempting: 'Reads "Gods cannot find him" as hiding in a cosmic sanctuary.',
        refutation: 'The inability of devas to locate *viññāṇa* means consciousness no longer takes *nissaya* (clinging foothold) in any realm.',
      },
      2: {
        trapName: 'Doctrinal Retreat Error',
        whyTempting: 'Completely uncanonical.',
        refutation: 'MN 22 is one of the strongest *anattā* discourses in the canon.',
      },
      3: {
        trapName: 'Deva-Heaven Confabulation',
        whyTempting: 'Reduces nibbāna to *Tāvatiṃsa* heaven.',
        refutation: 'Even Brahmā and Indra cannot trace the liberated one precisely because liberation transcends all *deva* planes.',
      },
    },
  },
  {
    id: 'ebp-q218',
    number: 218,
    tier: 'Expert',
    subfield: 'soteriological-fruition',
    topic: 'Yamaka Sutta: Refuting Annihilationism via Present-Life Analysis',
    sourceAnchor: 'SN 22.85 (Yamaka Sutta)',
    stem: 'In SN 22.85 (Yamaka Sutta), how does Sāriputta dismantle Yamaka’s thesis that "a monk whose taints are destroyed is annihilated and perishes at the breakup of the body, and does not exist after death"?',
    options: [
      'By forcing Yamaka to confess an eternal invisible self residing inside the heart',
      'By telling Yamaka to wait until death to find out empirically',
      'By getting Yamaka to verify step by step that the Tathāgata is neither identical with, inside, apart from, nor owner of any of the five impermanent aggregates—so since a Tathāgata cannot be apprehended in truth and reality even in this very life (diṭṭhe va dhamme saccato thetato anupalabbhamāno), asserting "annihilation at death" makes no sense',
      'By quoting Vedic hymns proving eternal rebirth of the soul',
    ],
    correctIndex: 2,
    correctExplanation:
      'Sāriputta uses brilliant Socratic elimination in SN 22.85: first he confirms all five aggregates are impermanent and suffering; then he asks Yamaka whether the Tathāgata *is* form/feeling/etc., *in* them, *apart from* them, or *all five together*, or *formless/feelingless*. Yamaka answers "No" to every relation. Sāriputta concludes: "Since a Tathāgata is not even found by you as a real substantial entity *here and now* (*diṭṭhe va dhamme saccato thetato anupalabbhamāno*), is it proper to declare he is annihilated at death?" Yamaka withdraws the evil view immediately and realizes that what arises and ceases is merely *dukkha*—the murderer disguised as a servant (*dukkha* aggregates) disappearing!',
    teachingTakeaway:
      'SN 22.85 delivers the decisive philosophical refutation of Buddhist nihilism: you cannot annihilate at death a substantial self that wasn’t findable in truth even while alive.',
    distractorAnalysis: {
      0: {
        trapName: 'Eternalist Overcorrection',
        whyTempting: 'Assumes rejecting annihilationism means affirming survival of an *ātman*.',
        refutation: 'Sāriputta specifically blocks "apart from the aggregates" (*aññatra rūpā*) too.',
      },
      1: {
        trapName: 'Post-Mortem Deferral',
        whyTempting: 'Agnostic evasion.',
        refutation: 'Sāriputta resolves the conceptual confusion *right now* through aggregate analysis.',
      },
      3: {
        trapName: 'Brahmanical Appeal',
        whyTempting: 'Foreign to Sāriputta’s method.',
        refutation: 'Sāriputta reasons strictly from *anicca, dukkha, anattā* of the five *khandhas*.',
      },
    },
  },
  {
    id: 'ebp-q219',
    number: 219,
    tier: 'Advanced',
    subfield: 'soteriological-fruition',
    topic: 'Appatiṭṭhita-Viññāṇa in Vakkali & Godhika Suttas',
    sourceAnchor: 'SN 22.87 (Vakkali Sutta); SN 4.23 (Godhika Sutta)',
    stem: 'When terminally ill monks Vakkali (SN 22.87) and Godhika (SN 4.23) end their lives and Māra searches frantically for where their rebirth-consciousness has landed, what does the Buddha mean by declaring they attained final nibbāna with "unestablished consciousness" (appatiṭṭhitena viññāṇena)?',
    options: [
      'That consciousness found a secret eternal resting place in the sky beyond Māra’s reach',
      'That suicide automatically grants Arahantship to anyone suffering physical illness',
      'That Godhika and Vakkali were reborn in the formless sphere of nothingness',
      'That because they passed away completely free of craving and clinging, consciousness took no rebirth-foothold anywhere in the cosmos (parinibbāyi)—demonstrating the cessation of kammic rebirth-landing rather than endorsing suicide for unawakened beings',
    ],
    correctIndex: 3,
    correctExplanation:
      'In SN 22.87 and SN 4.23, Māra circles like a black cloud hunting for the departing consciousness (*viññāṇa*) of Vakkali and Godhika to track their next rebirth. The Buddha declares *appatiṭṭhitena ca bhikkhave viññāṇena Vakkali/Godhiko kulaputto parinibbuto*: because craving (*taṇhā*) and clinging (*upādāna*) were utterly severed at death, consciousness had no support/foothold (*patiṭṭhā*) to land in a new womb or realm. Crucially, Vinaya *Pārājika* 3 strictly forbids suicide and incitement to suicide, and Vakkali’s praise is explicitly tied to his *already-achieved* freedom from craving (*anapekho*).',
    teachingTakeaway:
      '*Appatiṭṭhita-viññāṇa* does not mean an eternal floating consciousness; it means consciousness no longer plants a *rebirth-foothold* anywhere because fuel-craving is spent.',
    distractorAnalysis: {
      0: {
        trapName: 'Cosmic-Haven Reification',
        whyTempting: 'Reads "unestablished" as established in a higher secret realm.',
        refutation: '*Appatiṭṭhita* literally means "un-planted / taking no station anywhere" (*parinibbuto*).',
      },
      1: {
        trapName: 'Suicide-Shortcut Fallacy',
        whyTempting: 'Dangerous misreading of Vakkali, Godhika, and Channa.',
        refutation: 'Vinaya forbids self-killing, and MN 144 (*Channovāda*) warns that anyone who dies with craving takes up another body blameworthily.',
      },
      2: {
        trapName: 'Arūpa-Rebirth Confusion',
        whyTempting: 'Places them in a formless heaven.',
        refutation: 'Formless spheres are still *bhava* (stations of *viññāṇa*), whereas *parinibbuto* transcends all stations.',
      },
    },
  },
  {
    id: 'ebp-q220',
    number: 220,
    tier: 'Expert',
    subfield: 'soteriological-fruition',
    topic: 'Criterion of Blamelessness in Channovāda Sutta (MN 144)',
    sourceAnchor: 'MN 144 (Channovāda Sutta)',
    stem: 'In MN 144 (Channovāda Sutta), when Sāriputta asks why the dying monk Channa was "blameless" (anupavajja) despite taking a knife during agonizing illness, what exact criterion does the Buddha state?',
    options: [
      'A person who lays down this body and takes up another body (clinging to future becoming) is blameworthy (sa-upavajja); Channa was blameless solely because he laid down this body without taking up any other body (aññaṃ ca kāyaṃ na upādiyati—realizing Arahantship)',
      'Any monk experiencing severe pain is encouraged to use a knife regardless of craving',
      'Channa was blameworthy and reborn in a lower realm for violating monastic discipline',
      'Sāriputta praised Channa’s action strictly because Channa had previously been a royal charioteer',
    ],
    correctIndex: 0,
    correctExplanation:
      'MN 144 states one of the most precise ethical-soteriological nuances in the canon: Sāriputta actually feared Channa acted impulsively and asks anxiously about his destiny. The Buddha replies: *"Sāriputta, when one lays down this body and clings to another body (aññaṃ ca kāyaṃ upādiyati), I say that person is blameworthy (sa-upavajjo). That was not so for the bhikkhu Channa: Channa used the knife blamelessly (anupavajjaṃ Channena bhikkhunā satthaṃ āharitaṃ)"*—indicating that at the final moment Channa let go of all craving and attained parinibbāna (*aññaṃ ca kāyaṃ na upādiyati*).',
    teachingTakeaway:
      'MN 144 never encourages suicide: it explicitly calls ending life with residual craving *sa-upavajja* (blameworthy), reserving *anupavajja* strictly for complete non-clinging liberation.',
    distractorAnalysis: {
      1: {
        trapName: 'Pain-Escape License',
        whyTempting: 'Generalized euthanasia misreading.',
        refutation: 'For anyone still clinging (*upādiyati*), ending life merely transfers *dukkha* to another body blameworthily.',
      },
      2: {
        trapName: 'Opposite Verdict Error',
        whyTempting: 'Assumes the Buddha condemned Channa.',
        refutation: 'The Buddha explicitly declared Channa *anupavajja* ("blameless")—confirming Sāriputta’s own prior remark about friendly households wasn’t the issue.',
      },
      3: {
        trapName: 'Biographical Conflation',
        whyTempting: 'Confuses Venerable Channa (the monk in MN 144) with Siddhattha’s charioteer or another namesake.',
        refutation: 'Channa’s blamelessness turned strictly on total non-clinging (*na upādiyati*).',
      },
    },
  },
  {
    id: 'ebp-q221',
    number: 221,
    tier: 'Intermediate',
    subfield: 'soteriological-fruition',
    topic: 'Living Arahant’s Physical Pain Without Mental Grief',
    sourceAnchor: 'SN 36.6 (Sallatha Sutta); Iti 44',
    stem: 'Putting SN 36.6 (Sallatha Sutta) together with Itivuttaka 44 (Sa-upādisesa Nibbāna), why does a living Arahant—whose defilements are completely quenched—still feel physical pain from illness, heat, or injury?',
    options: [
      'Because an Arahant still secretly generates new bad kamma whenever walking outside',
      'Because an Arahant has only attained Stream-Entry and awaits death for full awakening',
      'Because in sa-upādisesa nibbāna the five sense faculties remain intact, registering pleasant and unpleasant physical contact (the "first dart"), while completely lacking the mental aversion, lamentation, and clinging-reactance (the "second dart")',
      'Because physical pain is purely imaginary and an Arahant only pretends to feel it out of politeness',
    ],
    correctIndex: 2,
    correctExplanation:
      'Iti 44 explains that the living Arahant’s *rāga, dosa, moha* are utterly extinguished, yet the *five sense faculties remain* (*pañcindriyāni avighātattā*), so they still experience agreeable and disagreeable sensory contacts (*manāpāmanāpaṃ paccanubhoti, sukhadukkhaṃ paṭisaṃvediyati*). SN 36.6 specifies the psychological difference: when touched by painful bodily feeling (first dart), the noble one does *not* sorrow, grieve, beat the breast, or indulge sensual escape—remaining untroubled and unyoked (*visaṃyutto*) without the second dart.',
    teachingTakeaway:
      'Awakening ends *psychological suffering* (*dukkha-domanassa*) immediately in this life; biological pain signals persist simply because the living nervous system remains intact.',
    distractorAnalysis: {
      0: {
        trapName: 'Post-Awakening Bad-Kamma Myth',
        whyTempting: 'Assumes every pain means fresh bad kamma.',
        refutation: 'An Arahant creates zero rebirth-producing kamma; physical pain arises from residual body (*upādi*) and natural physical causes (*SN 36.21*).',
      },
      1: {
        trapName: 'Deferred-Awakening Error',
        whyTempting: 'Assumes full awakening only happens after death.',
        refutation: 'Iti 44 calls *sa-upādisesa nibbāna* complete eradication of greed, hatred, and delusion *here and now*.',
      },
      3: {
        trapName: 'Docetic Pretense Projection',
        whyTempting: 'Later docetic notion that Buddhas only *pretend* pain.',
        refutation: 'The Pali Nikāyas candidly depict the Buddha having backaches (*MN 53*), foot wounds (*SN 1.38*), and fatal illness (*DN 16*).',
      },
    },
  },
  {
    id: 'ebp-q222',
    number: 222,
    tier: 'Expert',
    subfield: 'soteriological-fruition',
    topic: 'Sixfold Verification Protocol for Arahantship Claims in MN 112',
    sourceAnchor: 'MN 112 (Chabbisodhana Sutta)',
    stem: 'In MN 112 (Chabbisodhana Sutta), when a monk declares final knowledge ("Birth is destroyed, the holy life has been lived..."), what six lines of inquiry does the Buddha prescribe to verify authenticity?',
    options: [
      'Checking horoscopes, lineage certificates, fasting endurance, miracle displays, popularity, and wealth donations',
      'Examining their detachment across (1) the four modes of experience (seen, heard, sensed, cognized), (2) five clinging-aggregates, (3) six elements, (4) six internal-external sense bases, (5) total uprooting of I-making/mine-making/conceit, and (6) the gradual meditative path through jhānas to taint-destruction',
      'Demanding only a solemn oath sworn before relics without asking doctrinal questions',
      'Testing whether they can memorize the entire Vinaya backward without breathing',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 112 warns peers neither to flatter nor attack someone claiming *aññā* (final knowledge), but to run a calm sixfold epistemic-psychological audit (*chabbisodhana*): (1) non-attraction/non-repulsion toward *diṭṭha-suta-muta-viññāta*; (2) non-clinging to the five *upādānakkhandhas*; (3) non-identification with the six *dhātus* (earth, water, fire, air, space, consciousness); (4) absence of lust/hate/conceit across the six *āyatanas*; (5) extinction of *ahaṅkāra, mamaṅkāra, mānānusaya*; and (6) authentic narrative of the gradual training culminating in *āsavakkhaya*.',
    teachingTakeaway:
      'MN 112 balances anti-cynicism ("don’t rush to mock claims") with rigorous structural verification across phenomenology, ego-dissolution, and practice history.',
    distractorAnalysis: {
      0: {
        trapName: 'External-Badge Fabrication',
        whyTempting: 'Confuses worldly prestige with spiritual verification.',
        refutation: 'Every single test in MN 112 is phenomenological and soteriological.',
      },
      2: {
        trapName: 'Oath-Only Credulity',
        whyTempting: 'Takes self-declaration at face value.',
        refutation: 'MN 112 explicitly insists on *pañhaṃ pucchitabbo* ("he should be questioned thoroughly").',
      },
      3: {
        trapName: 'Rote-Memory Stunt',
        whyTempting: 'Confuses scholarly recall with *āsavakkhaya*.',
        refutation: 'Even Bāhiya or non-scholarly elders attained Arahantship without memorizing the whole canon.',
      },
    },
  },
  {
    id: 'ebp-q223',
    number: 223,
    tier: 'Intermediate',
    subfield: 'soteriological-fruition',
    topic: 'Nine Things an Arahant Is Incapable of Doing (AN 9.7)',
    sourceAnchor: 'AN 9.7 (Sutavā Sutta)',
    stem: 'In AN 9.7 (Sutavā Sutta), when the wanderer Sutavā asks about five actions an Arahant cannot commit—and the Buddha expands the list to nine—what explains why an Arahant avoids them?',
    options: [
      'Fear of expulsion by the monastery committee and royal police',
      'Taking a temporary one-year monastic vow that expires later',
      'Secret magical protection cast by devas on the night of awakening',
      'Constitutional psychological impossibility (abhabba): because greed, hatred, and delusion are uprooted, an Arahant cannot deliberately kill, steal, have sex, tell a deliberate lie, hoard possessions like a householder, or repudiate the Buddha, Dhamma, Saṅgha, or training',
    ],
    correctIndex: 3,
    correctExplanation:
      'In AN 9.7, Sutavā recalls hearing five impossibilities (*abhabba*): intentional killing, stealing, sexual intercourse, deliberate lying, and storing up consumables like a householder (*sannidhikārakaṃ kāme paribhuñjituṃ*). The Buddha confirms all five and adds four more: disavowing (*paccakkhātuṃ*) the Buddha, the Dhamma, the Saṅgha, or the training (*sikkhaṃ*). Crucially, *abhabba* signifies *structural incapacity*: without *rāga, dosa, moha*, those intentions simply have no psychological soil in which to sprout.',
    teachingTakeaway:
      'An Arahant’s ethics is no longer tense rule-keeping under willpower; it is *constitutional non-harming* (*abhabba*) flowing from uprooted defilements.',
    distractorAnalysis: {
      0: {
        trapName: 'External-Deterrence Reduction',
        whyTempting: 'Assumes morality always needs external policing.',
        refutation: 'An Arahant’s restraint holds identically in total secrecy without fear (*AN 9.7*).',
      },
      1: {
        trapName: 'Temporary-Vow Misreading',
        whyTempting: 'Confuses Arahantship with temporary retreat vows.',
        refutation: 'Arahantship is irreversible (*akuppā cetovimutti*).',
      },
      2: {
        trapName: 'Divine-Spell Myth',
        whyTempting: 'Invents supernatural compulsion.',
        refutation: 'The incapacity comes purely from internal *āsavakkhaya*, never external spells.',
      },
    },
  },
  {
    id: 'ebp-q224',
    number: 224,
    tier: 'Advanced',
    subfield: 'soteriological-fruition',
    topic: 'Arahant Using "I" and "Mine" Without Conceit in SN 1.25',
    sourceAnchor: 'SN 1.25 (Arahanta Sutta)',
    stem: 'In SN 1.25 (Arahanta Sutta), when a deva asks whether an Arahant who has abandoned conceit can still say "I speak" (ahaṃ vadāmi) and "they speak to me" (mamaṃ vadanti), how does the Buddha answer?',
    options: [
      'An Arahant must refer to themselves exclusively in the third person ("this body walks") to avoid sin',
      'Yes: knowing the world’s conventional usage (loke samaññaṃ viditvā), the Arahant uses "I" and "mine" skillfully merely as linguistic convention (vohāramattena) without ego-conceit',
      'No: anyone who utters the word "I" immediately falls back to worldling status',
      'Yes, because an Arahant secretly realizes a Supreme Cosmic Ego',
    ],
    correctIndex: 1,
    correctExplanation:
      'In SN 1.25, a deity wonders whether saying "I say" (*ahaṃ vadāmi*) or "they say to me" (*mamaṃ vadanti*) implies lingering *māna* (conceit). The Buddha clears up the linguistic confusion cleanly: *"A monk who is an Arahant, done with his task, taint-free, bearing his final body, might indeed say ‘I speak’ and ‘they speak to me’—skilled in worldly convention, knowing the common usage, he speaks merely as an expression (vohāramattena)."*',
    teachingTakeaway:
      'SN 1.25 separates *grammar* from *ontology*: using "I" conventionally for smooth communication does not reify a metaphysical self or betray conceit.',
    distractorAnalysis: {
      0: {
        trapName: 'Forced-Third-Person Affectation',
        whyTempting: 'Common spiritual affectation ("this vessel feels hungry").',
        refutation: 'SN 1.25 explicitly validates ordinary first-person pronouns (*ahaṃ vadāmi*) as harmless *vohāra*.',
      },
      2: {
        trapName: 'Linguistic-Magic Superstition',
        whyTempting: 'Treats words themselves as defilements.',
        refutation: 'In MN 74 and SN 1.25, language is neutral; grasping (*upādāna*) and conceit (*māna*) are the bondage.',
      },
      3: {
        trapName: 'Vedāntic Mahātman Intrusion',
        whyTempting: 'Reads "I" as Universal Self.',
        refutation: 'SN 1.25 specifies *pajānāti vohāramattena* ("merely conventional speech"), explicitly denying ontological weight.',
      },
    },
  },
  {
    id: 'ebp-q225',
    number: 225,
    tier: 'Advanced',
    subfield: 'soteriological-fruition',
    topic: 'Nibbāna as Unborn and Unconditioned in Udāna 8.1–3',
    sourceAnchor: 'Udāna 8.1 & 8.3 (Paṭhama & Tatiya Nibbānapaṭisaṃyutta Suttas)',
    stem: 'In Udāna 8.1 and 8.3, why does the Buddha pair apophatic negations of all cosmic realms ("neither earth, water, fire, nor air; neither infinite space nor consciousness; neither this world nor another") with the affirmative declaration of "the unborn, unbecome, unmade, unconditioned" (ajātaṃ abhūtaṃ akataṃ asaṅkhataṃ)?',
    options: [
      'To define Nibbāna as a physical paradise located above the sun and moon',
      'To reduce Nibbāna to absolute nihilistic non-existence after death',
      'To affirm that genuine escape (nissaraṇa) from all conditioned birth and becoming truly exists—without turning that unconditioned freedom into a spatial realm, sensory experience, or rebirth plane',
      'To teach that Nibbāna is identical with the fourth formless sphere',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Udāna 8.1, the Buddha calls that sphere (*āyatana*) where neither material elements, nor the four *arūpa* spheres, nor sun/moon, nor coming, going, standing, passing away, or arising operate "the very end of suffering" (*es’ev’anto dukkhassa*). In Udāna 8.3, he explains: *"There is, monks, an unborn, unbecome, unmade, unconditioned (atthi bhikkhave ajātaṃ abhūtaṃ akataṃ asaṅkhataṃ); if there were not, no escape from what is born, become, made, and conditioned would be discerned here."* Thus Nibbāna is real liberation (*asaṅkhata-dhātu*) transcending both spatial cosmology and bleak annihilationism.',
    teachingTakeaway:
      'Udāna 8.1–3 walk the razor’s edge: affirming *real unconditioned liberation* (*atthi... asaṅkhataṃ*) while systematically stripping every spatial, temporal, and conditioned predicate.',
    distractorAnalysis: {
      0: {
        trapName: 'Spatial-Heaven Reification',
        whyTempting: 'Hears the word *āyatana* ("sphere/base") as a geographic place.',
        refutation: 'Ud 8.1 explicitly negates sun, moon, coming, going, this world, and another world (*n’eva idaṃ lokaṃ na paralokaṃ*).',
      },
      1: {
        trapName: 'Nihilistic Collapse',
        whyTempting: 'Reads apophatic negations as pure nothingness.',
        refutation: 'Ud 8.3 explicitly affirms *atthi* ("there is") precisely so escape from *saṅkhata* is intelligible.',
      },
      3: {
        trapName: 'Arūpa-Equivalence Error',
        whyTempting: 'Assumes the highest *arūpa* sphere is Nibbāna.',
        refutation: 'Ud 8.1 explicitly lists and *excludes* infinite space, infinite consciousness, nothingness, and neither-perception-nor-non-perception!',
      },
    },
  },
  {
    id: 'ebp-q226',
    number: 226,
    tier: 'Intermediate',
    subfield: 'soteriological-fruition',
    topic: 'Lay Attainments Across Celibate and Non-Celibate Householders in MN 73',
    sourceAnchor: 'MN 73 (Mahāvacchagotta Sutta); MN 81 (Ghaṭīkāra)',
    stem: 'In MN 73 (Mahāvacchagotta Sutta), what precise nuance does the Buddha reveal to Vacchagotta regarding how far white-clad lay disciples (gihī odātavasanā)—both male and female—can advance along the four stages?',
    options: [
      'No layperson can attain even Stream-Entry without shaving their head and wearing ochre robes',
      'Only male laypeople can attain Stream-Entry; female laypeople must wait for a male rebirth',
      'Hundreds of white-clad lay men and women who practice celibacy (brahmacārino) have severed the five lower fetters (Anāgāmīs, like Ghaṭīkāra), while hundreds who still enjoy sensual pleasures (kāmabhogino) attain Stream-Entry and Once-Return (abandoning the first three fetters)',
      'Lay followers living in active marriage routinely remain Non-returners while still desiring sexual pleasure',
    ],
    correctIndex: 2,
    correctExplanation:
      'MN 73 provides the canon’s clearest empirical breakdown of lay awakening without romanticizing or gatekeeping: asked directly by Vacchagotta, the Buddha states there are not merely one hundred or five hundred, but *far more* white-clad lay men (*upāsakā*) AND white-clad lay women (*upāsikāyo*) who, leading the celibate life (*brahmacārino*), have severed the five lower fetters (*Anāgāmīs*, exemplified by the potter Ghaṭīkāra in MN 81 and Citta in SN 41); and likewise far more *kāmabhogino* (householders enjoying sensual pleasures) who act on instructions, cross over doubt, and achieve Stream-Entry/Once-Return!',
    teachingTakeaway:
      'MN 73 demolishes monastic elitism (affirming hundreds of lay *Anāgāmīs*, male and female) while remaining psychologically consistent (active sensual indulgence ends by the *Anāgāmī* stage).',
    distractorAnalysis: {
      0: {
        trapName: 'Robe-Gatekeeping Fallacy',
        whyTempting: 'Assumes awakening is a monastic monopoly.',
        refutation: 'MN 73 explicitly documents vast numbers of awakened lay men and women.',
      },
      1: {
        trapName: 'Gender-Exclusion Myth',
        whyTempting: 'Foreign patriarchal projection.',
        refutation: 'MN 73 repeats the *exact same praise* symmetrically for *upāsakā* and *upāsikāyo*.',
      },
      3: {
        trapName: 'Fetter-Contradiction Error',
        whyTempting: 'Ignores that Non-returning literally severs *kāma-rāga* (sensual desire).',
        refutation: 'MN 73 explicitly pairs lay *Anāgāmī* status with *brahmacārino* (chaste lay living), reserving *kāmabhogino* for *Sotāpanna* and *Sakadāgāmī*.',
      },
    },
  },
  {
    id: 'ebp-q227',
    number: 227,
    tier: 'Basic',
    subfield: 'soteriological-fruition',
    topic: 'Liberating Sequence in Anattalakkhaṇa Sutta (SN 22.59)',
    sourceAnchor: 'SN 22.59 (Anattalakkhaṇa Sutta)',
    stem: 'In SN 22.59 (Anattalakkhaṇa Sutta), once the practitioner directly sees each of the five aggregates as "this is not mine, this I am not, this is not my self," what exact psychological cascade carries them to Arahantship?',
    options: [
      'Aversion → rage → ascetic fasting → mystical trance',
      'Speculative doubt → philosophical debate → faith → rebirth in heaven',
      'Disenchantment/disillusionment (nibbidā) → dispassion/fading away of lust (virāga) → liberation (vimutti) → reflective knowledge of liberation ("destroyed is birth, lived is the holy life")',
      'Suppression of all sensory feelings → permanent sleep',
    ],
    correctIndex: 2,
    correctExplanation:
      'SN 22.59 traces the classic early Buddhist soteriological engine: seeing *anicca → dukkha → anattā* across past, present, and future aggregates triggers *nibbindati* (sober disenchantment—seeing through the false glamour of clinging), through disenchantment *virajjati* (passion fades effortlessly), through dispassion *vimuccati* (the mind is liberated), and in liberation arises the direct review-knowledge *vimuttam iti ñāṇaṃ* ("liberated!"), culminating in *khīṇā jāti... nāparaṃ itthattāya*.',
    teachingTakeaway:
      '*Nibbidā* is not morbid depression; it is clear-eyed disenchantment that gently loosens the grip of craving (*virāga*) until release (*vimutti*) happens naturally.',
    distractorAnalysis: {
      0: {
        trapName: 'Nibbidā-as-Hatred Mistranslation',
        whyTempting: 'Translating *nibbidā* as "disgust" or "hatred."',
        refutation: 'Hatred (*dosa*) is a defilement; *nibbidā* is sobering disillusionment that produces peaceful *virāga* (fading of craving).',
      },
      1: {
        trapName: 'Academic-Detour Sequence',
        whyTempting: 'Replaces contemplative seeing with debate.',
        refutation: 'SN 22.59 immediately awakened all five ascetics upon direct experiential contemplation.',
      },
      3: {
        trapName: 'Apathy Collapse',
        whyTempting: 'Confuses dispassion with numbness.',
        refutation: '*Vimutti* is lucid, joyful awakening (*vijjā*), not unconscious sleep.',
      },
    },
  },
  {
    id: 'ebp-q228',
    number: 228,
    tier: 'Advanced',
    subfield: 'soteriological-fruition',
    topic: 'Compassionate Functional Activity Without Kammic Clinging',
    sourceAnchor: 'MN 26 (Ariyapariyesanā); SN 22.79; AN 4.235',
    stem: 'Why does an Arahant (and the Buddha himself for 45 years after awakening) continue walking, teaching, caring for sick monks, and making practical plans without accumulating new rebirth-producing kamma?',
    options: [
      'Because the Arahant’s actions are driven by unwholesome craving only slightly',
      'Because once greed, hatred, delusion, and I-conceiving are extinguished, actions flow purely from non-greed, non-hate, non-delusion, and compassion—functioning effectively (kiriya) without craving-fuel (upādāna) to plant future becoming (bhava)',
      'Because Arahants stop having any intentions or choices altogether',
      'Because Arahants secretly accumulate bright kamma to be reborn as higher gods',
    ],
    correctIndex: 1,
    correctExplanation:
      'A classic puzzle for beginners: "If *cetanā* is kamma, doesn’t an Arahant’s compassionate teaching create new kamma that traps them in rebirth?" No—as AN 3.33, AN 4.235, and MN 1/26 explain, rebirth-generating kamma is *cetanā* rooted in ignorance, craving, and clinging (*taṇhā-paccayā upādānaṃ, upādāna-paccayā bhavo*—later termed *kiriya* in Abhidhamma). Like roasted seeds that cannot sprout (SN 22.54 / AN 3.33), an Arahant’s joyful, compassionate choices leave zero *saṃsāric* residue.',
    teachingTakeaway:
      'Awakening does not paralyze agency; it purifies agency of *ego-clinging*, transforming actions from *bhava*-producing kamma into free, compassionate responsiveness.',
    distractorAnalysis: {
      0: {
        trapName: 'Partial-Defilement Error',
        whyTempting: 'Assumes slight craving must drive action.',
        refutation: 'Arahantship by definition completely eradicates *rāga, dosa, moha*.',
      },
      2: {
        trapName: 'Zombie-Paralysis Myth',
        whyTempting: 'Assumes ending kamma means becoming an inert statue.',
        refutation: 'The Buddha taught energetically for 45 years, walked miles daily, and nursed sick monks (*Vinaya Mahāvagga VIII*).',
      },
      3: {
        trapName: 'Bright-Kamma Continuation',
        whyTempting: 'Confuses Arahantship with worldly merit-making.',
        refutation: '*Khīṇā jāti* explicitly terminates all future *bhava* (even heavenly becoming).',
      },
    },
  },
  {
    id: 'ebp-q229',
    number: 229,
    tier: 'Intermediate',
    subfield: 'soteriological-fruition',
    topic: 'Dhamma-Cakkhu at Stream-Entry vs. Full Āsavakkhaya',
    sourceAnchor: 'SN 56.11 (Dhammacakkappavattana); MN 56 (Upāli)',
    stem: 'What distinguishes the "Vision of the Dhamma" (dhammacakkhu)—"Whatever is subject to arising is all subject to cessation"—from full Arahantship (āsavakkhaya)?',
    options: [
      'They are identical; Koṇḍañña became an Arahant the instant the dhammacakkhu arose',
      'Dhammacakkhu is merely blind faith in a rumor before any personal insight',
      'Dhammacakkhu marks Stream-Entry (opening the spotless eye that shatters identity-view, doubt, and ritual-clinging), whereas Arahantship arrives only when remaining craving, aversion, conceit, restlessness, and ignorance are completely eradicated without remainder',
      'Dhammacakkhu belongs exclusively to laypeople, while āsavakkhaya belongs only to monks',
    ],
    correctIndex: 2,
    correctExplanation:
      'In SN 56.11 (and MN 56, DN 3, etc.), Koṇḍañña first obtains the *virajaṃ vītamalaṃ dhammacakkhuṃ* ("dustless, stainless Dhamma-eye"): *yaṃ kiñci samudayadhammaṃ sabbaṃ taṃ nirodhadhammaṃ*—establishing *Sotāpatti* (Stream-Entry). Only days later, after contemplating the *Anattalakkhaṇa Sutta* (SN 22.59), do the five monks’ minds become completely released from the *āsavas* (*anupādāya āsavehi cittāni vimucciṃsu*)—attaining Arahantship.',
    teachingTakeaway:
      'Early texts cleanly mark the threshold: *dhammacakkhu* opens the stream by shattering *sakkāya-diṭṭhi*, while *āsavakkhaya* finishes the journey by exhausting all clinging.',
    distractorAnalysis: {
      0: {
        trapName: 'Conflating Stream-Entry with Arahantship',
        whyTempting: 'Reads Koṇḍañña’s praise ("Koṇḍañña has understood!") as final liberation.',
        refutation: 'In SN 56.11 Koṇḍañña gains *dhammacakkhu* and asks for ordination; Arahantship follows in SN 22.59.',
      },
      1: {
        trapName: 'Fideistic Downgrade',
        whyTempting: 'Undervalues Stream-Entry.',
        refutation: '*Dhammacakkhu* is direct personal seeing (*diṭṭhadhammo pattadhammo viditadhammo*), removing all dependency on another (*aparappaccayo*).',
      },
      3: {
        trapName: 'Status-Split Fabrication',
        whyTempting: 'False monastic/lay bifurcation.',
        refutation: 'Koṇḍañña (a future monk) first gained *dhammacakkhu*, and laypeople like Bāhiya or Suddhodana attained Arahantship.',
      },
    },
  },
  {
    id: 'ebp-q230',
    number: 230,
    tier: 'Expert',
    subfield: 'eightfold-path',
    topic: 'Triadic Encircling Mechanism in MN 117',
    sourceAnchor: 'MN 117 (Mahācattārīsaka Sutta)',
    stem: 'In MN 117 (Mahācattārīsaka Sutta), what functional role do Right View, Right Effort, and Right Mindfulness play around each of the intermediate path factors (Right Intention, Right Speech, Right Action, and Right Livelihood)?',
    options: [
      'They only appear at the end of the path after Right Concentration is finished',
      'They replace ethical speech and action so monks no longer need ethical restraint',
      'They circle and run along around each factor (anuparidhāvanti anuparivattanti)—with Right View discerning wrong from right, Right Effort striving to abandon wrong and enter right, and Right Mindfulness mindfully discarding wrong and dwelling in right',
      'They operate separately in three different lifetimes',
    ],
    correctIndex: 2,
    correctExplanation:
      'MN 117 reveals the cybernetic engine inside the Noble Eightfold Path: *"Bhikkhus, these three factors run around and circle around Right Intention [and Right Speech, Right Action, Right Livelihood]: namely Right View, Right Effort, and Right Mindfulness."* Right View spots the difference between *micchā* and *sammā*; Right Effort energizes abandoning *micchā* and cultivating *sammā*; Right Mindfulness stabilizes presence in *sammā* so one does not slip back into *micchā*.',
    teachingTakeaway:
      'MN 117 proves the Eightfold Path is a *live self-correcting feedback loop*: *diṭṭhi + vāyāma + sati* actively guard and refine every ethical and mental factor.',
    distractorAnalysis: {
      0: {
        trapName: 'Rigid Linear Staircase Error',
        whyTempting: 'Assumes *paññā* and *sati* appear only at the summit.',
        refutation: 'MN 117 explicitly embeds *diṭṭhi, vāyāma, sati* inside *saṅkappa, vācā, kammanta, ājīva* from the outset.',
      },
      1: {
        trapName: 'Ethical-Bypass Distortion',
        whyTempting: 'Confuses internal support with replacement.',
        refutation: 'The trio specifically serves to *establish and protect* ethical speech, action, and livelihood.',
      },
      3: {
        trapName: 'Multi-Lifetime Fragmentation',
        whyTempting: 'Arbitrary temporal split.',
        refutation: 'All three function *simultaneously* in live practice (*anuparidhāvanti*).',
      },
    },
  },
  {
    id: 'ebp-q231',
    number: 231,
    tier: 'Intermediate',
    subfield: 'eightfold-path',
    topic: 'Tenfold Purification (Soceyya) in Cunda Sutta (AN 10.176)',
    sourceAnchor: 'AN 10.176 (Cunda Kammāraputta Sutta)',
    stem: 'In AN 10.176 (Cunda Kammāraputta Sutta), how does the Buddha contrast the "purification of the noble ones" (ariyassa vinaye soceyya) against the Brahmin ritualists’ water-sprinkling purifications?',
    options: [
      'By prescribing tenfold ethical purification: three bodily (abstaining from killing, stealing, sexual misconduct), four verbal (abstaining from lying, divisive, harsh, and idle speech), and three mental (non-covetousness, non-ill-will, and Right View)',
      'By prescribing purification using sacred river mud and fire-ashes',
      'By declaring that mental purity alone matters while bodily and verbal acts are irrelevant',
      'By endorsing Pacchābhūmaka Brahmins’ water-entering rituals alongside meditation',
    ],
    correctIndex: 0,
    correctExplanation:
      'When Cunda the silversmith asks whether the Buddha teaches purification rites like the Western Brahmins who descend into water at dawn, the Buddha responds with the *dasa kusalakammapathā* (Ten Wholesome Courses of Action) as the true *soceyya*: threefold bodily purity, fourfold verbal purity, and threefold mental purity (*anabhijjhā, abyāpāda, sammā-diṭṭhi*). Even if one touches dirt, cow-dung, or sleeps without bathing, one who keeps these ten is pure; without them, bathing a hundred times leaves one impure.',
    teachingTakeaway:
      'AN 10.176 anchors the Noble Eightfold Path’s ethical core inside the *Ten Wholesome Courses of Action*, unifying body, speech, and mind as true purification.',
    distractorAnalysis: {
      1: {
        trapName: 'Ritual-Substitution Error',
        whyTempting: 'Reverts to external ritual elements.',
        refutation: 'AN 10.176 explicitly mocks external *udakārohaṇa* (ritual water-descending).',
      },
      2: {
        trapName: 'Mind-Only Ethical Neglect',
        whyTempting: 'Drops bodily and verbal restraint.',
        refutation: 'AN 10.176 insists on *all three doors* (3 bodily + 4 verbal + 3 mental = 10).',
      },
      3: {
        trapName: 'Syncretic Accommodation',
        whyTempting: 'Tries to combine both systems.',
        refutation: 'The Buddha declares the Brahmins’ water rites *aññathā... aññathā ca ariyassa vinaye*—fundamentally different from noble purification.',
      },
    },
  },
  {
    id: 'ebp-q232',
    number: 232,
    tier: 'Intermediate',
    subfield: 'eightfold-path',
    topic: 'Five Graded Tactics for Taming Thoughts in MN 20',
    sourceAnchor: 'MN 20 (Vitakkasaṇṭhāna Sutta)',
    stem: 'In MN 20 (Vitakkasaṇṭhāna Sutta), what is the exact five-step progressive sequence of cognitive tactics prescribed when unwholesome thoughts connected with desire, hate, or delusion keep arising in meditation?',
    options: [
      'Immediately suppress every thought with extreme physical torture on step one',
      'Give up meditation completely until thoughts vanish by themselves',
      '(1) Replace with a wholesome sign (like a carpenter knocking out a coarse peg with a fine one), (2) examine their danger/wretchedness (like a youth horrified by a dead snake around their neck), (3) ignore/disattend them, (4) attend to calming the thought-formation process (slowing from running to walking to sitting), and (5) as a last resort, clench teeth and crush mind with mind',
      'Analyze the childhood trauma behind each thought for hours',
    ],
    correctIndex: 2,
    correctExplanation:
      'MN 20 offers a wonderfully pragmatic cognitive-behavioral toolkit for *sammā-vāyāma*: first try constructive substitution (*aññaṃ nimittaṃ*, fine peg driving out coarse peg); if persistent, evoke healthy revulsion at danger (*ādīnava*, carcass around neck); if persistent, deliberately *ignore/disattend* (*asati-amanasikāra*, averting the eyes); if persistent, trace and relax the underlying momentum (*vitakkasaṅkhārasanthāna*, decelerating from running → walking → standing → sitting → lying down); and ONLY if all four gentle strategies fail, grit the teeth and forcefully dominate mind with mind (*cetasā cittaṃ abhiniggaṇheyya*, like a strong man pinning a weaker man).',
    teachingTakeaway:
      'MN 20 warns against starting with brute-force suppression: use gentle redirection, consequence-insight, non-engagement, and deceleration *before* last-resort grit.',
    distractorAnalysis: {
      0: {
        trapName: 'Step-5-First Brutalism',
        whyTempting: 'Starts meditation with clenching teeth.',
        refutation: 'MN 20 explicitly places forceful restraint *fifth and last* after four smoother cognitive shifts.',
      },
      1: {
        trapName: 'Passive Surrender',
        whyTempting: 'Abandons Right Effort.',
        refutation: 'MN 20 equips the meditator with five active skills to become *vasī* (master of thought-pathways).',
      },
      3: {
        trapName: 'Biographical Rumination Trap',
        whyTempting: 'Feeds *vitakka* rather than quieting it.',
        refutation: 'Prolonged narrative analysis strengthens *papañca* instead of calming *vitakkasaṅkhāra*.',
      },
    },
  },
  {
    id: 'ebp-q233',
    number: 233,
    tier: 'Advanced',
    subfield: 'eightfold-path',
    topic: 'Wrong View vs. Right View as Cosmic Seed in AN 1.310–315',
    sourceAnchor: 'AN 1.310–315; AN 10.103 (Micchatta Sutta)',
    stem: 'Why does the Buddha compare Wrong View (micchā-diṭṭhi) to a bitter nimba (neem) or colocynth seed in AN 1.310–315, and Right View (sammā-diṭṭhi) to a sugarcane or sweet-grape seed?',
    options: [
      'Because bitter herbal seeds are forbidden in monastic medicine',
      'Because view functions like a governing seed-code: whatever bodily, verbal, and mental actions, intentions, vows, and aspirations grow from Wrong View taste bitter and yield dukkha, whereas everything nourished by Right View matures toward freedom and happiness',
      'Because Right View automatically turns physical poisons into sweet food',
      'Because farmers in Magadha refused to grow sugarcane',
    ],
    correctIndex: 1,
    correctExplanation:
      'In the *Ekadhamma-pāḷi* (AN 1.310–315), the Buddha illustrates structural causality with botanical precision: just as a *nimba*, *kosātakī*, or *tittakālābu* seed planted in moist earth draws nutrients from soil and water yet converts *all* of them into bitterness (*tittakattāya*), whatever *kāyakamma, vacīkamma, manokamma, cetanā, patthanā, paṇidhi, saṅkhārā* arise grounded in *micchā-diṭṭhi* yield unwelcome, painful fruits. Conversely, *sammā-diṭṭhi* acts like a sugarcane, rice, or grape seed—channeling effort, virtue, and concentration into liberating sweetness (paired with AN 10.103’s tenfold rightness vs. tenfold wrongness).',
    teachingTakeaway:
      'This is why Right View comes *first* in the Eightfold Path: an unwholesome worldview poisons even strenuous discipline, whereas Right View turns ordinary actions into liberation-fuel.',
    distractorAnalysis: {
      0: {
        trapName: 'Botanical / Vinaya Confusion',
        whyTempting: 'Takes *nimba* literally.',
        refutation: 'The *nimba* seed is a pure causal analogy (*seyyathāpi*) for *diṭṭhi*.',
      },
      2: {
        trapName: 'Magical Alchemy Misreading',
        whyTempting: 'Literalizes sweetness.',
        refutation: 'Sweetness symbolizes *iṭṭhāya kantāya manāpāya hitāya sukhāya* (beneficial kammic/soteriological fruit).',
      },
      3: {
        trapName: 'Agrarian Fiction',
        whyTempting: 'Unrelated historical claim.',
        refutation: 'Purely metaphorical.',
      },
    },
  },
  {
    id: 'ebp-q234',
    number: 234,
    tier: 'Basic',
    subfield: 'eightfold-path',
    topic: 'Dual Dawn Conditions Launching the Eightfold Path',
    sourceAnchor: 'SN 45.49–55; AN 1.71–76; MN 43',
    stem: 'Across SN 45.49–55 and MN 43, what twin conditions—one external and one internal—serve together like "the dawn heralding the rising sun" to launch Right View and the entire Noble Eightfold Path?',
    options: [
      'External royal patronage and internal birth in a Brahmin family',
      'External spiritual friendship / hearing the true Dhamma from another (kalyāṇamittatā / paratoghosa) and internal origin-tracing wise attention (yoniso manasikāra)',
      'External ritual bathing and internal breath-holding',
      'External isolation from all humans and internal memorizing of Sanskrit grammar',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 43 asks explicitly: "How many conditions are there for the arising of Right View?" Sāriputta answers: *dve paccayā—parato ca ghoso, ajjhattañ ca yoniso manasikāro* ("another’s utterance/instruction AND wise attention within oneself"). SN 45.49–55 mirror this exact pairing as the twin forerunners (*pubbaṅgama*) of the Eightfold Path, using the sunrise metaphor: just as dawn precedes the sun, *kalyāṇamittatā* (external) and *yoniso manasikāra* (internal) herald the rising of the Noble Eightfold Path.',
    teachingTakeaway:
      'Neither solo self-invention (ignoring wise teachers/community) nor passive guru-dependence (ignoring personal *yoniso manasikāra*) launches the path—both wings are indispensable.',
    distractorAnalysis: {
      0: {
        trapName: 'Socio-Political Privilege Error',
        whyTempting: 'Worldly status advantages.',
        refutation: 'The Buddha frequently taught poor outcastes like Sunīta and Sopāka.',
      },
      2: {
        trapName: 'Ritual-Ascetic Mix',
        whyTempting: 'Non-Buddhist practices.',
        refutation: 'Explicitly rejected in MN 7 and MN 36.',
      },
      3: {
        trapName: 'Hyper-Solitary Misreading',
        whyTempting: 'Denies *paratoghosa* / *kalyāṇamittatā*.',
        refutation: 'SN 45.2 and SN 45.49 make *kalyāṇamittatā* an explicit indispensable condition.',
      },
    },
  },
  {
    id: 'ebp-q235',
    number: 235,
    tier: 'Expert',
    subfield: 'satipatthana-anapanasati',
    topic: 'Internal, External, and Non-Clinging Clauses in MN 10 Refrain',
    sourceAnchor: 'MN 10 (Satipaṭṭhāna Sutta Refrain)',
    stem: 'In the recurring refrain repeated after every single exercise of MN 10 ("contemplating internally, externally, and both... observing arising, passing away, and both... living independent, clinging to nothing in the world"), what solipsistic or reifying error does adding "externally" (bahiddhā) and "without clinging" prevent?',
    options: [
      'It ensures mindfulness never traps the practitioner in inward-only narcissism or subtle attachment to meditative states—recognizing the exact same impermanent, conditioned patterns in others’ experience as in one’s own without grasping any state as "mine"',
      'It commands meditators to stare rudely into neighbors’ houses during sitting meditation',
      'It means bodily postures exist only inside a dream',
      'It restricts mindfulness strictly to outdoor forest walks',
    ],
    correctIndex: 0,
    correctExplanation:
      'The *Satipaṭṭhāna* refrain (*iti ajjhattaṃ vā... bahiddhā vā... ajjhattabahiddhā vā... samudayadhammānupassī... vayadhammānupassī... anissito ca viharati, na ca kiñci loke upādiyati*) transforms attention into liberating insight: (1) observing *ajjhattaṃ* AND *bahiddhā* (inferring/recognizing the same bodily, affective, and mental processes in other beings, preventing narcissistic solipsism and feeding compassion); (2) tracking *samudaya-vaya* (dynamic rise-and-fall rather than static snapshots); and (3) *anissito... na kiñci upādiyati* (never turning meditative calm or insight itself into a new spiritual ego-possession).',
    teachingTakeaway:
      'Without the refrain, *satipaṭṭhāna* shrinks into private stress-relief; the refrain makes it universal, impermanence-penetrating, non-clinging liberation.',
    distractorAnalysis: {
      1: {
        trapName: 'Intrusive-Staring Literalism',
        whyTempting: 'Takes *bahiddhā* as voyeurism.',
        refutation: 'External observation discerns universal human patterns and intersubjective empathy, not nosy spying.',
      },
      2: {
        trapName: 'Subjective-Dream Idealism',
        whyTempting: 'Collapses *bahiddhā* into mind-only.',
        refutation: 'MN 10 treats external bodies/beings empirically and relationally (*SN 47.19*).',
      },
      3: {
        trapName: 'Outdoor-Location Literalism',
        whyTempting: 'Reads *bahiddhā* geographically as "outdoors."',
        refutation: 'In MN 10’s refrain, *ajjhattaṃ / bahiddhā* means oneself / other beings (or inner / outer objects).',
      },
    },
  },
  {
    id: 'ebp-q236',
    number: 236,
    tier: 'Advanced',
    subfield: 'satipatthana-anapanasati',
    topic: 'Fourth Tetrad of Ānāpānasati as Dhammānupassanā',
    sourceAnchor: 'MN 118 (Ānāpānasati Sutta)',
    stem: 'Why does MN 118 assign the fourth tetrad of breath meditation—contemplating impermanence (aniccānupassī), fading away/dispassion (virāgānupassī), cessation (nirodhānupassī), and relinquishment (paṭinissaggānupassī)—specifically to Dhammānupassanā?',
    options: [
      'Because breathing stops physically during the fourth tetrad',
      'Because after calming body (Tetrad 1), feeling (Tetrad 2), and mind (Tetrad 3), the breath anchors direct vipassanā insight into the universal liberating principles of dhammas—seeing every inhalation and exhalation display rise-and-fall, fading of craving, cessation of dukkha, and total letting-go',
      'Because only scholars reading Abhidhamma treatises can practice steps 13–16',
      'Because steps 13–16 mean giving up meditation and returning to sensual life',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 118 explicitly explains why Tetrad 4 fulfills *dhammānupassanā*: having already seen with wisdom the abandoning of covetousness and grief (*abhijjhādomanassānaṃ pahānaṃ paññāya disvā*), the meditator breathes in and out observing *anicca* (impermanence of breath, body, and mind-factors), *virāga* (fading of craving), *nirodha* (cessation of conditioned suffering), and *paṭinissagga* (relinquishing both defilements and subtle clinging to aggregates).',
    teachingTakeaway:
      'In MN 118, even a single breath becomes a living laboratory of the Four Noble Truths and the *nibbidā → virāga → nirodha → paṭinissagga* arc.',
    distractorAnalysis: {
      0: {
        trapName: 'Fourth-Jhāna Conflation',
        whyTempting: 'In *fourth jhāna*, breathing ceases (*SN 36.11*).',
        refutation: 'In MN 118 Tetrad 4, the instruction explicitly says *assasissāmīti sikkhati... passasissāmīti sikkhati* ("breathing in / breathing out, one trains").',
      },
      2: {
        trapName: 'Scholastic-Gatekeeping Error',
        whyTempting: 'Reads *dhamma* as purely book-learning.',
        refutation: 'MN 118 applies *anicca, virāga, nirodha, paṭinissagga* directly in live breath awareness.',
      },
      3: {
        trapName: 'Worldly-Abandonment Pun',
        whyTempting: 'Misreads *paṭinissagga* ("letting go") as dropping practice.',
        refutation: '*Paṭinissagga* means relinquishing clinging and *upadhi* (substrata of rebirth), not abandoning mindfulness.',
      },
    },
  },
  {
    id: 'ebp-q237',
    number: 237,
    tier: 'Intermediate',
    subfield: 'satipatthana-anapanasati',
    topic: 'Scope & Resilience Benefits of Kāyagatāsati (MN 119)',
    sourceAnchor: 'MN 119 (Kāyagatāsati Sutta)',
    stem: 'In MN 119 (Kāyagatāsati Sutta), what unexpected meditative inclusion appears inside "mindfulness immersed in the body"—and what psychological resilience does its cultivation bestow?',
    options: [
      'It includes strictly fasting postures and yields physical invincibility to arrows',
      'It excludes feelings and concentration completely to focus solely on skin muscles',
      'It incorporates not only breath, postures, clear comprehension, 32 parts, four elements, and charnel-ground reflections, but also all four rūpa jhānas (as somatic-affective pervasion)—conquering both boredom/discontent and sensual delight (aratiratisaho), fear, and harsh conditions, like a stone ball smashing soft clay',
      'It serves solely as a minor warm-up before chanting',
    ],
    correctIndex: 2,
    correctExplanation:
      'MN 119 reveals that *kāyagatāsati* ("mindfulness immersed in the body") is vastly deeper than basic posture-checking: it encompasses *all* of *kāyānupassanā* PLUS all four *rūpa jhānas* experienced directly through somatic-pervasive fullness (mountain spring, lotus pond, cloth-wrapped body). Its ten practical fruits include conquering boredom and restless excitement (*aratiratisaho*), conquering fear and dread (*bhayabheravasaho*), enduring cold/heat/hunger/pain, attaining the four *jhānas* at will, and opening the *amata* (deathless) just as the great ocean encompasses every river.',
    teachingTakeaway:
      'In early Buddhism, deep embodied presence (*kāyagatāsati*) is the direct bridge between grounded somatic awareness, *jhāna* bliss, emotional resilience, and liberation.',
    distractorAnalysis: {
      0: {
        trapName: 'Invulnerability Magic',
        whyTempting: 'Confuses metaphorical stone-ball simile with bodily armor.',
        refutation: 'The heavy stone ball vs. wet clay (and dry wood vs. fire) illustrates *immunity to Māra’s psychological assaults*, not physical armor against weapons.',
      },
      1: {
        trapName: 'Body-vs.-Jhāna Separation',
        whyTempting: 'Assumes *jhānas* leave body-mindfulness behind.',
        refutation: 'MN 119 explicitly embeds the four *jhāna* pervasion similes inside *kāyagatāsati*!',
      },
      3: {
        trapName: 'Beginner-Only Downgrade',
        whyTempting: 'Treats body-mindfulness as kindergarten meditation.',
        refutation: 'MN 119 praises *kāyagatāsati* as encompassing every wholesome state leading to Nibbāna (*AN 1.575*).',
      },
    },
  },
  {
    id: 'ebp-q238',
    number: 238,
    tier: 'Advanced',
    subfield: 'satipatthana-anapanasati',
    topic: 'Fire-Tending Analogy for Balancing Awakening Factors in SN 46.53',
    sourceAnchor: 'SN 46.53 (Aggi Sutta)',
    stem: 'In SN 46.53 (Aggi Sutta), how does the Buddha’s fire-tending analogy diagnose which Awakening Factors (bojjhaṅgas) are untimely versus timely for a sluggish mind (līnaṃ cittaṃ) versus a restless mind (uddhattaṃ cittaṃ)?',
    options: [
      'When the mind is sluggish, apply tranquilizing factors (passaddhi, samādhi, upekkhā) like throwing wet grass and soil on a tiny spark',
      'When the mind is restless, arouse it further with intense investigation, energy, and rapture',
      'Always cultivate all seven Awakening Factors at maximum intensity regardless of mental state',
      'When the mind is sluggish, feed it like a weak fire with dry fuel—investigation of dhammas, energy, and rapture (dhammavicaya, viriya, pīti)—avoiding tranquility/concentration/equanimity; when the mind is agitated, apply tranquility, concentration, and equanimity (passaddhi, samādhi, upekkhā) like wet grass and water to calm the blaze',
    ],
    correctIndex: 3,
    correctExplanation:
      'SN 46.53 (*Aggi Sutta*) is early Buddhism’s masterpiece of contemplative self-calibration: trying to light a small fire with wet grass, cow-dung, and water extinguishes it—just as practicing *passaddhi, samādhi, upekkhā* when depressed or lethargic (*līnaṃ cittaṃ*) puts you to sleep! Conversely, throwing dry twigs onto a raging brushfire worsens it—just as pushing *dhammavicaya, viriya, pīti* when hyper-agitated (*uddhataṃ cittaṃ*) fuels anxiety. Only *sati* is universally timely (*sabbatthika*).',
    teachingTakeaway:
      'Good meditation is responsive thermoregulation: stimulate lethargy with inquiry, energy, and joy; cool agitation with calm, steadiness, and equanimity.',
    distractorAnalysis: {
      0: {
        trapName: 'Calming-When-Depressed Trap',
        whyTempting: 'Assumes calming down is always the answer.',
        refutation: 'SN 46.53 explicitly calls *passaddhi, samādhi, upekkhā* the *wrong time* (*akālo*) for a sluggish mind.',
      },
      1: {
        trapName: 'Effort-When-Agitated Trap',
        whyTempting: 'Tries to power through anxiety with extra *viriya*.',
        refutation: 'SN 46.53 warns this is like throwing dry kindling onto an out-of-control fire.',
      },
      2: {
        trapName: 'One-Size-Fits-All Rigidity',
        whyTempting: 'Ignores *kāla / akāla* (timely vs. untimely) sensitivity.',
        refutation: 'The entire sutta teaches diagnostic timing across two opposite trios.',
      },
    },
  },
  {
    id: 'ebp-q239',
    number: 239,
    tier: 'Basic',
    subfield: 'satipatthana-anapanasati',
    topic: 'Brimful Oil-Bowl and Swordsman Simile in SN 47.20',
    sourceAnchor: 'SN 47.20 (Janapadakalyāṇī Sutta)',
    stem: 'In SN 47.20 (Janapadakalyāṇī Sutta), what does the striking parable of a man carrying a brimful bowl of oil through a cheering crowd watching the country’s most famous dancer—with an executioner holding a drawn sword right behind him—illustrate?',
    options: [
      'That the Buddha endorses capital punishment for clumsy monks',
      'That a practitioner cultivating mindfulness immersed in the body (kāyagatāsati) must maintain continuous, steady presence under allurements and distractions, because even a single careless glance away spills awareness',
      'That dancing and music are inherently impossible for laypeople to enjoy ethically',
      'That meditation can only be practiced while balancing jars on one’s head',
    ],
    correctIndex: 1,
    correctExplanation:
      'In SN 47.20, a great crowd gathers crying "The beauty queen of the land is dancing and singing!" A man is ordered to carry a bowl filled to the brim with oil between the dancer and the crowd, followed closely by a swordsman ready to strike his head if even *one drop* spills. The Buddha asks: will that man glance aside at the dancer? "No—his very life depends on steady care!" Likewise, the Buddha equates that unbroken care with *kāyagatāsati*—holding steady, grounded bodily mindfulness amidst sensory pull.',
    teachingTakeaway:
      'SN 47.20 illustrates *appamāda* (heedful vigilance) in *kāyagatāsati*: sensory capture happens in a fraction of a careless glance, whereas embodied presence keeps you anchored.',
    distractorAnalysis: {
      0: {
        trapName: 'Legal-Literalism Fallacy',
        whyTempting: 'Takes the royal decree in the parable as Buddhist law.',
        refutation: 'The swordsman is a dramatic metaphor for the high stakes of heedlessness (*pamāda*), not criminal policy.',
      },
      2: {
        trapName: 'Cultural-Ban Overgeneralization',
        whyTempting: 'Focuses on the dancer rather than attentional discipline.',
        refutation: 'SN 47.20 addresses monastic sense-restraint and *kāyagatāsati* continuity.',
      },
      3: {
        trapName: 'Posture-Stunt Literalism',
        whyTempting: 'Takes oil-carrying literally.',
        refutation: 'Introduced explicitly as a simile (*seyyathāpi*) for *kāyagatāsati*.',
      },
    },
  },
  {
    id: 'ebp-q240',
    number: 240,
    tier: 'Expert',
    subfield: 'samatha-vipassana-jhana',
    topic: 'Methodological Logic of Emptiness-Entry in MN 121',
    sourceAnchor: 'MN 121 (Cūḷasuññata Sutta)',
    stem: 'In MN 121 (Cūḷasuññata Sutta), what two-part analytical rule defines genuine "descent into emptiness" (suññatāvakkanti) at every stage from village-perception through forest, earth, and formless spheres down to signless concentration?',
    options: [
      'Closing one’s eyes and pretending the physical world does not exist at all',
      'Discerning clearly BOTH what is absent at the current level ("this field of perception is empty of the previous disturbance") AND what concretely remains present ("what remains here is just this non-emptiness, namely the present perception-base")—finally recognizing even signless samādhi as conditioned and impermanent',
      'Chanting the word "empty" one thousand times while holding the breath',
      'Affirming that nothing remains at all except eternal pure soul',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 121 presents one of the most sophisticated phenomenological methods in Buddhism: "Whatever is not there, one regards it as empty of that (*tena taṃ suññanti samanupassati*); and as to what remains there (*yadeva tattha avasiṭṭhaṃ hoti*), one knows ‘that is present, that is real’ (*taṃ santam idam atthīti pajānāti*). Thus this becomes his true, unperverted, pure descent into emptiness (*yathābhuccaṃ avipallatthaṃ parisuddhaṃ suññatāvakkanti*)." Applying this exact test even to *animitta-cetosamādhi* ("even this signless concentration is conditioned and volitionally produced, impermanent, subject to cessation") triggers *āsavakkhaya*!',
    teachingTakeaway:
      'Early Buddhist emptiness (*suññatā* in MN 121) is *relational and non-nihilistic*: empty of X, leaving Y clearly observed until clinging itself ceases.',
    distractorAnalysis: {
      0: {
        trapName: 'Solipsistic Denial',
        whyTempting: 'Assumes "emptiness" means denying what is present.',
        refutation: 'MN 121 explicitly warns against overlooking *yadeva tattha avasiṭṭhaṃ* ("what remains here").',
      },
      2: {
        trapName: 'Mantra-Repetition Reduction',
        whyTempting: 'Turns phenomenological inspection into verbal chanting.',
        refutation: 'The method requires perceptive transitions across experiential fields (*saññā*).',
      },
      3: {
        trapName: 'Ātman-Residue Projection',
        whyTempting: 'Smuggles an eternal witness into "what remains."',
        refutation: 'At the climax of MN 121, *even the highest remaining attainment* is analyzed as *abhisaṅkhataṃ abhisañcetayitaṃ* (conditioned and impermanent), freeing the mind from *āsavas* with only the six sense bases conditioned by life-vitality remaining.',
      },
    },
  },
  {
    id: 'ebp-q241',
    number: 241,
    tier: 'Intermediate',
    subfield: 'samatha-vipassana-jhana',
    topic: 'Five Water-Bowl Distortions in Saṅgārava Sutta (SN 46.55)',
    sourceAnchor: 'SN 46.55 (Saṅgārava Sutta)',
    stem: 'In SN 46.55 (Saṅgārava Sutta), how does the Buddha explain to Brahmin Saṅgārava why even previously well-memorized sacred hymns vanish from mind when the five hindrances take over?',
    options: [
      'Because jealous forest spirits erase memory every evening',
      'Because each hindrance clouds mental reflection like five ruined bowls of water: sensual desire = dyed water; ill-will = boiling bubbling water; sloth-and-torpor = water choked with moss and algae; restlessness-and-remorse = water whipped into ripples by wind; and skeptical doubt = muddy, stirred water kept in the dark',
      'Because Sanskrit grammar cannot be recalled while seated cross-legged',
      'Because memorizing hymns is a grave monastic offense',
    ],
    correctIndex: 1,
    correctExplanation:
      'In SN 46.55, Saṅgārava asks why sometimes hymns practiced for years refuse to come to mind, whereas unpracticed ones shine effortlessly. The Buddha diagnoses the *five hindrances* (*pañca nīvaraṇāni*) through five unforgettable optical metaphors of a water bowl failing to reflect one’s face clearly: *kāmacchanda* (colored with lac/turmeric/indigo dye), *vyāpāda* (boiling over a fire), *thīna-middha* (overgrown with duckweed and moss), *uddhacca-kukkucca* (churned by gusts of wind), and *vicikicchā* (turbid, muddy, placed in darkness). When absent, the water reflects clearly—and the seven *bojjhaṅgas* clarify wisdom.',
    teachingTakeaway:
      'Cognitive blockage is rarely "bad memory" alone; SN 46.55 maps how specific emotional hindrances distort clarity—dye, heat, stagnation, turbulence, or mud.',
    distractorAnalysis: {
      0: {
        trapName: 'Supernatural-Amnesia Excuse',
        whyTempting: 'Externalizes cognitive fog to spirits.',
        refutation: 'The Buddha gives a purely psychological-attentional diagnosis.',
      },
      2: {
        trapName: 'Postural Fabrication',
        whyTempting: 'Unrelated physical detail.',
        refutation: 'Posture is not the cause in SN 46.55.',
      },
      3: {
        trapName: 'Anti-Study Inversion',
        whyTempting: 'Confuses hindrance analysis with banning recitation.',
        refutation: 'Memorization (*dhāreti*) is praised as helpful when free of hindrances.',
      },
    },
  },
  {
    id: 'ebp-q242',
    number: 242,
    tier: 'Expert',
    subfield: 'samatha-vipassana-jhana',
    topic: 'Supreme Development of Sense Faculties in MN 152',
    sourceAnchor: 'MN 152 (Indriyabhāvanā Sutta)',
    stem: 'In MN 152 (Indriyabhāvanā Sutta), why does the Buddha joke that according to Brahmin Pārāsariya’s teaching—"do not look at forms with the eye, do not listen to sounds with the ear"—the blind and the deaf would automatically be the most spiritually advanced?',
    options: [
      'Because he teaches that physical disability prevents anyone from meditating',
      'Because true sense-faculty mastery in the noble discipline is NOT shutting down sensory input like being blind or deaf, but immediately recognizing agreeable/disagreeable feelings upon eye-form or ear-sound contact as conditioned and gross, and establishing calm equanimity (upekkhā) faster than a person blinks their eyes',
      'Because only the sense of smell and taste require spiritual cultivation',
      'Because the Buddha recommends indulging every sensory craving to exhaust it',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 152 delivers a devastating critique of sensory-avoidance escapism: when Uttara reports that Pārāsariya defines "development of faculties" (*indriyabhāvanā*) as simply not seeing forms and not hearing sounds, the Buddha quips: *"Then a blind man and a deaf man would have developed faculties!"* True *anuttarā indriyabhāvanā* engages the six senses openly: noticing whether liking (*manāpa*), disliking (*amanāpa*), or both arise at contact, seeing them as *saṅkhataṃ oḷārikaṃ paṭiccasamuppannaṃ* ("conditioned, gross, dependently arisen"), and dropping straight into peaceful *upekkhā*—as swiftly as blinking, snapping fingers, or water rolling off a slightly tilted lotus leaf.',
    teachingTakeaway:
      'Buddhist sense-restraint (*indriya-saṃvara*) is *cognitive-affective equanimity in live perception*, never sensory deprivation or blindfolding oneself.',
    distractorAnalysis: {
      0: {
        trapName: 'Misreading the Reductio ad Absurdum',
        whyTempting: 'Misses that the blind/deaf remark is a logical refutation of Pārāsariya.',
        refutation: 'The Buddha cites blind/deaf solely to prove that *mere absence of sense-data* ≠ *wisdom/cultivation*.',
      },
      2: {
        trapName: 'Sensory-Subset Error',
        whyTempting: 'Ignores all six sense doors.',
        refutation: 'MN 152 walks systematically through all six: eye, ear, nose, tongue, body, and mind.',
      },
      3: {
        trapName: 'Tantric-Indulgence Backprojection',
        whyTempting: 'Replaces equanimous seeing with craving-indulgence.',
        refutation: 'MN 152 expressly abandons liking/disliking into *upekkhā* faster than water drops evaporate on a hot iron pan.',
      },
    },
  },
  {
    id: 'ebp-q243',
    number: 243,
    tier: 'Intermediate',
    subfield: 'samatha-vipassana-jhana',
    topic: 'Rose-Apple Tree Memory and Non-Sensual Pleasure in MN 36',
    sourceAnchor: 'MN 36 (Mahāsaccaka Sutta)',
    stem: 'In MN 36 (Mahāsaccaka Sutta), after extreme fasting brought the Bodhisatta to the brink of death without yielding awakening, what pivotal childhood memory redirected him toward the four jhānas?',
    options: [
      'A childhood dream of ruling a golden palace with elephants',
      'Remembering sitting coolly under a rose-apple tree (jambu-chāyāya) during his father’s plowing festival and effortlessly entering the first jhāna—leading him to realize: "Why do I fear that pleasure (sukha) that has nothing to do with sensual desires and unwholesome states?"',
      'Remembering a secret mantra whispered by a Vedic priest at birth',
      'Remembering that physical starvation takes at least twelve years to burn away all karma',
    ],
    correctIndex: 1,
    correctExplanation:
      'MN 36 narrates one of the great turning points in Buddhist philosophy: having pushed breath-retention and starvation to skeletal collapse (*attakilamatha*) without gaining higher wisdom, Gotama asks "Could there be another way to awakening?" He recalls sitting spontaneously under a shady *jambu* tree as a boy, secluded from sensual desires, entering the first *jhāna* full of *pīti* and *sukha*. He trusts that non-sensual well-being (*na kho ahaṃ tassa sukhassa bhāyāmi*), eats nourishing rice-gruel, regains strength, and enters the four *jhānas* to realize the three higher knowledges.',
    teachingTakeaway:
      'MN 36 proves that early Buddhism rejects puritanical fear of joy: non-sensual *jhānic sukha* (*nekkhamma-sukha*) is not an obstacle to awakening—it is its crucial nourishment!',
    distractorAnalysis: {
      0: {
        trapName: 'Royal-Ambition Swap',
        whyTempting: 'Confuses childhood memory with Māra’s temptations.',
        refutation: 'The rose-apple memory was specifically *secluded* meditative stillness.',
      },
      2: {
        trapName: 'Vedic-Mantra Intrusion',
        whyTempting: 'Foreign to MN 36.',
        refutation: 'The breakthrough was somatic-contemplative *jhāna*, not verbal mantra.',
      },
      3: {
        trapName: 'Jain-Austerity Regression',
        whyTempting: 'Exactly what Gotama *abandoned* after MN 36’s ordeal.',
        refutation: 'He concluded severe self-starvation fails to reach superhuman noble wisdom (*alamariyañāṇadassana*).',
      },
    },
  },
  {
    id: 'ebp-q244',
    number: 244,
    tier: 'Expert',
    subfield: 'samatha-vipassana-jhana',
    topic: 'Renunciation-Based vs. Household-Based Feelings in MN 137',
    sourceAnchor: 'MN 137 (Saḷāyatanavibhaṅga Sutta)',
    stem: 'In MN 137 (Saḷāyatanavibhaṅga Sutta), how does the Buddha classify thirty-six affective mental stances across joy (somanassa), grief (domanassa), and equanimity (upekkhā)—and why must even "renunciation-based equanimity" eventually be superseded?',
    options: [
      'By dividing all feelings strictly into household-based (gehasita, rooted in sensual gain/loss) and renunciation-based (nekkhammassita, grounded in seeing impermanence across the six senses)—showing that renunciation-based joy overcomes household grief, renunciation-based equanimity overcomes household equanimity, and unified one-pointed equanimity must still yield to non-identification (atammayatā)',
      'By declaring all equanimity identical whether felt by an ignorant fool or an Arahant',
      'By forbidding lay householders from ever experiencing renunciation-based joy',
      'By claiming grief over sensual deprivation is the highest spiritual feeling',
    ],
    correctIndex: 0,
    correctExplanation:
      'MN 137 maps 6 sense-doors × 3 tones (*somanassa, domanassa, upekkhā*) × 2 orientations (*gehasita* householder/worldly vs. *nekkhammassita* renunciation/insight) = 36 *sattapadas*! Remarkably, MN 137 distinguishes *ignorant household equanimity* (indifference of an uninstructed worldling toward neutral sights/sounds) from *wise renunciation equanimity* (seeing impermanence and dispassion across the six senses)—and then refines further: unified *upekkhā* in the higher spheres yields to *atammayatā* ("non-identification / not making oneself out of anything"), uprooting even subtle attachment to *arūpa* peace.',
    teachingTakeaway:
      'MN 137 prevents mistaking *numb worldly indifference* (*gehasita upekkhā*) for *liberated contemplative equanimity* (*nekkhammassita upekkhā*), and points beyond even refined bliss to *atammayatā*.',
    distractorAnalysis: {
      1: {
        trapName: 'Equanimity Conflation',
        whyTempting: 'Treats every calm or neutral feeling as awakened *upekkhā*.',
        refutation: 'MN 137 explicitly warns that worldling *gehasita upekkhā* fails to transcend ignorance.',
      },
      2: {
        trapName: 'Status-Name Literalism',
        whyTempting: 'Reads *gehasita* ("bound to household/worldly life") as disqualifying laypeople.',
        refutation: '*Gehasita* means *rooted in sensual/worldly clinging*, whereas *nekkhammassita* is accessible to anyone contemplating impermanence.',
      },
      3: {
        trapName: 'Suffering-Worship Inversion',
        whyTempting: 'Glorifies *nekkhammassita domanassa* (longing for awakening not yet attained).',
        refutation: 'MN 137 specifically advises abandoning *both* household and renunciation grief via higher joy and equanimity.',
      },
    },
  },
  {
    id: 'ebp-q245',
    number: 245,
    tier: 'Basic',
    subfield: 'kamma-cetana',
    topic: 'Subha’s Inquiry on Kammic Inheritance vs. Caste in MN 135',
    sourceAnchor: 'MN 135 (Cūḷakammavibhaṅga Sutta)',
    stem: 'In MN 135 (Cūḷakammavibhaṅga Sutta), when the young Brahmin Subha asks why human beings differ in lifespan, health, beauty, influence, wealth, high/low birth, and wisdom, how does the Buddha explain these disparities without endorsing deterministic caste fatalism?',
    options: [
      'He confirms that God arbitrarily assigns permanent caste destiny at creation',
      'He teaches that disparities arise randomly by pure chance without moral causes',
      'He replies that beings are owners and heirs of their actions (kammassakā... kammadāyādā), mapping concrete ethical dispositions—cruelty vs. harmlessness, stinginess vs. generosity, envy vs. non-envy, obstinate pride vs. respect, and asking wise teachers vs. intellectual apathy—onto general patterns of kammic inheritance',
      'He blames all human illness solely on planetary astrology',
    ],
    correctIndex: 2,
    correctExplanation:
      'In MN 135, the Buddha answers Subha concisely: *kammassakā māṇava sattā kammadāyādā kammayonī kammabandhū kammapaṭisaraṇā; kammaṃ satte vibhajati yadidaṃ hīnappaṇītatāyā ti* ("Beings are owners of kamma, heirs of kamma... kamma divides beings into inferior and superior"). Crucially, MN 135 defines "superiority" functionally via concrete habits: non-harming → longevity/health; non-anger → radiance; non-envy → influence; generosity → wealth; humility/respect → noble birth; and inquiring from wise ascetics about wholesome/unwholesome conduct → great wisdom! Paired with SN 36.21 and MN 136, this describes probabilistic tendencies, never justifying social cruelty.',
    teachingTakeaway:
      'Notice the epistemic empowerment in MN 135: *wisdom itself* is conditioned not by magic, but by *humbly asking wise people what is wholesome and what leads to lasting welfare*!',
    distractorAnalysis: {
      0: {
        trapName: 'Theistic Predestination',
        whyTempting: 'Reflects *issaranimmāna* rejected in AN 3.61.',
        refutation: 'Kamma is moral causation by *cetanā*, never divine whim.',
      },
      1: {
        trapName: 'Ahetuvāda Chance',
        whyTempting: 'Makkhali-style non-causation.',
        refutation: 'MN 135 explicitly correlates ethical conduct with downstream patterns.',
      },
      3: {
        trapName: 'Astrological Reduction',
        whyTempting: 'Foreign to Nikāya *kamma* analysis.',
        refutation: 'MN 135 explains disparities by ethical/cognitive habits (*kamma*).',
      },
    },
  },
  {
    id: 'ebp-q246',
    number: 246,
    tier: 'Intermediate',
    subfield: 'kamma-cetana',
    topic: 'Stone and Ghee-Pot Simile Against Funerary Rituals in SN 42.6',
    sourceAnchor: 'SN 42.6 (Asibandhakaputta Sutta)',
    stem: 'In SN 42.6 (Asibandhakaputta Sutta), why does the Buddha tell the village headman that mass prayers and funerary rituals performed by Western Brahmins cannot lift an immoral person to heaven?',
    options: [
      'Because only monks’ Pali chants—not Brahmins’ Sanskrit chants—have magical lifting power',
      'Because just as a crowd praying around a sunken boulder in a deep lake cannot make it float—and a crowd praying around a smashed pot of ghee cannot make the ghee sink—ethical and unethical conduct (kamma) naturally gravitate toward their own outcomes regardless of priestly incantations',
      'Because water-jars cannot hold clarified butter in ancient India',
      'Because heaven does not exist in the early Buddhist cosmos',
    ],
    correctIndex: 1,
    correctExplanation:
      'In SN 42.6, Asibandhakaputta asks if the Buddha—like Brahmins carrying water-pots and garlands—can pray a deceased wrongdoer up into heaven. The Buddha asks: if a man throws a heavy boulder into a deep lake and a vast crowd gathers around praising, "Rise up, boulder! Float to shore!", would it float? And if someone smashes a pot of ghee under water, would prayers make the rising ghee sink? No! Likewise, someone who kills, steals, lies, and holds wrong view goes downward by their own *kamma*, while someone who abstains and practices harmlessness rises naturally like ghee—rendering magical priest-mediation futile.',
    teachingTakeaway:
      'SN 42.6 asserts rigorous moral autonomy: nobody can chant someone out of habitual cruelty or pray an ethical person down into misery.',
    distractorAnalysis: {
      0: {
        trapName: 'Competing-Magic Fallacy',
        whyTempting: 'Replaces Brahmin magic with Buddhist magic.',
        refutation: 'The Buddha explicitly refuses *all* priestly post-mortem absolution magic, appealing to universal moral law.',
      },
      2: {
        trapName: 'Physical-Literalism Distractor',
        whyTempting: 'Unrelated technicality.',
        refutation: 'The smashed ghee-pot underwater simply illustrates density/buoyancy.',
      },
      3: {
        trapName: 'Cosmological Denial Error',
        whyTempting: 'Assumes the Buddha rejected heavenly realms.',
        refutation: 'SN 42.6 explicitly affirms *sugati sagga loka* (happy heavenly worlds) for ethical agents.',
      },
    },
  },
  {
    id: 'ebp-q247',
    number: 247,
    tier: 'Advanced',
    subfield: 'kamma-cetana',
    topic: 'Fourth Kamma That Ends Kamma via Awakening Factors (AN 4.235)',
    sourceAnchor: 'AN 4.235 (Ariyamagga Sutta); AN 4.237',
    stem: 'While MN 57 defines the "fourth kamma" (neither dark nor bright, leading to the destruction of kamma) simply as volition to abandon the first three kinds of kamma, what specific practices do AN 4.235 and AN 4.237 identify as that kamma-exhausting fourth kamma?',
    options: [
      'Sitting completely motionless under a waterfall for twelve years',
      'Taking a vow never to form any intentions—even wholesome ones—from day one',
      'Right View, Right Intention, Right Speech, Right Action, Right Livelihood, Right Effort, Right Mindfulness, and Right Concentration (AN 4.235)—as well as the Seven Awakening Factors (AN 4.237)',
      'Offering one thousand white horses in a royal Vedic sacrifice',
    ],
    correctIndex: 2,
    correctExplanation:
      'Completing MN 57’s fourfold taxonomy, the *Kammavagga* of the *Aṅguttara Nikāya* explicitly spells out *what* the "neither dark nor bright kamma that leads to kamma’s exhaustion" actually is in practice: AN 4.235 identifies it with the *Noble Eightfold Path* (*sammā-diṭṭhi... sammā-samādhi*), and AN 4.237 identifies it with the *Seven Awakening Factors* (*sati, dhammavicaya, viriya, pīti, passaddhi, samādhi, upekkhā*). Thus liberating *cetanā* is positive contemplative-ethical transformation, never blank passivity.',
    teachingTakeaway:
      'AN 4.235–237 dissolve the paradox of "action that ends action": you don’t stop kamma by freezing your body—you cultivate the Eightfold Path and Awakening Factors until clinging expires.',
    distractorAnalysis: {
      0: {
        trapName: 'Ascetic-Torment Backslide',
        whyTempting: 'Confuses ending kamma with painful endurance.',
        refutation: 'Explicitly classified under *attakilamatha* and futile in MN 57 and MN 101.',
      },
      1: {
        trapName: 'Premature Intentionlessness',
        whyTempting: 'Tries to stop *cetanā* prematurely without wisdom.',
        refutation: 'The Eightfold Path *uses* skillful *sammā-vāyāma* and *sammā-saṅkappa* to dismantle ignorant *cetanā*.',
      },
      3: {
        trapName: 'Vedic-Sacrifice Confusion',
        whyTempting: 'Bright/mixed worldly ritual.',
        refutation: 'Explicitly rejected in DN 5 and SN 3.9.',
      },
    },
  },
  {
    id: 'ebp-q248',
    number: 248,
    tier: 'Intermediate',
    subfield: 'kamma-cetana',
    topic: 'Cetanā Jurisprudence in Early Vinaya Law',
    sourceAnchor: 'Vinaya Piṭaka (Pārājika 1, 2, 3)',
    stem: 'How does the monastic Vinaya Piṭaka (especially Pārājika 1–3) operationalize the Nikāya principle "volition (cetanā) is kamma" in concrete legal cases?',
    options: [
      'It imposes identical expulsion penalties on accidental harm, sleepwalking, and premeditated murder',
      'It punishes mental thoughts of anger with automatic expulsion even if no action occurs',
      'It exempts from offense anyone acting unintentionally, unknowingly, without consent, or while mentally disordered (anāpatti asañcicca, ajānantassa, ummattakassa), while imposing grave Pārājika defeat only when deliberate murderous, thieving, or unchaste volition is carried out',
      'It judges offenses strictly by the social caste of the victim',
    ],
    correctIndex: 2,
    correctExplanation:
      'Early Buddhist jurisprudence translates *cetanāhaṃ kammaṃ vadāmi* into rigorous mens rea analysis! In *Pārājika* 2 (stealing) and *Pārājika* 3 (taking human life), the Vinaya systematically analyzes accidental falling stones, mistaken identity, medical surgery intending to heal (where a patient unexpectedly dies), lack of *theyyacitta* (intent to steal), and madness (*ummattaka*)—explicitly ruling *anāpatti asañcicca* ("no offense if unintentional"). Conversely, *deliberately* praising death so a despairing person commits suicide incurs *Pārājika* 3!',
    teachingTakeaway:
      'Unlike strict-liability Jain physicalism (*kāya-daṇḍa*), early Buddhist law makes *deliberate volition* (*sañcicca / cetanā*) the hinge of moral and legal culpability.',
    distractorAnalysis: {
      0: {
        trapName: 'Jain Strict-Liability Projection',
        whyTempting: 'Treats physical outcome alone as decisive.',
        refutation: 'Vinaya *anāpatti* clauses repeatedly exonerate accidental, unknowing, and insane acts (*ummattaka*).',
      },
      1: {
        trapName: 'Thought-Crime Conflation',
        whyTempting: 'Assumes *manokamma* priority means Vinaya courts police private thoughts.',
        refutation: 'While *manokamma* carries kammic weight psychologically (*MN 56*), Vinaya legal expulsion (*Pārājika*) requires *both* volition and enacted physical/verbal execution.',
      },
      3: {
        trapName: 'Dharmaśāstra Caste-Penalty Mix',
        whyTempting: 'Hindu legal texts varied penalties by *varṇa*.',
        refutation: 'Vinaya penalties apply identically regardless of caste.',
      },
    },
  },
  {
    id: 'ebp-q249',
    number: 249,
    tier: 'Intermediate',
    subfield: 'kamma-cetana',
    topic: 'Removing Resentment via Kamma-Ownership in AN 5.161–162',
    sourceAnchor: 'AN 5.161–162 (Āghātapaṭivinaya Suttas)',
    stem: 'In AN 5.161–162 (Āghātapaṭivinaya Suttas), what five contemplative methods does Sāriputta teach for dissolving entrenched resentment (āghāta) toward an irritating person—culminating in reflecting on kamma-ownership?',
    options: [
      'Cultivating loving-kindness, compassion, equanimity, non-attention (ignoring their fault), AND reflecting that "this person is the owner and heir of their own kamma—why should I ruin my own heart over their unwholesome deeds?"—plus focusing strictly on whatever pure bodily/verbal trait they do possess (like a dusty rag or mossy pool)',
      'Writing down every insult to confront the offender publicly later',
      'Wishing that their past bad kamma strikes them immediately with illness',
      'Repressing anger politely until finding an excuse to expel them',
    ],
    correctIndex: 0,
    correctExplanation:
      'AN 5.161–162 give a remarkable fivefold resentment-detox toolkit: (1) develop *mettā*; (2) develop *karuṇā* (realizing how suffering-bound their mind is); (3) develop *upekkhā*; (4) practice *asati-amanasikāra* (non-attention to their provocation); and (5) contemplate *kammassakatā*: "This venerable one is owner of their own kamma—whatever action they do, good or bad, they will inherit it." In AN 5.162, Sāriputta pairs this with lovely similes (picking the clean square of a dusty rag, clearing duckweed off a pond to drink cool water): look at whatever goodness exists in an imperfect peer instead of obsessing over their flaw!',
    teachingTakeaway:
      'Rightly understood, *kammassakatā* ("each is heir to their kamma") never fuels smugness or gloating—it dissolves personal bitterness into cool compassion.',
    distractorAnalysis: {
      1: {
        trapName: 'Grievance-Accounting Trap',
        whyTempting: 'Keeps resentment alive.',
        refutation: 'Opposite of *asati-amanasikāra* and *mettā*.',
      },
      2: {
        trapName: 'Vindictive-Karma Abuse',
        whyTempting: 'Weaponizes "karma" to wish harm on enemies ("karma will get you!").',
        refutation: 'Wishing harm violates *avyāpāda* and breeds *vyāpāda* in oneself.',
      },
      3: {
        trapName: 'Passive-Aggressive Delay',
        whyTempting: 'Fake calm masking hostility.',
        refutation: 'AN 5.161–162 aim at genuine *āghāta-paṭivinaya* (complete removal of grudge).',
      },
    },
  },
  {
    id: 'ebp-q250',
    number: 250,
    tier: 'Expert',
    subfield: 'kamma-cetana',
    topic: 'Conch-Blower Simile Refuting Deterministic Kamma in SN 42.8',
    sourceAnchor: 'SN 42.8 (Saṅkhadhama Sutta)',
    stem: 'In SN 42.8 (Saṅkhadhama Sutta), how does the Buddha refute the Nigaṇṭha claim that anyone who ever killed, stole, lied, or committed adultery in the past is inevitably doomed to hell—using the simile of a powerful conch-blower?',
    options: [
      'By teaching that blowing ritual conch shells in temples cancels all past bad kamma',
      'By pointing out that a person spends far more time NOT killing or stealing than committing a past misdeed, AND that by recognizing the wrong, abandoning it, restraining oneself going forward, and radiating boundless mettā, karuṇā, muditā, and upekkhā—like a mighty conch-blower whose blast effortlessly pervades all four quarters—limited past kamma no longer dominates or remains inside that immeasurable mind',
      'By claiming that the Nigaṇṭhas made up the concept of hell completely',
      'By agreeing that one past theft locks someone in hell permanently unless they starve to death',
    ],
    correctIndex: 1,
    correctExplanation:
      'Addressing the headman Asibandhakaputta (a lay follower of the Jains), the Buddha exposes two logical flaws in Nigaṇṭha fatalism: (1) statistically, even a person who once killed spends vastly more moments *not* killing—so why should one deed overwhelm all others? (2) Soteriologically, if a person sees the fault, turns away in present restraint, and pervades the whole world with immeasurable *mettā, karuṇā, muditā, upekkhā*, then *"whatever limited (pamāṇakataṃ) kamma was done earlier no longer remains there, no longer stands out there"*—just as a master conch-blower’s blast fills every direction effortlessly!',
    teachingTakeaway:
      'SN 42.8 crowns the Nikāyas’ anti-fatalist ethic: moral transformation + boundless *Brahmavihāra* cultivation outscales limited past misdeeds, freeing remorse from paralyzing despair.',
    distractorAnalysis: {
      0: {
        trapName: 'Conch-Ritual Literalism',
        whyTempting: 'Mistakes the *saṅkhadhama* simile for an actual ritual cure.',
        refutation: 'The conch-blower’s pervasive sound is a metaphor (*seyyathāpi*) for *appamāṇā cetovimutti* (immeasurable liberation of heart via the four *Brahmavihāras*).',
      },
      2: {
        trapName: 'Cosmological Denial',
        whyTempting: 'Assumes the Buddha rejected *niraya* (hell).',
        refutation: 'The Buddha warns in SN 42.8 that *unrepented* fixation and torment-regret *do* drag one down; transformation frees one from that trajectory.',
      },
      3: {
        trapName: 'Nigaṇṭha Fatalism Endorsement',
        whyTempting: 'Nātaputta’s exact position reported by Asibandhakaputta.',
        refutation: 'The Buddha refutes Nātaputta’s claim explicitly (*yā ca tāva...*).',
      },
    },
  },
];
