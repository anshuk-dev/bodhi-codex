import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-pramana-phala-to-svasamvedana',
    title: 'How Rejecting External Epistemic Tools Leads to Svasaṃvedana',
    subfield: 'two-pramana-dualism',
    arcSummary:
      'Traces Dignāga’s dismantling of Nyāya’s instrumental triad (means–operation–fruit) into cognition’s self-structuring sārūpya and reflexive self-luminosity.',
    synthesisTakeaway:
      'Once an unconscious sense organ is disqualified from being an epistemic knower, instrument and result collapse inside a single self-luminous awareness.',
    linkedConceptIds: ['pramana-phala-identity', 'svasamvedana-reflexive'],
    steps: [
      {
        stepNumber: 1,
        label: 'Dismantling Nyāya Instrumentality',
        thinkerOrText: 'Dignāga, Pramāṇasamuccaya 1.8',
        claim: 'Physical sense-object contact is insentient and cannot count as knowledge; only cognition bearing the object’s aspect manifests the object.',
        transitionWhy: 'If cognition itself does all the epistemic work, what distinguishes the instrument from the result?',
      },
      {
        stepNumber: 2,
        label: 'Metaphorical Activity via Sārūpya',
        thinkerOrText: 'Dignāga, PS 1.9; Dharmakīrti, Nyāyabindu 1.18–21',
        claim: 'Because cognition arises bearing the object’s likeness (sārūpya / viṣayākāra), it appears as if acting on an object (*savyāpārapratītatvāt*); hence sārūpya is figuratively called pramāṇa and object-ascertainment phala.',
        transitionWhy: 'Wait: how is that form-bearing cognition itself cognized?',
      },
      {
        stepNumber: 3,
        label: 'Internalization of Subject–Object Triad',
        thinkerOrText: 'Dignāga, Pramāṇasamuccaya 1.10',
        claim: 'Within a single mental moment, grāhyākāra is the cognizable (*prameya*), grāhakākāra is the means (*pramāṇa*), and reflexive *svasaṃvitti* is the result (*phala*).',
        transitionWhy: 'Why must *svasaṃvitti* be intrinsic rather than a later second-order act?',
      },
      {
        stepNumber: 4,
        label: 'Regress & Memory Lock-In',
        thinkerOrText: 'Dignāga, PS 1.11–12; Dharmakīrti, PV Pratyakṣa 320–485',
        claim: 'Needing a second cognition to know the first triggers *anavasthā* (infinite regress) and cannot explain episodic recall of "my past seeing"; hence cognition self-illuminates.',
        transitionWhy: 'Establishes *svasaṃvedana* as the keystone of Buddhist philosophy of mind.',
      },
    ],
  },
  {
    id: 'chain-kalpana-refinement-arc',
    title: 'From Fivefold Grammatical Kalpanā to Yogya & Adhyavasāya',
    subfield: 'svalaksana-samanyalaksana',
    arcSummary:
      'Follows the tightening of the boundary between non-conceptual perception and conceptual judgment from Dignāga through Dharmakīrti to Dharmottara.',
    synthesisTakeaway:
      'Successive refinements closed the newborn/animal loophole (*yogya*), the organic-illusion loophole (*abhrānta*), and the action-guidance gap (*adhyavasāya*).',
    linkedConceptIds: ['fivefold-kalpana-dignaga', 'abhilapasamsarga-yogya', 'dharmottara-grhya-adhyavaseya'],
    steps: [
      {
        stepNumber: 1,
        label: 'Grammatical Fivefold Tagging',
        thinkerOrText: 'Dignāga, Pramāṇasamuccaya 1.3cd',
        claim: 'Perception is *kalpanāpoḍha*, where *kalpanā* means associating a datum with name, universal, quality, action, or substance.',
        transitionWhy: 'Critics asked: do pre-verbal infants and cattle lack *kalpanā*, and do eye diseases count as valid perception?',
      },
      {
        stepNumber: 2,
        label: 'Fitness for Speech & Non-Erroneousness',
        thinkerOrText: 'Dharmakīrti, Nyāyabindu 1.4–5',
        claim: 'Perception is *kalpanāpoḍham abhrāntam* (catching organic *timira* illusions), while *kalpanā* is redefined as appearance *fit for verbal fusion* (*abhilāpasaṃsargayogya*).',
        transitionWhy: 'Yet if concepts never touch real particulars, how does conceptual inference guide practical action?',
      },
      {
        stepNumber: 3,
        label: 'Benign Superimposition (Samāropa)',
        thinkerOrText: 'Dharmakīrti, PV Svārthānumāna 73–100',
        claim: 'Conceptual inference mistakes its mental reflection for a shared external property (*bhrānta* regarding direct object), yet remains reliable via causal grounding.',
        transitionWhy: 'How should we formalize the dual targets of conceptual thought?',
      },
      {
        stepNumber: 4,
        label: 'Grāhya vs. Adhyavaseya Dualism',
        thinkerOrText: 'Dharmottara, Nyāyabinduṭīkā 1.12–17',
        claim: 'Inference’s directly grasped content (*grāhya*) is a universal image, while its pragmatically ascertained target (*adhyavaseya*) is the real particular (*svalakṣaṇa*).',
        transitionWhy: 'Reconciles strict epistemic separation with successful real-world action.',
      },
    ],
  },
  {
    id: 'chain-hetucakra-to-antarvyapti',
    title: 'From Observational Hetucakra to Ratnakīrti’s Antarvyāpti Logic',
    subfield: 'trairupya-hetucakra',
    arcSummary:
      'Traces the maturation of Buddhist formal inference from Dignāga’s 9-cell observational grid through Dharmakīrti’s causal-essential ties to late Vikramaśīla internal concomitance.',
    synthesisTakeaway:
      'Universal metaphysical claims ("whatever exists is momentary") forced Buddhist logicians to move beyond finite kitchen-and-lake examples to modal *vipakṣabādhaka* proofs.',
    linkedConceptIds: ['hetucakra-nine-cells', 'svabhavapratibandha-necessity', 'antarvyapti-vs-bahirvyapti'],
    steps: [
      {
        stepNumber: 1,
        label: 'Nine-Cell Distributional Matrix',
        thinkerOrText: 'Dignāga, Hetucakraḍamaru & PS 2',
        claim: 'A reason is valid only when present in *pakṣa*, present in at least one *sapakṣa*, and absent from all *vipakṣa* (Cells 2 and 8).',
        transitionWhy: 'Cārvākas objected that observed correlations cannot rule out unseen counterexamples.',
      },
      {
        stepNumber: 2,
        label: 'Natural Essential & Causal Ties',
        thinkerOrText: 'Dharmakīrti, PV Svārthānumāna 1–39 & Nyāyabindu 2',
        claim: 'Necessary *vyāpti* holds strictly by *tādātmya* (*svabhāva-hetu*) or *tadutpatti* (*kārya-hetu*), plus *anupalabdhi* for absences.',
        transitionWhy: 'Vācaspati Miśra objected: in universal theses like momentariness, you have no real non-momentary *vipakṣa*!',
      },
      {
        stepNumber: 3,
        label: 'Counter-Proof & Internal Concomitance',
        thinkerOrText: 'Jñānaśrīmitra (Kṣaṇabhaṅgādhyāya), Ratnākaraśānti & Ratnakīrti',
        claim: 'Through *vipakṣabādhakapramāṇa* (reductio of non-momentary existence) and *antarvyāpti*, concomitance holds rigorously inside the subject without needing an external example.',
        transitionWhy: 'Completes Buddhist logic’s transition from observational taxonomy to modal-ontological proof.',
      },
    ],
  },
  {
    id: 'chain-sautrantika-to-madhyamaka-ladder',
    title: 'The Four-Tier Analytical Ascent: Vaibhāṣika → Sautrāntika → Yogācāra → Madhyamaka',
    subfield: 'late-navya-pramana',
    arcSummary:
      'Maps how late Buddhist epistemologists (Śāntarakṣita, Kamalaśīla, Mokṣākaragupta) arranged Buddhist ontologies on a progressive analytical ladder.',
    synthesisTakeaway:
      'Pramāṇa logic is not wedded rigidly to one ontology; each higher analytical tier uses Dharmakīrtian rigor to expose the unexamined assumptions of the tier below.',
    linkedConceptIds: ['dharmakirti-sliding-scale', 'santarakshita-ekanekaviyoga', 'moksakaragupta-tarkabhasa'],
    steps: [
      {
        stepNumber: 1,
        label: 'Abhidharma Atom-Realism Critique',
        thinkerOrText: 'Vasubandhu (Kośabhāṣya) → Dignāga (PS)',
        claim: 'Dignāga and Dharmakīrti adopt Sautrāntika momentariness (*kṣaṇikatva*), dismantling eternal *saṃskṛta* marks, *prāpti*, and Sarvāstivāda pan-temporal existence.',
        transitionWhy: 'Can external physical atoms really explain unified sensory appearances?',
      },
      {
        stepNumber: 2,
        label: 'Sautrāntika Causal Tier',
        thinkerOrText: 'Dharmakīrti, Nyāyabindu & PV Pratyakṣa 3',
        claim: 'Momentary external *svalakṣaṇas* ground *arthakriyā* and *tadutpatti* against Brahmanical *Ātman*, *Īśvara*, and *jāti*.',
        transitionWhy: 'What justifies claiming an unobserved external atom resembles an internal sensory aspect?',
      },
      {
        stepNumber: 3,
        label: 'Yogācāra Epistemic Idealism',
        thinkerOrText: 'Dignāga (Ālambanaparīkṣā) & Dharmakīrti (PVin 1.54)',
        claim: 'Six-part atom critique plus *sahopalambhaniyama* dissolve external matter into non-dual *svasaṃvedana* (*citrādvaita*).',
        transitionWhy: 'Can even a single variegated consciousness-moment survive ultimate mereological analysis?',
      },
      {
        stepNumber: 4,
        label: 'Madhyamaka Ekānekaviyoga Culmination',
        thinkerOrText: 'Śāntarakṣita (Madhyamakālaṃkāra) & Mokṣākaragupta (Tarkabhāṣā)',
        claim: 'Applying Dharmakīrti’s own *svabhāva-hetu* (*ekānekaviyoga*) shows that neither external atoms nor variegated mind-moments possess true unity or plurality—culminating in *niḥsvabhāvatā*.',
        transitionWhy: 'Reconciles epistemological precision with ultimate emptiness.',
      },
    ],
  },
  {
    id: 'chain-buddhist-apoha-vs-mimamsa-nyaya',
    title: 'The Great Indian Debate on Universals & Verbal Meaning',
    subfield: 'apoha-semantics',
    arcSummary:
      'Traces the multi-century dialectic among Nyāya (*jāti* realism), Mīmāṃsā (*ākṛti* + eternal *śabda*), and Buddhist *apoha* nominalism.',
    synthesisTakeaway:
      'Each Nyāya–Mīmāṃsā counterattack sharpened Buddhist semantics from bare negation into an integrated cognitive-pragmatic theory of contrastive reference.',
    linkedConceptIds: ['one-in-many-universal-critique', 'kumarila-bhamaha-apoha-critique', 'ratnakirti-qualified-positive-apoha'],
    steps: [
      {
        stepNumber: 1,
        label: 'Buddhist Deconstruction of Real Universals',
        thinkerOrText: 'Dignāga, PS 5; Dharmakīrti, PV Svārthānumāna 143–160',
        claim: 'Eternal *jāti* universals fail spatial localization (newborn calf paradox), whole/part inherence, and *kramākrama* causal efficacy.',
        transitionWhy: 'Without real universals, how do general words refer beyond single instants?',
      },
      {
        stepNumber: 2,
        label: 'Anyāpoha & Sāmānādhikaraṇya',
        thinkerOrText: 'Dignāga, Pramāṇasamuccaya 5.14–35',
        claim: 'Words exclude non-members (*anyāpoha*), explaining co-referential phrases like "blue lotus" as intersecting exclusions.',
        transitionWhy: 'Kumārila and Bhāmaha charged bare exclusion with circularity and ignoring positive imagery.',
      },
      {
        stepNumber: 3,
        label: 'Causal Similarity + Tripartite Image',
        thinkerOrText: 'Dharmakīrti (PV) & Śāntarakṣita (TS)',
        claim: 'Particulars trigger shared practical cognition (*ekapratyavamarśa*) and project a positive *buddhyākāra/pratibimba* alongside *paryudāsa* and *prasajya* exclusion.',
        transitionWhy: 'Vācaspati Miśra pushed back by arguing realists acknowledge positive *ākṛti* first.',
      },
      {
        stepNumber: 4,
        label: 'Simultaneous Qualification & Jātibādhaka Clashes',
        thinkerOrText: 'Ratnakīrti (Apohasiddhi) vs. Udayana (Ātmatattvaviveka)',
        claim: 'Ratnakīrti defends simultaneous *anyāpohaviśiṣṭo vidhiḥ*; Udayana replies by tightening real *jāti* criteria with six *jātibādhakas*.',
        transitionWhy: 'Marks the historical pinnacle of classical Indian philosophy of language.',
      },
    ],
  },
  {
    id: 'chain-pramana-soteriology-arc',
    title: 'From Logic to Liberation: Dharmakīrti’s Epistemic Soteriology',
    subfield: 'dharmakirti-causal-realism',
    arcSummary:
      'Shows how Pramāṇa philosophy integrates formal logic, causal metaphysics, and the Buddhist path from *śrutamayī* to *yogipratyakṣa*.',
    synthesisTakeaway:
      'For Dharmakīrti, eliminating belief in permanent Ātman through *kṣaṇikatva* and *arthakriyā* is directly soteriological—starving craving (*tṛṣṇā*) of its imagined permanent self-object.',
    linkedConceptIds: ['pramanabhuta-buddha', 'yogipratyaksa-cultivation', 'kramakrama-momentariness-proof'],
    steps: [
      {
        stepNumber: 1,
        label: 'Vetting the Teacher via Compassion & Truth',
        thinkerOrText: 'Dharmakīrti, PV Pramāṇasiddhi 1–10',
        claim: 'The Buddha is *pramāṇabhūta* because his central diagnostic claims (Four Noble Truths, *duḥkha*, impermanence) withstand independent epistemic scrutiny.',
        transitionWhy: 'How does logical analysis actually uproot suffering?',
      },
      {
        stepNumber: 2,
        label: 'Inferential Dismantling of Ātman (Satkāyadṛṣṭi)',
        thinkerOrText: 'Dharmakīrti, PV Pramāṇasiddhi 190–250',
        claim: 'Clinging to a permanent "I" (*satkāyadṛṣṭi*) generates attachment and aversion; *kramākrama* and *kṣaṇikatva* logically refute any permanent self.',
        transitionWhy: 'Mere intellectual syllogism doesn’t instantly erase deep-seated emotional habits (*vāsanā*).',
      },
      {
        stepNumber: 3,
        label: 'Meditative Saturation (Bhāvanāmayī)',
        thinkerOrText: 'Dharmakīrti, PV Pratyakṣa 281–286; NB 1.11',
        claim: 'Repeated contemplation on logic-verified *anātman* and Four Noble Truths builds until conceptual mediation drops away into vivid *yogipratyakṣa*.',
        transitionWhy: 'Once non-self is directly *seen* rather than merely inferred, *kleśas* lose their cognitive root.',
      },
      {
        stepNumber: 4,
        label: 'Liberation & Omniscient Clarity',
        thinkerOrText: 'Dharmakīrti (PV) → Ratnakīrti (Sarvajñasiddhi)',
        claim: 'Because mental defilements (*kleśa*) are adventitious errors contrary to awareness’s luminous nature, sustained *yogipratyakṣa* eradicates them permanently.',
        transitionWhy: 'Unites formal epistemology seamlessly with Mahāyāna awakening.',
      },
    ],
  },
  {
    id: 'chain-vikramasila-sakara-nirakara',
    title: 'Vikramaśīla’s Internal Rift: Sākāra vs. Nirākāra & Tibetan Legacy',
    subfield: 'late-navya-pramana',
    arcSummary:
      'Traces the final great Indian Yogācāra–Pramāṇa schism between Jñānaśrīmitra/Ratnakīrti (*sākāra*) and Ratnākaraśānti (*nirākāra*) and its transmission to Tibet.',
    synthesisTakeaway:
      'Whether phenomenal appearances are real luminous facets of mind (*citrādvaita*) or false overlays (*alīkākāra*) became a defining doctrinal divide across Tibetan Buddhism.',
    linkedConceptIds: ['sakara-vs-nirakara-yogacara', 'sahopalambhaniyama-idealism', 'moksakaragupta-tarkabhasa'],
    steps: [
      {
        stepNumber: 1,
        label: 'Dharmakīrti’s Ambiguous Inheritance',
        thinkerOrText: 'Dharmakīrti, PV Pratyakṣa 320–430',
        claim: 'Dharmakīrti defends *svasaṃvedana* and *ākāra*-bearing awareness while occasionally remarking that dualistic appearance is ultimately flawed.',
        transitionWhy: 'Commentators split on the ontological status of phenomenal *ākāras*.',
      },
      {
        stepNumber: 2,
        label: 'Sākāra Defense of Citrādvaita',
        thinkerOrText: 'Prajñākaragupta → Jñānaśrīmitra (Sākārasiddhi) → Ratnakīrti',
        claim: 'Phenomenal forms (*ākāra*) are genuinely real non-dual aspects of consciousness (*citrādvaita*); denying their reality would leave awareness blind and indistinguishable.',
        transitionWhy: 'How can a single unitary mind possess genuinely diverse blue and yellow parts?',
      },
      {
        stepNumber: 3,
        label: 'Nirākāra Counter-Offensive',
        thinkerOrText: 'Ratnākaraśānti, Vijñaptimātratāsiddhi',
        claim: 'Deploying *ekānekaviyoga*, variegated forms cannot be truly unitary; hence *ākāras* are false illusions (*alīkākāra*) while pure imageless *prakāśa* alone is real.',
        transitionWhy: 'Both Vikramaśīla camps shaped Tibetan monastic colleges directly.',
      },
      {
        stepNumber: 4,
        label: 'Tibetan Scholastic Reception',
        thinkerOrText: 'Sakya Paṇḍita (Tshad ma rigs gter) & Rangtong/Shentong debates',
        claim: 'Indian *sākāra* vs. *nirākāra* debates fed Tibetan disputes over *rnam bden* / *rnam rdzun*, *svasaṃvedana*, and how Pramāṇa serves Madhyamaka.',
        transitionWhy: 'Ensured Dignāga–Dharmakīrti remained the living logical engine of Tibetan philosophy.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-arthakriya-momentariness',
    title: 'Dharmakīrti & Ratnakīrti’s Sattvānumāna Proof of Universal Momentariness',
    subfield: 'dharmakirti-causal-realism',
    proponent: 'Dharmakīrti; formalized by Jñānaśrīmitra & Ratnakīrti',
    sourceWork: 'PV Pratyakṣa 3; Hetubindu; Ratnakīrti, Kṣaṇabhaṅgasiddhi',
    premises: [
      'P1: Whatever exists in reality is capable of causal efficacy (*yat sat tat arthakriyāsamartham*).',
      'P2: A non-momentary (enduring) entity cannot produce effects either simultaneously (*akrama*, leaving zero later causal role) or sequentially (*krama*, requiring internal change incompatible with remaining identical across moments).',
      'P3: Therefore, causal efficacy is impossible in any non-momentary locus (*vipakṣabādhakapramāṇa*), entailing that existence (*sattva*) entails momentariness (*kṣaṇikatva*) by *tādātmya*.',
    ],
    bridgeRule: 'Svabhāva-hetu via *tādātmya* grounded in *kramākrama* exclusion of the *vipakṣa*.',
    conclusion: 'Therefore, everything that exists—pots, mountains, minds, and sounds—is radically momentary (*yat sat tat kṣaṇikam*).',
    steelmanVersion:
      'Ratnakīrti doesn’t merely observe things wearing out slowly over years; he demonstrates *a priori* from the very structure of causal agency that anything enduring unchanged across t1 and t2 could never explain *why* an effect occurs at t2 instead of t1.',
    classicObjection:
      'Udayana (*Ātmatattvaviveka*) & Vācaspati Miśra object: (1) *Sahakārivāda*—a stable cause (seed in granary) retains identical permanent essence while waiting for external auxiliary conditions (water/soil) to arrive; (2) *Asiddha-vipakṣa*—if non-momentary things don’t exist, Buddhists have no real *vipakṣa* to verify negative concomitance!',
    counterReply:
      'Jñānaśrīmitra & Ratnakīrti reply: (1) If water adds *nothing* new to the dry seed, why didn’t the dry seed sprout without water? If water produces a *new* sprout-producing state (*atiśaya*) in the seed, the seed HAS changed into a new momentary state! (2) *Vipakṣa* need only be conceptually posited (*kalpita*) and refuted via *vipakṣabādhakapramāṇa*—just as proving "a square circle cannot exist" requires no real square circle!',
    seminarDebateMove:
      'Force the Nyāya *sahakārivādin* onto the fork: "Does the auxiliary condition (water) do anything *to* the seed? Yes → seed changed; No → water is causally useless!"',
    teachingAnalogy:
      'A dry match and a striking surface: if the match head remained 100% unaltered chemically when struck, why would it ignite on the strike and not inside the box?',
  },
  {
    id: 'arg-apoha-blue-lotus',
    title: 'Dignāga’s Sāmānādhikaraṇya Argument for Apoha from Co-Referential Terms',
    subfield: 'apoha-semantics',
    proponent: 'Dignāga (elaborated by Śāntarakṣita)',
    sourceWork: 'Pramāṇasamuccaya 5.14–35; Tattvasaṃgraha 1040–1065',
    premises: [
      'P1: In ordinary language, co-referential adjectives and nouns like "blue lotus" (*nīlotpala*) qualify one single referent without either redundancy or incoherence.',
      'P2: If "blue" denoted a positive universal *blueness* (or quality) and "lotus" denoted a positive universal *lotusness*, they would either refer to two distinct entities (breaking co-reference) or to the exact same undivided concrete object (making one word redundant).',
      'P3: Under *anyāpoha*, "lotus" excludes non-lotuses and "blue" excludes non-blue items—two distinct exclusions intersecting cleanly upon a single locus.',
    ],
    bridgeRule: 'Semantic explanation of co-referential modification (*sāmānādhikaraṇya*) without ontological multiplication.',
    conclusion: 'Therefore, general terms signify via mutual exclusion of others (*anyāpoha*) rather than by denoting positive real universals.',
    steelmanVersion:
      'Even if a realist invokes *samavāya* (inherence) to tie "blueness" and "lotusness" onto one flower-substance, *Sambandhaparīkṣā* shows *samavāya* generates infinite regress, whereas intersecting exclusions need zero metaphysical glue.',
    classicObjection:
      'Kumārila (*Ślokavārttika*) replies: two positive properties *can* qualify one substance when "blue" denotes "possessing blueness" (*guṇavat*), intersecting extensionally in one lotus without being synonyms.',
    counterReply:
      'Dignāga & Śāntarakṣita reply: what does the possessive suffix "-vat" denote? If it denotes a real relation (*samavāya*), regress returns; if it merely picks out the concrete substrate *as qualified*, you still cannot explain *shared* meaning across different blue lotuses without either an incoherent one-in-many universal or *apoha* exclusion!',
    seminarDebateMove:
      'Ask the realist: "In saying ‘blue lotus,’ do the two words point to two realities or one? If two, why say ‘is’/apposition? If one, why two words?"',
    teachingAnalogy:
      'Two search-filters in a database ("category: flower" AND "color: blue"): neither filter creates an extra metaphysical object; each simply eliminates non-matching records.',
  },
  {
    id: 'arg-sambandhapariksa-no-relations',
    title: 'Dharmakīrti’s Regress Proof Against Real Relations (Sambandhaparīkṣā)',
    subfield: 'dharmakirti-causal-realism',
    proponent: 'Dharmakīrti',
    sourceWork: 'Sambandhaparīkṣā 1–11',
    premises: [
      'P1: Any putatively real relation R (such as Vaiśeṣika *samavāya* inherence or *saṃyoga* contact) is posited as a third real entity linking two relata A and B.',
      'P2: Either R depends on A and B already existing (in which case A and B already stand independent without R, and R is causally idle), or R must itself be connected to A and B by further real relations R1 and R2.',
      'P3: If R needs R1 and R2 to attach to A and B, those need R3 and R4 ad infinitum (*anavasthā*).',
    ],
    bridgeRule: 'Elimination of infinite regress and redundant ontological dependency.',
    conclusion: 'Therefore, no relation exists as a real third entity; relations like causality and inherence are conceptual designations (*kalpanā*) grounded in immediate sequential arising.',
    steelmanVersion:
      'Dharmakīrti anticipates Bradley’s Regress cleanly: even if Nyāya claims inherence (*samavāya*) is "self-relating" (*svarūpasambandha*) to stop regress, why not grant A and B direct mutual immediacy without inventing *samavāya* at all?',
    classicObjection:
      'Nyāya–Vaiśeṣika objects: without real *samavāya* connecting universal to particular and cause to effect, the world dissolves into disconnected atomic dust with no objective order.',
    counterReply:
      'Dharmakīrti replies: objective regularity in nature requires *nirantara-utpatti* (immediate causal succession where moment B arises conditioned by moment A)—not an invisible ontological glue-entity hovering between past A and present B (which don’t even coexist simultaneously to be glued!).',
    seminarDebateMove:
      'Deliver the temporal killer blow: "In cause-and-effect, when the effect arises, the momentary cause has already perished! What two coexisting things could a real relation possibly glue together?"',
    teachingAnalogy:
      'Two runners in a relay race passing a baton: there is no physical "relay-relationship brick" floating in midair between yesterday’s runner and today’s runner.',
  },
  {
    id: 'arg-svabhavahetu-noncircularity',
    title: 'Dharmakīrti’s Defense of Svabhāva-hetu Against Begging the Question',
    subfield: 'dharmakirti-causal-realism',
    proponent: 'Dharmakīrti',
    sourceWork: 'Pramāṇavārttika Svārthānumāna 1–5; Nyāyabindu 2.13',
    premises: [
      'P1: In a *svabhāva-hetu* inference ("This is a tree because it is a śiṃśapā," or "Sound is impermanent because it is produced"), the reason H and target S share the exact same underlying real particular (*tādātmya*).',
      'P2: A realist critic charges that if H and S are identical in reality, proving S from H either commits *petitio principii* (repeating what is already known) or fails to justify moving from one to another.',
      'P3: Conceptual properties (*apohas*) differ in epistemic scope and linguistic convention even when anchored in one real particular: a listener can ascertain the narrower *apoha* ("śiṃśapā" / "produced") while mistakenly overlooking or doubting the broader *apoha* ("tree" / "impermanent").',
    ],
    bridgeRule: 'Ontological identity (*tādātmya*) combined with conceptual-exclusion asymmetry.',
    conclusion: 'Therefore, *svabhāva-hetu* yields genuine, non-circular epistemic discovery while resting on exceptionless ontological necessity.',
    steelmanVersion:
      'Just as knowing a shape is a square entails knowing it is a rectangle—yet a geometry novice who knows "square" might still learn something real upon being shown why every square satisfies the broader definition of rectangle—*svabhāva-hetu* connects conceptual exclusions without multiplying ontological entities.',
    classicObjection:
      'Nyāya objects: if "produced" and "impermanent" were literally identical, every synonym would be a valid *hetu*, and nobody could know "sound is produced" without already knowing "sound is impermanent."',
    counterReply:
      'Dharmakīrti replies: *tādātmya* is NOT mere synonymy! In "this is a tree because it is a śiṃśapā," the exclusions differ (*vṛkṣa* includes mango trees too; *śiṃśapā* does not). An opponent may grasp *kṛtakatva* (dependence on causes) while being deluded about *anityatva* (automatic momentary cessation)—the inference removes that conceptual blind spot (*samāropa*).',
    seminarDebateMove:
      'Distinguish *ontological non-difference* (*vastu-abheda*) from *conceptual/exclusionary difference* (*vyāvṛtti-bheda*): one real object, two conceptual maps.',
    teachingAnalogy:
      'Recognizing the Morning Star as Venus: one single planet (*tādātmya*), yet two distinct conceptual descriptions—so proving "that bright morning body is Venus" is informative rather than tautological!',
  },
  {
    id: 'arg-santanantarasiddhi-other-minds',
    title: 'Dharmakīrti’s Idealsm-Compatible Proof of Other Mindstreams',
    subfield: 'svasamvedana-idealism',
    proponent: 'Dharmakīrti',
    sourceWork: 'Santānāntarasiddhi (Proof of Other Mindstreams)',
    premises: [
      'P1: Within one’s own phenomenal experience, representations of purposeful speech and bodily action follow immediately upon one’s own conscious volition (*cetanā*).',
      'P2: One repeatedly experiences coherent, purposeful speech and bodily-action representations *not* preceded by one’s own conscious volition.',
      'P3: By *kārya-hetu* (and *anupalabdhi* of one’s own volition as cause), those unwilled intentional appearances require another volitional stream (*santānāntara*) as their indirect causal origin—whether external matter exists (Sautrāntika) or not (Yogācāra).',
    ],
    bridgeRule: 'Structural causal isomorphism (*kārya-hetu*) between Sautrāntika and Yogācāra inferential models.',
    conclusion: 'Therefore, Yogācāra *vijñaptimātra* idealism validly establishes other sentient mindstreams and escapes solipsism.',
    steelmanVersion:
      'Even a Sautrāntika realist never *directly perceives* another person’s mind—they only infer it from perceived speech/gesture! Since a Yogācārin has the exact same phenomenal speech/gesture appearances and the exact same causal asymmetry (willed vs. unwilled), both systems stand on equal epistemic footing.',
    classicObjection:
      'A Sautrāntika objects: in my system, real external bodies transmit sound waves; in your Yogācāra system, another mind directly causes mental impressions in mine without physical bodies—violating ordinary physical mediation!',
    counterReply:
      'Dharmakīrti replies: in Yogācāra, karmic and inter-stream causal conditioning (*adhipatipratyaya*) operates lawlike between mindstreams directly without needing clunky billiard-ball atoms as middlemen—and in both systems, you only ever infer the other mind via phenomenal appearances anyway.',
    seminarDebateMove:
      'Turn the tables on the realist: "Show me how *you* directly perceive your friend’s thoughts! You don’t—you infer them from phenomenal speech-cues, just as I do."',
    teachingAnalogy:
      'Hearing an unscripted voice answer you over a radio: you don’t need to see the physical radio tower wires to know another speaker is broadcasting—the coherent un-willed replies prove it.',
  },
  {
    id: 'arg-ratnakirti-apoha-synthesis',
    title: 'Jñānaśrīmitra & Ratnakīrti’s Proof of Anyāpohaviśiṣṭo Vidhiḥ',
    subfield: 'apoha-semantics',
    proponent: 'Jñānaśrīmitra & Ratnakīrti',
    sourceWork: 'Apohaprakaraṇa; Apohasiddhi',
    premises: [
      'P1: When hearing a general word like "cow," a listener immediately apprehends a positive phenomenal form (*ākāra*), refuting pure negation-first (*pratiṣedhavāda*) accounts.',
      'P2: Yet real external universals (*jāti*) fail spatial localization and causal efficacy, and sequential theories ("positive first, then exclude") render exclusion redundant or circular.',
      'P3: Phenomenal cognition routinely grasps positive features simultaneously qualified by contrast (*vyavaccheda*), as when seeing "white" already contrasts it with non-white.',
    ],
    bridgeRule: 'Simultaneous phenomenal-exclusion synthesis (*sahapratīti*) grounding linguistic reference without external universals.',
    conclusion: 'Therefore, words directly express a positive mental appearance simultaneously qualified by exclusion of others (*anyāpohaviśiṣṭo vidhiḥ*).',
    steelmanVersion:
      'Exclusion is not a clumsy second verbal step ("not a horse, not a tree..."); it is the intrinsic contrastive boundary built directly into the positive mental concept, which verbal negation merely makes explicit when challenged.',
    classicObjection:
      'Vācaspati Miśra & Udayana object: if exclusion is built into the positive mental image, why doesn’t a child hearing "cow" immediately think of all infinite non-cows like camels and comets?',
    counterReply:
      'Ratnakīrti replies: implicit exclusion (*paryudāsa-viśeṣaṇa*) does NOT require consciously enumerating every infinite non-cow! Just as perceiving "blue" fixes a determinate perceptual boundary incompatible with yellow without listing yellow, yellow’s exclusion is structurally embedded (*sāmarthyāt*) in blue’s determinacy.',
    seminarDebateMove:
      'Use the color-perception analogy: when you recognize a patch as red, you don’t mentally recite "not blue, not green, not purple"—yet your recognition already excludes them!',
    teachingAnalogy:
      'A carved cameo silhouette: the positive raised profile and the cut-away negative space are created simultaneously by one single chisel stroke.',
  },
  {
    id: 'arg-isvara-design-refutation',
    title: 'Dharmakīrti’s Refutation of the Nyāya Teleological Argument for Īśvara',
    subfield: 'dharmakirti-causal-realism',
    proponent: 'Dharmakīrti & Śāntarakṣita',
    sourceWork: 'PV Pramāṇasiddhi 10–28; Tattvasaṃgraha 46–93',
    premises: [
      'P1: Nyāya argues: "Mountains, trees, and bodies have an intelligent maker (Īśvara), because they possess arrangement of parts (*sanniveśa*), like a clay pot."',
      'P2: In valid *kārya-hetu*, we infer a potter from a pot only via *specific* artifact-shape (*sanniveśaviśeṣa*) previously observed to originate from human agency—whereas generic "arrangement of parts" is also found in anthills, crystals, and clouds without potters (*anaikāntika* / *viruddha*).',
      'P3: Furthermore, an eternal, bodiless, unchanging *Īśvara* violates *kramākramavirodha* and cannot initiate temporal creation without undergoing change.',
    ],
    bridgeRule: 'Equivocation exposure in *hetu* specification (*sanniveśa* vs. *sanniveśaviśeṣa*) plus *kramākrama* modal bar.',
    conclusion: 'Therefore, worldly complexity does not validly infer a permanent Creator God (*Īśvara*).',
    steelmanVersion:
      'Even if Nyāya weakens the *sādhya* to "some intelligent cause" rather than a human potter, inferring a *permanent, bodiless, omnipotent* creator contradicts every observed sapakṣa (where all intelligent makers are embodied, changing, finite agents working with tools!).',
    classicObjection:
      'Udayana (*Nyāyakusumāñjali*) objects: "arrangement of parts" (*kāryatva*) proves *some* intelligent agent (*kartṛ*) universally, and only one omniscient non-embodied *Īśvara* avoids needing another creator for his body.',
    counterReply:
      'Ratnakīrti (*Īśvarasādhanadūṣaṇa*) & Śāntarakṣita reply: stripping away embodiment, change, and tool-use strips away everything known in the *sapakṣa* (potter), leaving an unestablished contradiction (*viruddha*): an agent who acts without changing!',
    seminarDebateMove:
      'Ask the Nyāya theist: "In your own *sapakṣa* (human potters), every maker has a physical body and acts sequentially. Why does your *hetu* prove a bodiless, eternal maker—the exact opposite of your example?"',
    teachingAnalogy:
      'Arguing "because watches have intricate gears made by watchmakers, snowflakes with intricate symmetry must be carved by an infinite invisible watchmaker"—overstretching specific artifact-inference to natural self-organization.',
  },
  {
    id: 'arg-antarvyapti-universal-theses',
    title: 'Ratnākaraśānti & Ratnakīrti’s Defense of Antarvyāpti (Internal Concomitance)',
    subfield: 'late-navya-pramana',
    proponent: 'Ratnākaraśānti & Ratnakīrti',
    sourceWork: 'Antarvyāptisamarthana; Kṣaṇabhaṅgasiddhi',
    premises: [
      'P1: Traditional *bahirvyāpti* requires observing H and S together in an external homologue (*sapakṣa*) outside the disputed subject (*pakṣa*).',
      'P2: For genuinely universal philosophical theses—"All existents are momentary" or "All phenomena lack *svabhāva*"—nothing real remains outside the *pakṣa* to serve as an external *sapakṣa*.',
      'P3: When *vipakṣabādhakapramāṇa* proves that H cannot logically coexist with ¬S anywhere (even within the *pakṣa* itself), the concomitance H → S is fully ascertained internally (*antarvyāpti*).',
    ],
    bridgeRule: 'Modal exclusion of counter-cases (*vipakṣabādhaka*) replacing external sample enumeration.',
    conclusion: 'Therefore, universal inferences are formally valid via *antarvyāpti* without requiring an unincluded external *dṛṣṭānta*.',
    steelmanVersion:
      'Requiring an external example for universal theses is merely a pedagogical crutch for beginners (*mandabuddhi*); logically, once *tādātmya* or *vipakṣabādhaka* locks H to S everywhere, checking inside *pakṣa* suffices.',
    classicObjection:
      'Nyāya and early Buddhist *bahirvyāptivādins* object: without an external *dṛṣṭānta*, how do you prevent Cell 5 fallacies like "Sound is permanent because audible" (*asādhāraṇa*)?',
    counterReply:
      'Ratnākaraśānti replies: in Cell 5 ("audible → permanent"), there is ZERO *vipakṣabādhakapramāṇa* ruling out "audible & impermanent"! *Antarvyāpti* never licenses arbitrary *pakṣa*-only properties; it succeeds strictly where a modal reductio closes off the *vipakṣa*.',
    seminarDebateMove:
      'Draw the sharp line separating *asādhāraṇa* (arbitrary subject-only trait, no modal tie) from *antarvyāpti* (universal *pakṣa* backed by *vipakṣabādhaka*).',
    teachingAnalogy:
      'Proving "every integer divisible by 4 is even": you don’t need a non-integer outside the set of numbers to verify the rule—you prove it internally from the definition of divisibility!',
  },
  {
    id: 'arg-ekapratyavayavin-critique',
    title: 'Śāntarakṣita’s Ekānekaviyoga Syllogism Deconstructing Wholes & Atoms',
    subfield: 'late-navya-pramana',
    proponent: 'Śāntarakṣita & Kamalaśīla',
    sourceWork: 'Madhyamakālaṃkāra 1–63 & Pañjikā; Tattvasaṃgraha',
    premises: [
      'P1: Any putatively intrinsically real entity (*svabhāvavat*) must exist either as a genuine indivisible unity (*eka*) or as a genuine plurality of indivisible unities (*aneka*).',
      'P2: Putative wholes fail unity (varying parts, motion/covering contradictions); putative eternal atoms fail unity (six-directional spatial contact); putative variegated consciousness (*citrādvaita*) fails strict unity across distinct color-aspects; and without real ones, no real many can exist.',
      'P3: Therefore, all phenomena are devoid of both intrinsic unity and intrinsic plurality (*ekānekaviyoga*), a valid *svabhāva-hetu* (or *vyāpakānupalabdhi*) entailing emptiness of *svabhāva*.',
    ],
    bridgeRule: 'Exhaustive bivalent partition ("one or many") plus formal *svabhāva-hetu* entailment.',
    conclusion: 'Therefore, all phenomena asserted by Buddhist and non-Buddhist systems lack intrinsic essence (*niḥsvabhāva*).',
    steelmanVersion:
      'Śāntarakṣita does not reject conventional pots, atoms, or consciousness-episodes; he turns Dharmakīrti’s exact *trairūpya* logic into a diagnostic scalpel showing that *intrinsic* unity (*ekatva*) collapses under mereological analysis at every level.',
    classicObjection:
      'Prajñākaragupta & Ratnakīrti (*sākāravādins*) object: variegated consciousness (*citrādvaita*) DOES possess real indivisible unity—different phenomenal colors do not break awareness into spatial fragments!',
    counterReply:
      'Śāntarakṣita & Kamalaśīla reply: if blue and yellow within one awareness are genuinely distinct phenomenal realities (*sākāra* realism), one indivisible essence cannot simultaneously *be* blue and *be* non-blue without violating non-contradiction—forcing us upward from Yogācāra to Madhyamaka.',
    seminarDebateMove:
      'Notice how Śāntarakṣita accepts *sākāra* Yogācāra as a stepping-stone *against* external atoms, then uses *ekānekaviyoga* to step *past* Yogācāra into Madhyamaka!',
    teachingAnalogy:
      'Checking a forged dollar bill by verifying whether it is backed by gold ("one") or silver ("many"): when neither backing exists, the bill is purely conventional currency (*saṃvṛti*), yet still buys groceries conventionally.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'protocol-pratyaksa-vs-kalpana-filter',
    title: 'Perceptual Purity Filter: Isolating Pure Pratyakṣa from Hidden Kalpanā',
    subfield: 'svalaksana-samanyalaksana',
    purpose:
      'Determine whether any given cognitive episode qualifies as pure non-conceptual perception (*pratyakṣa*) under Dignāga (PS 1.3c) and Dharmakīrti (NB 1.4–5), or whether subtle conceptualization (*kalpanā*) or sensory error (*bhrānti*) has infiltrated.',
    steps: [
      {
        phase: '1. Verbal-Fitness Screen (NB 1.5)',
        operation:
          'Ask whether the cognition’s phenomenal appearance is *fit to be fused with a word or category* (*abhilāpasaṃsargayogya*)—even silently without spoken words, as in animal or infant recognition.',
        edgeCaseFailure:
          'Confusing pre-verbal animal categorization ("approaching the familiar bottle") with bare sensory acquaintance.',
      },
      {
        phase: '2. Fivefold Grammatical Audit (PS 1.3d)',
        operation:
          'Check for any trace of proper name (*nāman*), genus (*jāti*), quality (*guṇa*), action (*kriyā*), or substance (*dravya*) synthesis binding past and present moments.',
        edgeCaseFailure:
          'Assuming "That is Devadatta" is non-conceptual because it refers to one person—proper names still synthesize momentary *svalakṣaṇas*!',
      },
      {
        phase: '3. Non-Erroneousness Check (Abhrānta, NB 1.4)',
        operation:
          'Confirm that no organic defect (*timira* floaters, jaundice), motion illusion (moving trees from a boat), or hallucination distorts the raw sensory presentation.',
        edgeCaseFailure:
          'Accepting double-moon vision as valid *pratyakṣa* simply because it occurs prior to verbal naming (Dignāga vs. Dharmakīrti divergence).',
      },
    ],
    workedCase: {
      scenario:
        'A thirsty traveler gazes across a desert road, sees a shimmering blue flicker, and silently thinks "water ahead" before running toward it—only to find dry asphalt.',
      diagnosis:
        'Step 1–2: "Water ahead" fails *kalpanāpoḍha* immediately because it fuses a category ("water") onto the visual flash. Even the pre-verbal raw shimmer itself fails Step 3 (*abhrānta*) under Dharmakīrti if treated as a mirage-illusion of water, and fails *avisaṃvādakatva* because walking there yields zero *arthakriyā* (thirst-quenching).',
    },
    applyInDebateOrTeaching:
      'Run ordinary everyday sentences ("I saw my friend walking") through Steps 1–3 to shock students into realizing how little of ordinary "seeing" is pure Buddhist *pratyakṣa*.',
  },
  {
    id: 'protocol-svabhavapratibandha-audit',
    title: 'Induction & Hetu Classification Protocol (Svabhāva / Kārya / Anupalabdhi)',
    subfield: 'dharmakirti-causal-realism',
    purpose:
      'Classify any putatively necessary inference under Dharmakīrti’s three valid *hetu* tracks and expose hidden inductive fragility (*vyabhicāra*) in empirical generalizations.',
    steps: [
      {
        phase: '1. Polarity Check (Positive vs. Negative Thesis)',
        operation:
          'If the conclusion asserts a positive existence/property, proceed to Step 2; if it asserts an empirical absence ("no pot here"), proceed to Step 3 (*anupalabdhi*).',
        edgeCaseFailure:
          'Treating "no coldness because fire is felt" (*viruddhopalabdhi*) as positive rather than a sub-type of *anupalabdhi*.',
      },
      {
        phase: '2. Tādātmya vs. Tadutpatti Diagnostic',
        operation:
          'Ask: do H and S coexist simultaneously in the exact same particular (*tādātmya* → *svabhāva-hetu*, e.g., śiṃśapā → tree), OR is H a realized effect produced sequentially by prior S (*tadutpatti* → *kārya-hetu*, e.g., smoke → fire)?',
        edgeCaseFailure:
          'Attempting *kāraṇa-hetu* (cause → future effect, e.g. "there is fire, so smoke will appear") or accidental traits ("crow → black").',
      },
      {
        phase: '3. Perceptibility Check for Anupalabdhi (NB 2.12–16)',
        operation:
          'Verify *upalabdhilakṣaṇaprāpti*: if the absent entity *were* present right here, would normal senses perceive it under current lighting, distance, and attention?',
        edgeCaseFailure:
          '*Adṛśyānupalabdhi*: claiming "no ghosts, distant planets, or omniscient minds exist because I don’t see them right now."',
      },
    ],
    workedCase: {
      scenario:
        'A debater argues: (A) "All swans are white, so the swan behind this wall must be white," and (B) "There is no invisible microscopic virus on this cup because I don’t see one with my naked eyes."',
      diagnosis:
        'Claim (A) fails Step 2: being a swan neither entails whiteness by *tādātmya* (non-white swans violate no essence) nor arises from whiteness by *tadutpatti*—pure accidental correlation! Claim (B) fails Step 3: a microscopic virus is NOT *upalabdhilakṣaṇaprāpta* to the naked eye, so naked-eye *anupalabdhi* is totally invalid.',
    },
    applyInDebateOrTeaching:
      'Use modern examples (black swans, naked-eye microbes) to show Dharmakīrti’s 7th-century rules still catch real scientific and logical fallacies today.',
  },
  {
    id: 'protocol-apoha-deconstruction',
    title: 'Apoha Semantic Deconstruction & Realist-Universal Refutation Protocol',
    subfield: 'apoha-semantics',
    purpose:
      'Analyze any general term or predicative judgment without reifying Platonic/Nyāya universals, tracing its reference from causal particular through *anyāpohaviśiṣṭo vidhiḥ*.',
    steps: [
      {
        phase: '1. Audit the Putative Real Universal',
        operation:
          'Apply Dharmakīrti’s spatial/causal tests to the proposed essence (e.g., "cowness" or "humanity"): ask where it sat before birth, whether it resides wholly or partially in each member, and how an eternal thing acts.',
        edgeCaseFailure:
          'Letting a realist hide behind "omnipresent yet manifested"—ask what switches manifestation on without changing the eternal universal.',
      },
      {
        phase: '2. Identify the Shared Practical Efficacy (Ekārthakriyā)',
        operation:
          'Pinpoint what distinct particulars *do* similarly (milk-giving, fever-curing) that causes observers to form a unified conceptual judgment (*ekapratyavamarśa*).',
        edgeCaseFailure:
          'Leaving exclusion floating in bare negation without a causal-pragmatic anchor (Kumārila’s circularity trap).',
      },
      {
        phase: '3. Apply Ratnakīrti’s Simultaneous Qualification',
        operation:
          'Express the word’s immediate cognitive content as *anyāpohaviśiṣṭo vidhiḥ*: a positive mental reflection (*buddhyākāra*) intrinsically bounded by exclusion of non-members, projected onto real particulars via *adhyavasāya*.',
        edgeCaseFailure:
          'Splitting positive image and exclusion into two sequential psychological steps.',
      },
    ],
    workedCase: {
      scenario:
        'A philosopher insists: "You cannot call two completely different oak trees ‘trees’ unless a real eternal universal *Treeness* inheres in both."',
      diagnosis:
        'Step 1: If *Treeness* is eternal and partless, where was it before the acorn sprouted, and how does it enter the sapling without moving or splitting? Step 2: Distinct oaks share similar causal capacities (shade, wood, photosynthesis) producing a unified perceptual judgment. Step 3: The word "tree" evokes a positive schematic mental form *qualified simultaneously by excluding non-trees* (*anyāpohaviśiṣṭo vidhiḥ*), needing zero metaphysical *Treeness*.',
    },
    applyInDebateOrTeaching:
      'Excellent exercise for comparative philosophy classes: run "chair," "game" (Wittgenstein’s family resemblance), and "tree" through Steps 1–3.',
  },
  {
    id: 'protocol-idealism-sliding-scale-check',
    title: 'Sliding-Scale Diagnostic: Sautrāntika vs. Yogācāra vs. Madhyamaka Standpoint',
    subfield: 'svasamvedana-idealism',
    purpose:
      'Prevent exegetical confusion when reading Buddhist Pramāṇa texts by diagnosing which ontological tier—Sautrāntika externalism, Sākāra Yogācāra, Nirākāra Yogācāra, or Svātantrika Madhyamaka—an argument presupposes.',
    steps: [
      {
        phase: '1. Check Status of External Svalakṣaṇas',
        operation:
          'Does the passage speak of physical objects causing mental likenesses (*sārūpya*) at a distance? If yes, Sautrāntika provisional tier is active.',
        edgeCaseFailure:
          'Assuming Dharmakīrti permanently endorses naive physical atomism in *Nyāyabindu* 1.13.',
      },
      {
        phase: '2. Test for Svasaṃvedana & Sahopalambhaniyama',
        operation:
          'Does the text collapse object-appearance and awareness via *sahopalambhaniyama* or *Ālambanaparīkṣā* atom-critique? If yes, it has ascended to Yogācāra *vijñaptimātra*.',
        edgeCaseFailure:
          'Ignoring *Santānāntarasiddhi* and falsely charging the Yogācāra tier with solipsism.',
      },
      {
        phase: '3. Audit Ultimate Status of Ākāras & Unity',
        operation:
          'Ask: are variegated phenomenal forms (*ākāra*) defended as real non-dual awareness (*citrādvaita* = *Sākāra*), dismissed as false overlays (*alīkākāra* = *Nirākāra*), or deconstructed via *ekānekaviyoga* (*Madhyamaka*)?',
        edgeCaseFailure:
          'Conflating Ratnakīrti (*sākāra* Yogācāra) with Ratnākaraśānti (*nirākāra*) or Śāntarakṣita (*Yogācāra–Madhyamaka*).',
      },
    ],
    workedCase: {
      scenario:
        'A student reads NB 1.13 ("spatial proximity changes vividness of a svalakṣaṇa") and PVin 1.54 ("blue and blue-awareness are non-different"), concluding Dharmakīrti contradicted himself.',
      diagnosis:
        'Step 1: NB 1.13 operates on the Sautrāntika conventional-debate tier to contrast particulars with concepts. Step 2: PVin 1.54 ascends to the higher Yogācāra tier (explicitly flagged in PV Pratyakṣa 219) where even spatial proximity is analyzed within phenomenal *svasaṃvedana* consciousness—not contradiction, but a deliberate two-stage ascent.',
    },
    applyInDebateOrTeaching:
      'Hand out this 3-step diagnostic whenever assigning *Pramāṇavārttika* alongside *Nyāyabindu* and *Madhyamakālaṃkāra*.',
  },
];

export const addedWisdom: string[] = [
  'Strict *pramāṇavyavasthā* means perception and inference never fight over the same epistemic object: perception touches the raw particular, inference handles the conceptual map.',
  'Dignāga’s *kalpanāpoḍha* strips away words; Dharmakīrti’s *abhrānta* strips away broken lenses—both guard the gate of non-conceptual perception.',
  'The single word *bhūta* ("having become") in *pramāṇabhūta* separates Buddhist epistemology from eternal Vedas and unchanging creator gods.',
  'Even proper names like "Devadatta" are *kalpanā*, because naming freezes a torrent of momentary events into one fictitious enduring label.',
  'Remember Dharmakīrti’s word *yogya* ("fit for speech"): a silent infant or dog categorizing food already performs conceptual construction.',
  'Inference is a benign illusion (*avisaṃvādaka-bhrānti*): it mistakes an internal reflection for an external shared property, yet reliably delivers the goods.',
  'In *Hetucakraḍamaru*, only Cells 2 and 8 are valid; Cell 5 (*asādhāraṇa*) seduces novices because it has zero counterexamples—yet zero positive examples too!',
  'Public debate (*parārthānumāna*) fails instantly if your subject or reason is *anyatarāsiddha* (accepted only by your own school, rejected by your opponent).',
  'Dharmakīrti’s *Vādanyāya* elevated Indian debate from rhetorical gotchas (22 *nigrahasthānas*) to two pure standards: prove your thesis or accurately diagnose error.',
  'Causal inference travels backward from effect to cause (*kārya-hetu*), never deterministically forward from cause to effect—because conditions can always be blocked.',
  'Absence of perception proves non-existence ONLY when the target *would* be perceptible if present (*upalabdhilakṣaṇaprāpta*); darkness proves nothing absent.',
  'Dharmakīrti’s *pañcakāraṇī* discovered controlled agreement-and-difference testing over a millennium before John Stuart Mill.',
  'Any real "glue-entity" (*samavāya* or real relation) between A and B demands an infinite chain of secondary glues (*Sambandhaparīkṣā*).',
  'If an eternal soul or God acted sequentially, it would change from non-acting to acting; if simultaneously, everything would happen at t=0 (*kramākrama*).',
  'Destruction needs no hammer (*nirhetuka-vināśa*): every momentary dharma ceases spontaneously; the hammer merely causes potsherds to arise next.',
  'Kumārila’s attack cured *apoha* of naive negativism, culminating in Ratnakīrti’s simultaneous *anyāpohaviśiṣṭo vidhiḥ*—like a carved profile and its cut-away background.',
  'Pramāṇa logic is the sharpening stone of awakening: *śrutamayī* (hearing) and *cintāmayī* (logic) prepare the mind until *bhāvanāmayī* ignites into non-conceptual *yogipratyakṣa*.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-two-pramana',
    topic: 'Why Strictly Two Pramāṇas? (Pramāṇavyavasthā & Pramāṇabhūta)',
    subfield: 'two-pramana-dualism',
    noviceExplanation:
      'Think of knowledge like having only two tools in your workshop: direct raw video footage (*pratyakṣa*, before you put any words or captions on it) and symbol-based reasoning (*anumāna*). Whenever someone claims "reading a scripture" or "using an analogy" is a third kind of knowledge, Dignāga points out that hearing words and trusting a reliable author is just reasoning from trustworthy signs!',
    expertDefense:
      'Dignāga’s *pramāṇavyavasthā* (PS 1.2) derives epistemic minimalism directly from an exhaustive bipartite ontology of *prameyas* (*svalakṣaṇa* vs. *sāmānyalakṣaṇa*), rejecting Nyāya’s *pramāṇasaṃplava* while collapsing the Nyāya instrument–operation–result triad into cognition’s self-structuring *sārūpya* and *svasaṃvedana* (PS 1.8–10). Dharmakīrti reinforces this soteriologically via *pramāṇabhūta* (PV *Pramāṇasiddhi*) and *abhrānta* (NB 1.4).',
    socraticSequence: [
      'When you look at a campfire and say "That’s fire," which part was pure raw seeing and which part came from memory and language?',
      'If every word you hear from a trusted teacher requires judging whether the speaker is honest and accurate, is scripture an independent faculty or a special case of inference?',
      'Wait—if *pratyakṣa* sees the unique flame and *anumāna* infers "fire-in-general," do those two cognitions actually grasp the exact same object?',
    ],
    memorableAnalogy:
      'High-definition unedited sensor feed (*pratyakṣa*) versus symbolic map coordinates (*anumāna*): reading a weather report isn’t a third sense organ; it’s symbol-inference.',
    commonAudienceTrap:
      'Thinking Buddhist *pratyakṣa* means ordinary propositional recognition ("I see a cup") and forgetting Dignāga omitted *abhrānta* that Dharmakīrti later added.',
  },
  {
    id: 'script-svalaksana-samanya',
    topic: 'Unique Particulars vs. Constructed Universals (Svalakṣaṇa & Kalpanā)',
    subfield: 'svalaksana-samanyalaksana',
    noviceExplanation:
      'Step close to a real fireplace and you feel intense heat and see shifting sparks—every millisecond is brand new and unrepeatable (*svalakṣaṇa*). Now close your eyes and think of the word "fire": your concept stays flat and repeatable no matter how close you walk (*sāmānyalakṣaṇa*). Only the real particular burns wood; the word "fire" never boiled a drop of water!',
    expertDefense:
      'Dharmakīrti’s NB 1.12–17 characterizes *svalakṣaṇa* through proximity-varying vividness (*pratibhāsabheda*), uniqueness, ineffability, and *arthakriyāsāmarthya*. Meanwhile NB 1.5 refines Dignāga’s fivefold grammatical *kalpanā* into *abhilāpasaṃsargayogyapratibhāsā*—catching pre-verbal *vāsanā* categorization in infants and animals while explaining how inference acts as a "useful illusion" (*avisaṃvādaka-bhrānti*).',
    socraticSequence: [
      'Compare walking toward a campfire versus thinking harder about the concept "fire": which one gets hotter and brighter as you move?',
      'Does a newborn puppy categorize a milk-bowl without knowing any English or Sanskrit words? How does Dharmakīrti’s word *yogya* handle that?',
      'Even a proper name like "Socrates" picks out one person—why does Dignāga STILL classify proper names under conceptual *kalpanā*?',
    ],
    memorableAnalogy:
      'Real stars versus the constellation Orion: the stars are unique causal particulars (*svalakṣaṇas*), while the "hunter outline" uniting them exists only in conceptual *kalpanā*.',
    commonAudienceTrap:
      'Assuming proper names refer directly to *svalakṣaṇas* or confusing Dharmakīrti’s mental *sāmānyalakṣaṇa* with Abhidharma’s three marks of conditioned dharmas.',
  },
  {
    id: 'script-apoha-semantics',
    topic: 'Meaning Without Universals: The Evolution of Apoha',
    subfield: 'apoha-semantics',
    noviceExplanation:
      'Realists claim you can’t use the word "cow" unless a single invisible eternal "cowness" lives inside every cow. Dignāga replies: you don’t need a magical invisible cowness-ghost! Words work like fence lines—saying "cow" simply separates this group from non-cows (*anyāpoha*). Later Buddhist thinkers added that the word triggers a positive mental picture *built out of* that contrast.',
    expertDefense:
      'After Bhāmaha (*Kāvyālaṃkāra* 6.16–19) and Kumārila (*Ślokavārttika Apohavāda*) pressed circularity (*itaretarāśraya*) and positive-phenomenology objections against Dignāga’s PS 5, Dharmakīrti grounded *apoha* pre-linguistically in *ekārthakriyā* and *ekapratyavamarśa* (PV *Svārthānumāna* 73ff.), Śāntarakṣita split *pratibimba* / *paryudāsa* / *prasajya* (TS 1003ff.), and Jñānaśrīmitra–Ratnakīrti culminated in simultaneous *anyāpohaviśiṣṭo vidhiḥ*.',
    socraticSequence: [
      'If one indivisible eternal "cowness" lives completely in a cow in Mumbai AND a cow in Kyoto, where was it five minutes before a calf was born?',
      'When you hear "cow," do you mentally see a bare logical negation "not non-cow," or a positive cow-image? Why did Kumārila press this?',
      'When you see a bright white patch against black paper, do you first see white and later compute "not black"—or do both happen in one simultaneous contrast?',
    ],
    memorableAnalogy:
      'A cameo silhouette carved into stone: one single stroke creates the positive raised profile and the negative cut-away background together (*anyāpohaviśiṣṭo vidhiḥ*).',
    commonAudienceTrap:
      'Stopping at Dignāga’s early negative phrasing and assuming Buddhists deny that positive mental images occur in linguistic comprehension.',
  },
  {
    id: 'script-trairupya-hetucakra',
    topic: 'Trairūpya & The 9-Cell Wheel of Reasons (Hetucakraḍamaru)',
    subfield: 'trairupya-hetucakra',
    noviceExplanation:
      'To prove "there is fire on the hill because there is smoke," smoke must pass three tests: (1) smoke is actually on the hill, (2) smoke appears in at least some known fire-places (like a kitchen), and (3) smoke NEVER appears in any fireless place (like a lake). In Dignāga’s 3×3 grid, only Cells 2 and 8 pass all three tests!',
    expertDefense:
      'Dignāga’s *Hetucakraḍamaru* demonstrates the strict asymmetry of *trairūpya*: *anvaya* requires H in *some* (≥1) *sapakṣa*, whereas *vyatireka* requires H in *zero* *vipakṣa*—validating both Cell 2 (all sapakṣa, no vipakṣa) and Cell 8 (some sapakṣa, no vipakṣa, e.g., effort-born → impermanent) while exposing Cell 5 (*asādhāraṇa*, e.g. audibility) and Cells 4/6 (*viruddha*). Dharmakīrti further streamlines Nyāya’s 5-step syllogism into 2-step *sādharmya*/*vaidharmya* and cuts 22 *nigrahasthānas* to 2 in *Vādanyāya*.',
    socraticSequence: [
      'Why is "Sound is impermanent because it is effort-born" STILL valid even though lightning is impermanent without being effort-born?',
      'Why does "Sound is permanent because it is audible" fail even though ZERO impermanent things other than sound are audible?',
      'In a debate with a Naiyāyika, why does arguing "Ātman is impermanent because it exists" get you immediately disqualified for *āśrayāsiddha*?',
    ],
    memorableAnalogy:
      'Medical biomarker validation: valid if present in the patient, attested in at least some confirmed cases (doesn’t have to show up in every disease variant!), and ZERO false positives in healthy controls.',
    commonAudienceTrap:
      'Assuming Condition 2 (*sapakṣe sattvam*) requires the reason to occur in *all* sapakṣas, which falsely invalidates Cell 8.',
  },
  {
    id: 'script-dharmakirti-realism',
    topic: 'Solving Induction & Proving Momentariness via Arthakriyā',
    subfield: 'dharmakirti-causal-realism',
    noviceExplanation:
      'How do we know smoke won’t suddenly come from icebergs tomorrow? Dharmakīrti says mere counting ("I saw 100 fires") isn’t enough! Certainty comes only when two things are bound by shared nature (*tādātmya*, like oak → tree) or causal origin (*tadutpatti*, smoke ← fire). And the very same rule—only active changing things have real causal punch (*arthakriyā*)—proves eternal souls and gods can’t act!',
    expertDefense:
      'Dharmakīrti’s *svabhāvapratibandha* (PV *Svārthānumāna* 1–39, *Hetubindu*) exhaustively reduces valid inferential grounds to *svabhāva-hetu*, *kārya-hetu*, and *anupalabdhi-hetu* (verified by *pañcakāraṇī* and *upalabdhilakṣaṇaprāpti*), while *arthakriyāsāmarthya* (PV *Pratyakṣa* 3) combines with the *kramākrama* dilemma and *Sambandhaparīkṣā*’s anti-relation regress to prove radical momentariness (*kṣaṇabhaṅga*).',
    socraticSequence: [
      'Why can you validly infer fire from smoke (*kārya-hetu*), yet NOT infallibly infer future smoke just because there is fire (*kāraṇa-hetu*)?',
      'Suppose an unchanging eternal God or soul wants to create a universe at 2:00 PM instead of 1:00 PM—what changed at 2:00 PM?',
      'If I don’t see any invisible subatomic particles on my desk right now, does Dharmakīrti’s *anupalabdhi* allow me to infer they aren’t there? Why not?',
    ],
    memorableAnalogy:
      'A dry match in a drawer vs. striking it: if the match head remained 100% unchanged when struck, why would fire appear on the strike and not inside the box?',
    commonAudienceTrap:
      'Thinking Dharmakīrti’s *anupalabdhi* works for imperceptible objects or confusing *kārya-hetu* (effect → cause) with *kāraṇa-hetu* (cause → effect).',
  },
  {
    id: 'script-svasamvedana-idealism',
    topic: 'The Self-Illuminating Lamp: Svasaṃvedana & Sahopalambhaniyama',
    subfield: 'svasamvedana-idealism',
    noviceExplanation:
      'When you see blue, how do you know that you are seeing blue? Nyāya says you need a second thought looking at the first thought—but then wouldn’t you need a third thought looking at the second, forever? Dignāga and Dharmakīrti say awareness is like a lamp: it lights up the room AND lights up itself in one flash (*svasaṃvedana*). And since blue never appears without blue-awareness, Dharmakīrti concludes both are one non-dual mind-event!',
    expertDefense:
      'Dignāga (PS 1.8–12) and Dharmakīrti (PV *Pratyakṣa* 320–485; PVin 1.54) establish *svasaṃvedana* via *anavasthā* and episodic memory (*smṛti*), ascending along Dharmakīrti’s sliding scale from Sautrāntika externalism to Yogācāra *vijñaptimātra* via *sahopalambhaniyama* while answering solipsism in *Santānāntarasiddhi*. Yet this very doctrine sparks fierce attacks both from Nyāya (*anuvyavasāya*) and Prāsaṅgika Madhyamaka (Candrakīrti MA 6.72–78; Śāntideva BCA 9.17–26).',
    socraticSequence: [
      'If you remember not just "a blue sky" from yesterday, but "how it felt to see the blue sky," what does that imply about whether your awareness was aware of itself yesterday?',
      'Does "I can never experience a tree without experiencing it" prove the tree IS mental (*sahopalambhaniyama*), or only a limit on how we observe trees?',
      'If awareness shines like a self-luminous lamp, how do Candrakīrti and Śāntideva use a sword and a rat-bite (BCA 9.24) to fight back?',
    ],
    memorableAnalogy:
      'A glowing lamp vs. a surgical scalpel: a scalpel can’t cut itself, true—but a lamp doesn’t need a second flashlight pointed at its wick to become visible!',
    commonAudienceTrap:
      'Treating Dharmakīrti as a flat external realist (missing PVin 1.54) or assuming all Mahāyāna schools accept *svasaṃvedana* (Prāsaṅgikas reject it!).',
  },
  {
    id: 'script-late-navya-pramana',
    topic: 'The Peak of Indian Scholasticism: Ratnakīrti, Śāntarakṣita & Udayana',
    subfield: 'late-navya-pramana',
    noviceExplanation:
      'Buddhist epistemology did not end with Dharmakīrti in the 600s! For the next 500 years at universities like Vikramaśīla, logicians like Śāntarakṣita, Jñānaśrīmitra, and Ratnakīrti fought brilliant analytical duels with Hindu thinkers like Vācaspati Miśra and Udayana—inventing ways to prove "everything existent is momentary" without outside examples and reconciling Buddhist logic with Madhyamaka emptiness.',
    expertDefense:
      'The post-Dharmakīrti era forged four landmark innovations: (1) Dharmottara’s *grāhya/adhyavaseya* bridge; (2) Śāntarakṣita’s *ekānekaviyoga* converting Dharmakīrtian *svabhāva-hetu* into a vehicle for Madhyamaka; (3) the Vikramaśīla *sākāra* (*citrādvaita*) vs. *nirākāra* split; and (4) Jñānaśrīmitra–Ratnakīrti’s *sattvānumāna* (*yat sat tat kṣaṇikam*), *antarvyāpti*, and *vipakṣabādhakapramāṇa* facing Udayana’s *Ātmatattvaviveka* (*sahakārivāda*, *jātibādhakas*).',
    socraticSequence: [
      'If your thesis is "EVERYTHING existent is momentary," where could you possibly find an external example outside "everything existent"?',
      'How does Dharmottara explain how an inference about the universal "fire" guides your hand to boil tea over a unique momentary fire?',
      'Why does Śāntarakṣita agree with Dharmakīrti’s *svasaṃvedana* conventionally yet dismantle even variegated consciousness ultimately with *ekānekaviyoga*?',
    ],
    memorableAnalogy:
      'Trying to weigh the entire planet Earth: you can’t put Earth on a bathroom scale resting on another Earth—you have to deduce its mass from internal gravitational laws (*antarvyāpti*).',
    commonAudienceTrap:
      'Assuming Indian Buddhist philosophy stopped innovating after Dharmakīrti, missing Vikramaśīla’s golden age and its direct link to Tibetan *bsDus grwa* logic.',
  },
];
