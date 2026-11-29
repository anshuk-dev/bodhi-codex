import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'vt-chain-kriya-to-kalacakra',
    title: 'Fourfold Tantra Progression: External Purity to Non-Dual Time-Wheel',
    subfield: 'tantra-taxonomies',
    arcSummary:
      'Traces how ritual polarity between practitioner and deity dissolves step-by-step from *Kriyā* and *Caryā* through *Yoga* into *Anuttarayoga* (*Guhyasamāja*, *Cakrasaṃvara*, *Kālacakra*).',
    synthesisTakeaway:
      'The four classes measure the progressive collapse of dualistic deference—from bowing before an external Lord (*Kriyā*) to realizing one’s own subtle wind–mind as non-dual *Kālacakra* (*Anuttarayoga*).',
    linkedConceptIds: ['vt-fourfold-tantra-taxonomy', 'vt-kriya-carya-outer-tantras', 'vt-kalacakra-sadangayoga'],
    steps: [
      {
        stepNumber: 1,
        label: 'Kriyā Tantra: External Ablution & Sovereign Deity',
        thinkerOrText: 'Susiddhikara / Subāhuparipṛcchā',
        claim:
          'Emphasizes ritual purity, fasting, and viewing the deity above as sovereign lord while cultivating *paramārtha-dhyāna* emptiness.',
        transitionWhy:
          'Once ethical ritual stabilizes, relying solely on external hierarchy maintains an unnecessary subject–object distance.',
      },
      {
        stepNumber: 2,
        label: 'Caryā Tantra: Balanced Action & Inner Mind',
        thinkerOrText: 'Vairocanābhisaṃbodhi Sūtra',
        claim:
          'Equalizes outer *mudrā/mantra* with inner knowledge of one’s own mind (*bodhicitta*), relating to the deity as equal friend.',
        transitionWhy:
          'Recognizing mind as the true ground invites direct meditative fusion rather than friendly companionship.',
      },
      {
        stepNumber: 3,
        label: 'Yoga Tantra: Five Abhisaṃbodhis & Four Mudrās',
        thinkerOrText: 'Sarvatathāgatatattvasaṃgraha (STTS)',
        claim:
          'Invites the wisdom-being directly into the practitioner’s body–mind via *jaḥ hūṃ baṃ hoḥ* and the Five *Abhisaṃbodhis*, attaining *Vajradhātu* identity.',
        transitionWhy:
          'While *Yoga* Tantra achieves deity-identification, it does not yet systematize *caṇḍālī*, *avadhūtī*, or transmutation of fierce passions.',
      },
      {
        stepNumber: 4,
        label: 'Anuttarayoga Culmination: Father, Mother & Non-Dual Yogas',
        thinkerOrText: 'Guhyasamāja, Hevajra, Cakrasaṃvara, Kālacakra',
        claim:
          'Integrates *abhiṣeka* secrecy, subtle-body *nāḍī–prāṇa–bindu* mastery, *māyādeha*, and *akṣara-mahāsukha* into single-lifetime Buddhahood.',
        transitionWhy:
          'Completes the arc from external sacred ritual to total somatic-epistemic transformation.',
      },
    ],
  },
  {
    id: 'vt-chain-four-blisses-mechanics',
    title: 'Physiological and Phenomenological Arc of the Four Blisses',
    subfield: 'bliss-emptiness-yuganaddha',
    arcSummary:
      'Maps how *caṇḍālī* heat melts the crown *bodhicitta* drop, cascading down the four *cakras* and ascending back to realize *mahāsukha–śūnyatā*.',
    synthesisTakeaway:
      'Every step of bliss is paired with an exact *cakra* and anti-clinging safeguard (*vilakṣaṇa*), converting erotic potential into non-conceptual wisdom.',
    linkedConceptIds: ['vt-four-joys-and-moments', 'vt-vajra-body-cakras', 'vt-yuganaddha-bliss-emptiness'],
    steps: [
      {
        stepNumber: 1,
        label: 'Ignition at Nirmāṇacakra (Navel)',
        thinkerOrText: 'Hevajra Tantra I.i.31',
        claim:
          'Winds gather in *avadhūtī*, igniting *caṇḍālī* fire at the navel *cakra* and warming the central axis upward.',
        transitionWhy:
          'Upward heat reaches the crown reservoir of white *haṃ* *bodhicitta*, melting the drop.',
      },
      {
        stepNumber: 2,
        label: 'Crown to Throat: Ānanda & Paramānanda',
        thinkerOrText: 'Hevajra Tantra I.viii / II.iii',
        claim:
          'The melted drop descends from Crown (*Mahāsukhacakra*) to Throat (*Saṃbhogacakra*), generating initial Joy (*ānanda*) and Supreme Joy (*paramānanda*).',
        transitionWhy:
          'Descent continues deeper toward the heart seat of subtle consciousness.',
      },
      {
        stepNumber: 3,
        label: 'Heart to Navel/Secret Place: Viramānanda & Sahajānanda',
        thinkerOrText: 'Yogaratnamālā / Sekoddeśaṭīkā',
        claim:
          'At the threshold of cessation (*viramānanda*)—arrested completely without outward emission—markless Co-emergent Joy (*sahajānanda*) dawns.',
        transitionWhy:
          'Holding the drop without *kṣara* loss enables upward reversal (*pratiloma*) across the four *cakras*.',
      },
      {
        stepNumber: 4,
        label: 'Ascending Stabilization: Yuganaddha of Bliss and Emptiness',
        thinkerOrText: 'Kālacakra / Mother Tantra Commentaries',
        claim:
          'Rising back up the central channel, imperishable bliss (*akṣara-sukha*) serves as the ultra-subtle subjective gnosis directly realizing *śūnyatā*.',
        transitionWhy:
          'Resolves *kāmasukha* craving permanently into non-dual *Sahajakāya*.',
      },
    ],
  },
  {
    id: 'vt-chain-death-dissolution',
    title: 'Eightfold Subtle Dissolution: From Gross Elements to Clear Light',
    subfield: 'subtle-body-six-dharmas',
    arcSummary:
      'Traces the exact 8-stage neuro-energetic cascade shared by natural dying, deep Completion-Stage yoga (*Pañcakrama*), and deep sleep onset.',
    synthesisTakeaway:
      'By rehearsing the death-dissolution sequence daily in Completion meditation, the practitioner turns mortality’s blackout into luminous awakening.',
    linkedConceptIds: ['vt-eighty-prakrtis', 'vt-clear-light-exemplar-vs-meaning', 'vt-three-lights-and-death-parallel'],
    steps: [
      {
        stepNumber: 1,
        label: 'Coarse Elemental Collapse (Stages 1–4)',
        thinkerOrText: 'Pañcakrama Ch. 2 / Six Dharmas',
        claim:
          'Earth dissolves into Water (mirage sign), Water into Fire (smoke sign), Fire into Wind (firefly sparks), and Wind into Consciousness (steady butter-lamp).',
        transitionWhy:
          'Once coarse sensory winds withdraw completely, the subtle knots around the heart begin opening.',
      },
      {
        stepNumber: 2,
        label: 'Stage 5: Āloka (White Appearance)',
        thinkerOrText: 'Guhyasamāja Completion Commentaries',
        claim:
          'The white paternal drop descends from crown to heart, extinguishing 33 anger-linked *prakṛtis* amidst an autumn moonlit white radiance.',
        transitionWhy:
          'White *āloka* yields to the ascending red maternal essence.',
      },
      {
        stepNumber: 3,
        label: 'Stages 6–7: Ālokābhāsa (Red Increase) & Ālokopalabdhi (Black Near-Attainment)',
        thinkerOrText: 'Pañcakrama Ch. 2',
        claim:
          'Red *ālokābhāsa* ceases 40 desire-currents in copper sunlight; both drops meet at the heart in pitch-black *ālokopalabdhi*, extinguishing the final 7 delusion-currents.',
        transitionWhy:
          'As the final darkness clears like pre-dawn sky, all dualistic winds cease completely.',
      },
      {
        stepNumber: 4,
        label: 'Stage 8: Prabhāsvara (Clear Light)',
        thinkerOrText: 'Pañcakrama Ch. 2 & 4',
        claim:
          'The primordial, non-conceptual Clear Light mind shines unimpeded—serving either as unconscious blackout for untrained beings or direct *Dharmakāya* liberation for the yogin.',
        transitionWhy:
          'From Clear Light, the yogin can manifest *śuddha-māyādeha* rather than drifting into *bardo* rebirth.',
      },
    ],
  },
  {
    id: 'vt-chain-panchakrama-path',
    title: 'The Five Stages (Pañcakrama) from Mantra-Breath to Yuganaddha',
    subfield: 'utpatti-sampanna-krama',
    arcSummary:
      'Follows Ārya Nāgārjuna’s *Pañcakrama* blueprint turning *Guhyasamāja* Completion Stage into a rigorous five-step science of enlightenment.',
    synthesisTakeaway:
      '*Pañcakrama* demonstrates that *Anuttarayoga* Completion Stage is not ecstatic chaos, but a tightly ordered progression linking breath (*prāṇa*), mind (*citta*), subtle form (*māyādeha*), and ultimate truth (*prabhāsvara*).',
    linkedConceptIds: ['vt-panchakrama-overview', 'vt-bija-mantra-nada', 'vt-mayadeha-illusory-body', 'vt-rainbow-body-and-yuganaddha'],
    steps: [
      {
        stepNumber: 1,
        label: 'Stage 1: Vajrajāpa (Speech / Wind Isolation)',
        thinkerOrText: 'Pañcakrama Ch. 1',
        claim:
          'Harmonizes inhalation (*oṃ*), retention (*āḥ*), and exhalation (*hūṃ*) at the heart drop until winds cease moving through side channels.',
        transitionWhy:
          'Stabilizing wind in the central axis automatically calms coarse conceptual chatter.',
      },
      {
        stepNumber: 2,
        label: 'Stage 2: Mind Isolation & Exemplar Clear Light',
        thinkerOrText: 'Pañcakrama Ch. 2',
        claim:
          'Dissolves all 80 indicative conceptions (*prakṛtis*) through the Three Lights into Exemplar Clear Light.',
        transitionWhy:
          'From that pure subtle wind–mind ground, the yogin forges a non-flesh vehicle of compassionate appearance.',
      },
      {
        stepNumber: 3,
        label: 'Stage 3: Svādhiṣṭhāna (Impure Illusory Body)',
        thinkerOrText: 'Pañcakrama Ch. 3',
        claim:
          'Rises in reverse order out of Exemplar Clear Light as a luminous five-colored wind-body (*aśuddha-māyādeha*) mirroring the deity’s form.',
        transitionWhy:
          'Though ethereal, this illusory body still awaits eradication of innate obscurations by Ultimate Clear Light.',
      },
      {
        stepNumber: 4,
        label: 'Stage 4: Abhisaṃbodhi (Ultimate Meaning Clear Light)',
        thinkerOrText: 'Pañcakrama Ch. 4',
        claim:
          'Re-dissolves the Impure Illusory Body into non-conceptual direct realization of emptiness (*artha-prabhāsvara*), severing cognitive/afflictive obscurations.',
        transitionWhy:
          'Purified Clear Light now fuses permanently with the re-arising Pure Illusory Body.',
      },
      {
        stepNumber: 5,
        label: 'Stage 5: Yuganaddha (Irreversible Union-in-Pair)',
        thinkerOrText: 'Pañcakrama Ch. 5',
        claim:
          'Unites Pure Illusory Body (*Rūpakāya*) and Ultimate Clear Light (*Dharmakāya*) without alternation into complete Buddhahood.',
        transitionWhy:
          'Culmination of the Father Tantra path.',
      },
    ],
  },
  {
    id: 'vt-chain-hermeneutics-decoding',
    title: 'Candrakīrti’s Decoding Pipeline: From Scandalous Text to Kolika Meaning',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    arcSummary:
      'Illustrates step-by-step how *Pradīpoddyotana* filters an apparently antinomian *Guhyasamāja* command through *Ṣaṭkoṭi* and the Four Exegetical Modes.',
    synthesisTakeaway:
      'What shocks naive literalists on the surface turns out to be a multi-layered technical map of psychological, energetic, and ultimate non-dual transformation.',
    linkedConceptIds: ['vt-sandhabhasa-hermeneutics', 'vt-six-parameters-satkoti', 'vt-four-modes-exegesis'],
    steps: [
      {
        stepNumber: 1,
        label: 'Akṣara (Surface Lexical Check & Ṣaṭkoṭi Flag)',
        thinkerOrText: 'Guhyasamāja Ch. 18 / Pradīpoddyotana',
        claim:
          'Identifies a provocative command (e.g., "slay living beings" or "consume the five fleshes") and flags it via *ṣaṭkoṭi* as *sandhāya* (intentional) and *na-yathāruta* (non-literal).',
        transitionWhy:
          'Prevents literal ethical harm (*hiṃsā*) while preserving the verse’s legitimate soteriological intent.',
      },
      {
        stepNumber: 2,
        label: 'Samasta (Shared Mahāyāna / Generation Level)',
        thinkerOrText: 'Pradīpoddyotana Four Modes',
        claim:
          'Decodes "slaying beings" as severing dualistic karmic rebirth-habits through emptiness and transforming the Five Aggregates into the Five Buddhas.',
        transitionWhy:
          'Deepens outer ethical alignment into inner subtle-body praxis.',
      },
      {
        stepNumber: 3,
        label: 'Garbha (Hidden Subtle-Body Physiology)',
        thinkerOrText: 'Pradīpoddyotana / Pañcakrama',
        claim:
          'Maps the forbidden terms onto gathering lateral *lalanā/rasanā* winds into *avadhūtī* and dissolving the 80 *prakṛtis* through the Three Lights.',
        transitionWhy:
          'Points finally beyond even subtle-body mechanics to ultimate non-duality.',
      },
      {
        stepNumber: 4,
        label: 'Kolika (Ultimate Non-Dual Yuganaddha)',
        thinkerOrText: 'Pradīpoddyotana Four Modes',
        claim:
          'Reveals the ultimate meaning: cutting the root of subject–object ignorance in Clear Light *Yuganaddha*, liberating beings effortlessly.',
        transitionWhy:
          'Harmonizes fierce tantric rhetoric completely with Mahāyāna compassion.',
      },
    ],
  },
  {
    id: 'vt-chain-tantric-epistemology',
    title: 'Late Indian Philosophical Debates: Ratnākaraśānti vs. Maitrīpa vs. Prāsaṅgikas',
    subfield: 'paramita-to-mantranaya',
    arcSummary:
      'Charts the 11th-century Indian Vikramaśīla–Nālandā debate over whether *Hevajra* and *Mahāsukha* rest on *Nirākāra* Yogācāra luminosity or *Apratiṣṭhāna* Madhyamaka emptiness.',
    synthesisTakeaway:
      'Tantra was deeply embedded in India’s highest scholastic philosophy; commentators fought vigorously over whether blissful self-luminosity is an ultimate *prakāśa*-essence or utterly empty of *svabhāva*.',
    linkedConceptIds: ['vt-ratnakarasanti-tantric-yogacara', 'vt-maitripa-apratisthana', 'vt-two-candrakirtis'],
    steps: [
      {
        stepNumber: 1,
        label: 'Sākāra vs. Nirākāra Yogācāra Split at Vikramaśīla',
        thinkerOrText: 'Jñānaśrīmitra vs. Ratnākaraśānti (11th c.)',
        claim:
          'Jñānaśrīmitra argues phenomenal aspects (*ākāra*) are real parts of consciousness; Ratnākaraśānti (*Alīkākāra*) counters that appearances are false while aspectless luminous awareness (*prakāśamātra*) is ultimately real.',
        transitionWhy:
          'Ratnākaraśānti carries this *Nirākāra* ontology directly into his celebrated *Hevajra* commentary (*Muktāvalī*).',
        },
      {
        stepNumber: 2,
        label: 'Ratnākaraśānti’s Tantric Yogācāra Synthesis',
        thinkerOrText: 'Muktāvalī on Hevajra',
        claim:
          'Defines *sahaja-mahāsukha* as self-cognizing (*svasaṃvedana*), aspectless luminous consciousness free of false subject–object duality.',
        transitionWhy:
          'Mādhyamika tantric masters object that reifying even luminous awareness (*prakāśa*) as *svabhāva* violates *MMK* emptiness.',
      },
      {
        stepNumber: 3,
        label: 'Maitrīpa’s Apratiṣṭhāna Madhyamaka Counter-Synthesis',
        thinkerOrText: 'Maitrīpa, Tattvaratnāvalī & Amanasikārādhāra',
        claim:
          'Ranks *Apratiṣṭhāna* ("non-abiding") Madhyamaka above *Alīkākāra* Yogācāra, arguing *amanasikāra* and *mahāmudrā* rest on complete absence of *svabhāva* even in luminous awareness.',
        transitionWhy:
          'Prepares the ground for later Tibetan Prāsaṅgika-tantric synthesis.',
      },
      {
        stepNumber: 4,
        label: 'Tibetan Scholastic Reception (Rangtong vs. Shentong Echoes)',
        thinkerOrText: 'Tsongkhapa vs. Dolpopa / Śākya Chokden',
        claim:
          'Gelug Prāsaṅgikas reject *svasaṃvedana* and align *Anuttarayoga* strictly with Candrakīrti, while Shentong thinkers preserve Ratnākaraśānti-style luminous *buddhadhātu* resonances.',
        transitionWhy:
          'Connects 11th-century Indian Vikramaśīla debates directly to Tibetan *Rangtong–Shentong* controversies.',
      },
    ],
  },
  {
    id: 'vt-chain-kagyupa-mahamudra',
    title: 'Lineage Transmission of Essence Mahāmudrā: From Saraha to Gampopa',
    subfield: 'mahasiddha-sahajayana',
    arcSummary:
      'Follows the living transmission of *Mahāmudrā* from Indian *dohās* and *amanasikāra* treatises across the Himalayas into Tibetan *Four Yogas* pedagogy and the *Sūtra-Mahāmudrā* debate.',
    synthesisTakeaway:
      'Through Tilopa, Nāropa, Maitrīpa, Marpa, Milarepa, and Gampopa, wild *siddha* spontaneity evolved into a disciplined four-yoga path without losing its uncontrived *sahaja* core.',
    linkedConceptIds: ['vt-sahaja-mahamudra', 'vt-gangamahamudra-tilopa', 'vt-four-yogas-mahamudra', 'vt-sutra-vs-tantra-mahamudra'],
    steps: [
      {
        stepNumber: 1,
        label: 'Saraha & Tilopa: Uncontrived Sahaja Pointers',
        thinkerOrText: 'Saraha’s Dohākoṣa; Tilopa’s Gaṅgāmāhāmudrā',
        claim:
          'Points directly to mind’s unfabricated space-like nature by cutting conceptual pursuit (*Six Words of Advice*).',
        transitionWhy:
          'Oral *siddha* pointers needed philosophical defense against accusations of mindless stupor.',
      },
      {
        stepNumber: 2,
        label: 'Nāropa & Maitrīpa: Dual Stream of Six Dharmas and Amanasikāra',
        thinkerOrText: 'Nāropa (Ṣaḍdharma) & Maitrīpa (Amanasikārādhāra)',
        claim:
          'Nāropa systematizes subtle-body Completion yogas (*gtum mo*, *māyādeha*); Maitrīpa defends *amanasikāra* as luminous Madhyamaka gnosis.',
        transitionWhy:
          'Marpa the Translator receives both Nāropa’s Tantric Completion stream and Maitrīpa’s Essence *Mahāmudrā* stream.',
      },
      {
        stepNumber: 3,
        label: 'Milarepa & Gampopa: Integration with Monastic Lamrim',
        thinkerOrText: 'Milarepa; Gampopa’s Jewel Ornament & Sūtra-Mahāmudrā',
        claim:
          'Milarepa embodies single-lifetime hermitage realization via *gtum mo* and *Mahāmudrā*; his monastic disciple Gampopa fuses Kadampa gradual ethics with direct *Sūtra-Mahāmudrā* pointing-out.',
        transitionWhy:
          'Teaching *Mahāmudrā* outside *Anuttarayoga* *abhiṣeka* triggers Sakya Paṇḍita’s famous critique.',
      },
      {
        stepNumber: 4,
        label: 'Four Yogas Systematization & Dakpo Kagyü Defense',
        thinkerOrText: 'Phagmodrupa; Dakpo Tashi Namgyal',
        claim:
          'Maps *One-Pointedness → Simplicity → One Taste → Non-Meditation*, proving Essence *Mahāmudrā* harmonizes Maitrīpa’s *Sūtra* approach with Tantric Six Dharmas.',
        transitionWhy:
          'Establishes one of Tibet’s enduring contemplative syntheses.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'vt-arg-phalayana-no-ego-inflation',
    title: 'The Emptiness-Dissolution Defense of Deity Yoga Against Ego-Inflation',
    proponent: 'Guhyasamāja Exegetes & Tsongkhapa',
    sourceWork: 'Sngags rim chen mo; Sādhanamālā',
    subfield: 'utpatti-sampanna-krama',
    premises: [
      'P1: Ordinary neurotic ego-grasping (*satkāyadṛṣṭi* / *ahaṃkāra*) arises from taking the fragile, conditioned aggregates as an intrinsically existent, solid "I" (*svabhāva*).',
      'P2: Authentic *Devatāyoga* mandates dissolving ordinary self, aggregates, and environment completely into emptiness (*śūnyatājñāna*) prior to generating the deity.',
      'P3: The ensuing divine pride (*devatā-ahaṃkāra*) identifies *only* with an empty, illusion-like (*māyopama*) awakened mandala dedicated to liberating all beings—never with one’s unexamined ordinary ego.',
    ],
    bridgeRule:
      'A psychological identification that begins by negating *svabhāva* in emptiness and takes compassionate empty appearance as its referent systematically *undermines* rather than reinforces intrinsic ego-clinging.',
    conclusion:
      'Therefore, genuine *Devatāyoga* is the antithesis of narcissistic self-deification and external theism alike.',
    steelmanVersion:
      'Since human cognition cannot drop self-models overnight by pure negation alone, replacing an afflicted, shame-or-pride-ridden ego model with a lucid, empty, compassionate buddha-model acts as a transitional cognitive solvent.',
    classicObjection:
      'Critics (both early Buddhist and modern psychologists) object that telling an unawakened beginner "I am Vajradhara/Heruka" risks spiritual bypassing and grandiose narcissism.',
    counterReply:
      'That danger occurs *precisely* when practitioners skip the preliminary *bodhicitta*, *samaya*, and *śūnyatā* dissolution requirements. Properly practiced, the contrast between one’s fleeting empty deity-image and actual compassionate responsibility humbles neurotic arrogance.',
    seminarDebateMove:
      'Ask the critic: "Notice how every *sādhana* ends by dissolving the deity back into emptiness too—could a megalomaniacal ego tolerate dissolving its throne into *śūnyatā* at both the beginning and end of every session?"',
    teachingAnalogy:
      'A stage actor playing a wise physician in a play knows the costume is cardboard (*śūnyatā*), yet wearing it breaks their habitual shyness and trains compassionate bedside poise.',
  },
  {
    id: 'vt-arg-mahasukha-not-hedonism',
    title: 'The Non-Emission (Akṣara) Argument Separating Mahāsukha from Hedonism',
    proponent: 'Puṇḍarīka & Kālacakra Exegetes',
    sourceWork: 'Vimalaprabhā on Kālacakra Ch. 4–5; Hevajra II.iii',
    subfield: 'bliss-emptiness-yuganaddha',
    premises: [
      'P1: Ordinary sensory pleasure (*kāmasukha*) operates through craving (*tṛṣṇā*) for external sense-objects, agitation of *prāṇa* in side channels, and fleeting emission/loss (*kṣara*), leaving dissatisfaction in its wake.',
      'P2: *Mahāsukha* in *Anuttarayoga* Tantra requires drawing winds into the central *avadhūtī*, complete retention (*akṣara*), and dissolution of conceptual grasping (*vikalpa*) into emptiness.',
      'P3: As soon as grasping or emission (*kṣara*) occurs, the subtle channel-condition of *mahāsukha* collapses immediately back into ordinary *saṃsāric* sensation.',
    ],
    bridgeRule:
      'Two phenomena that have opposite causal mechanisms (*vikalpa*-dispersion vs. *avadhūtī*-dissolution), opposite physiological signatures (*kṣara* vs. *akṣara*), and opposite cognitive fruits (craving vs. non-conceptual *śūnyatā*) cannot belong to the same soteriological category.',
    conclusion:
      'Therefore, equating tantric *mahāsukha* with sanctified sexual hedonism commits a fundamental category error.',
    steelmanVersion:
      'Even in external *karmamudrā*, the physical union is strictly a subtle-wind catalyst governed by total non-emission and emptiness realization—making it far *harder* and more ascetic in discipline than ordinary romance.',
    classicObjection:
      'Skeptics argue that using erotic metaphors and consort rituals inevitably collapses into ordinary desire for most human beings, regardless of ideal theory.',
    counterReply:
      'Precisely for that reason, Indian and Tibetan traditions (*Bodhipathapradīpa*, *Vimalaprabhā*, *Sngags rim*) restrict *karmamudrā* exclusively to rare adepts with proven subtle-wind control, recommending *jñānamudrā* and *caṇḍālī* for the vast majority.',
    seminarDebateMove:
      'Point out the irony: modern pop-tantra seeks maximum climax (*kṣara*), whereas *Kālacakra* literally calls that failure and defines enlightenment as *a-kṣara* (non-emission)!',
    teachingAnalogy:
      'Water rushing out through a burst dam is *kāmasukha*; holding the reservoir calmly inside a turbine to light an entire city is *akṣara-mahāsukha*.',
  },
  {
    id: 'vt-arg-amanasikara-not-stupor',
    title: 'Maitrīpa’s Linguistic & Epistemic Defense of Amanasikāra Against Quietist Stupor',
    proponent: 'Maitrīpa (Advayavajra)',
    sourceWork: 'Amanasikārādhāra (in Advayavajrasaṃgraha)',
    subfield: 'mahasiddha-sahajayana',
    premises: [
      'P1: Opponents charge that *a-manasikāra* ("non-mentation") implies total suppression of cognition (*acittikā*), reducing meditation to dull unconsciousness like stone or deep sleep.',
      'P2: In Sanskrit tantric grammar and *Mahāmudrā* usage, the syllable *A* (*akāra*) signifies unarisen self-luminosity (*svādhiṣṭhāna* / *prabhāsvara*)—the primordial nature of all phenomena.',
      'P3: Thus *a-manasikāra* means attending/resting within non-arisen luminous awareness (*a-*) free of dualistic conceptual grasping (*manasikāra*), retaining sharp non-conceptual clarity.',
    ],
    bridgeRule:
      'A state characterized by unobstructed luminous knowing (*prakāśa*) and freedom from dullness (*stīna-middha*) cannot be identical to cognitive stupor (*acittatā*).',
    conclusion:
      'Therefore, Maitrīpa’s *amanasikāra* represents non-conceptual Madhyamaka–*Mahāmudrā* insight (*nirvikalpa-jñāna*), not anti-cognitive blankness.',
    steelmanVersion:
      'While Kamalaśīla rightly warned against Heshang Moheyan’s mere suppression of all mental activity without analytical discernment, Maitrīpa’s *amanasikāra* presupposes Madhyamaka *niḥsvabhāvatā* and preserves vivid *svasaṃvedana*-like clarity without conceptual fabrication.',
    classicObjection:
      'Tibetan critics (including Sakya Paṇḍita and early Gelug polemicists) asked: in practice, how does a beginner distinguish *amanasikāra* from blank *śamatha* dullness (*lung ma bstan*)?',
    counterReply:
      'Kagyü *Mahāmudrā* manuals (*Moonbeams of Mahāmudrā*) give an explicit phenomenological test: blankness feels heavy, foggy, and unobservant (*rmugs pa*), whereas *amanasikāra* is crystal-clear, vibrant, and instantly recognizes any arising thought as empty luminosity.',
    seminarDebateMove:
      'Contrast two negations: *not thinking* because your brain is asleep vs. *not fabricating* because you see every thought clearly as sky-like emptiness.',
    teachingAnalogy:
      'A blindfolded room (*acitta* stupor) vs. a clear noon sky where clouds simply aren’t grabbed (*amanasikāra*).',
  },
  {
    id: 'vt-arg-klesa-fuel-vs-suppression',
    title: 'The Energetic Re-Channeling Argument for Kleśa Transformation',
    proponent: 'Hevajra & Mother Tantra Tradition',
    sourceWork: 'Hevajra Tantra II.ii.51; Saraha’s Dohākoṣa',
    subfield: 'bliss-emptiness-yuganaddha',
    premises: [
      'P1: Intense *kleśas*—especially desire (*rāga*)—mobilize extraordinarily concentrated mental focus and subtle *prāṇa* currents.',
      'P2: Suppressing or fleeing desire leaves that energetic potential frozen or repressed, requiring vast eons of gradual detachment to purify subtle *vāsanās*.',
      'P3: By stripping desire of its external grasping-object via emptiness and redirecting its intense *prāṇa* inward into *avadhūtī*, the yogin converts the fuel of *saṃsāra* into the high-energy vehicle of non-dual bliss.',
    ],
    bridgeRule:
      'Where a potent psychophysical energy can be detached from ignorant reification (*avidyā*) and harnessed as a non-conceptual epistemic medium, transmutation accomplishes in one lifetime what pure avoidance takes eons to approach.',
    conclusion:
      'Therefore, tantric *kleśa*-transformation offers a coherent, accelerated soteriology without endorsing *saṃsāric* indulgence.',
    steelmanVersion:
      'Vajrayāna agrees with Śrāvakayāna that *avidyā* (reifying ignorance) must be eradicated 100%; it disagrees only over whether the raw vital *prāṇa* currently hijacked by desire must be starved or hijacked back for wisdom.',
    classicObjection:
      'Early Buddhist Abhidharma objects that *rāga* is inherently unwholesome (*akusala-mūla*) by definition—how can an unwholesome root become wholesome?',
    counterReply:
      '*Rāga* as *craving-for-intrinsic-object* is never retained; what is harnessed is the non-dual energetic intensity (*prāṇa* + vivid feeling-tone *vedanā*) once the ignorant grasping (*avidyā*) is severed by emptiness.',
    seminarDebateMove:
      'Ask the Abhidharmika: "Is the raw electrical charge in *vedanā* evil in itself, or only when coupled with *tṛṣṇā* and *svabhāva*-grasping?"',
    teachingAnalogy:
      'A raging mountain river destroys villages when unchanneled (*saṃsāra*); diverted through a hydroelectric dam (*avadhūtī*), the exact same torrent lights up an entire valley (*mahāsukha*).',
  },
  {
    id: 'vt-arg-satya-in-tantra-yogacara-vs-madhyamaka',
    title: 'Ratnākaraśānti vs. Madhyamaka on Ultimate Reality in Hevajra',
    proponent: 'Ratnākaraśānti vs. Candrakīrti / Maitrīpa',
    sourceWork: 'Muktāvalī vs. Pradīpoddyotana / Tattvaratnāvalī',
    subfield: 'paramita-to-mantranaya',
    premises: [
      'P1 (Ratnākaraśānti): For *mahāsukha* and *prabhāsvara* to function as genuine non-dual liberation after false dualities (*alīkākāra*) vanish, an aspectless, self-luminous conscious reality (*prakāśamātra*) must ultimately exist (*pariniṣpanna*).',
      'P2 (Madhyamaka Counter): Any entity—even aspectless luminosity—posited as ultimately real and independent (*svabhāvasiddha*) violates dependent origination (*MMK* 24.18) and re-introduces subtle *svabhāva*.',
      'P3 (Madhyamaka Synthesis): *Prabhāsvara* and *mahāsukha* are indeed the subtlest conventional/experiential gnosis realizing emptiness, yet they too are empty of intrinsic nature (*śūnyatāśūnyatā*).',
    ],
    bridgeRule:
      'Under Nāgārjuna’s criterion (*MMK* 15.2), nothing that functions causally or realizes dependent origination can possess *svabhāva*—not even Clear Light.',
    conclusion:
      'While Ratnākaraśānti powerfully preserves the phenomenological immediacy of luminous bliss (*prakāśa*), Madhyamaka’s non-abiding (*apratiṣṭhāna*) reading prevents Clear Light from solidifying into a Buddhist *Brahman*.',
    steelmanVersion:
      'Ratnākaraśānti himself rejects *ātman* and external *Īśvara*, insisting *prakāśamātra* is non-dual and momentary/free of conceptual essence—bringing his *Alīkākāra* Yogācāra remarkably close to later Tibetan *Shentong* views.',
    classicObjection:
      'Yogācāra Tāntrikas reply to Mādhyamikas: "If even Clear Light bliss lacks all ultimate existence, what remains at Buddhahood besides bare conceptual nihilism?"',
    counterReply:
      'Absence of *svabhāva* is never bare nothingness (*abhāva*); conventional radiant Clear Light and compassionate *Rūpakāya* function unimpededly precisely *because* they are empty of rigid essence.',
    seminarDebateMove:
      'Map this debate directly onto Tibetan *Rangtong* vs. *Shentong*—showing students that Tibet’s deepest metaphysical divide already erupted in 11th-century Sanskrit *Hevajra* commentaries!',
    teachingAnalogy:
      'Does a crystal palace need solid intrinsic stone (*prakāśa*-essence) to stay standing, or does its rainbow-like interdependence (*śūnyatā*) let it shine unobstructed?',
  },
  {
    id: 'vt-arg-sutra-vs-tantra-mahamudra-debate',
    title: 'Sakya Paṇḍita vs. Dakpo Kagyü on Sūtra-Mahāmudrā Legitimacy',
    proponent: 'Sakya Paṇḍita vs. 8th Karmapa & Dakpo Tashi Namgyal',
    sourceWork: 'Sdom gsum rab dbye vs. Moonbeams of Mahāmudrā',
    subfield: 'mahasiddha-sahajayana',
    premises: [
      'P1 (Sakya Paṇḍita): In Indian Tantras (*Hevajra*, *Kālacakra*, *Sekoddeśa*), *Mahāmudrā* explicitly denotes the non-dual bliss–emptiness gnosis catalyzed by the third and fourth *Anuttarayoga* *abhiṣekas* and subtle-body yogas.',
      'P2 (Sakya Paṇḍita): Therefore, Gampopa’s *Sūtra-Mahāmudrā*—claiming to point out *Mahāmudrā* directly without tantric empowerment—misapplies a tantric title to non-tantric *śamatha*/Madhyamaka (or Chan-like simultaneousness).',
      'P3 (Kagyü Rebuttal): Indian *Mahāsiddha* treatises (specifically Maitrīpa’s *Amanasikārādhāra* and *Tattvaratnāvalī*) teach *Mahāmudrā* directly on the basis of *Apratiṣṭhāna* Madhyamaka and *Uttaratantra* luminous mind, distinct from subtle-body *caṇḍālī* yogas.',
    ],
    bridgeRule:
      'If *Mahāmudrā* carries both a specific tantric *bindu*-bliss sense (Nāropa’s *Ṣaḍdharma*) and a broader Essence/Sūtra sense (Maitrīpa’s *amanasikāra* recognizing mind’s luminous emptiness), both lineages preserve authentic Indian precedents without contradiction.',
    conclusion:
      'Sakya Paṇḍita safeguards tantric rigor against uninitiated shortcuts, while Kagyü preserves Maitrīpa’s Indian *Sūtra-Mahāmudrā* stream as a legitimate complement to Tantric Six Dharmas.',
    steelmanVersion:
      'Neither side actually rejects *abhiṣeka* or *śūnyatā*: Sakya Paṇḍita upholds strict *Anuttarayoga* initiation sequencing (*Lam ’bras*), while Gampopa himself required full tantric empowerments alongside his *Sūtra-Mahāmudrā* teachings.',
    classicObjection:
      'A polemicist asks: "If Sūtra-Mahāmudrā can realize *Dharmakāya* directly, why bother with difficult *utpatti-krama* and *gtum mo* at all?"',
    counterReply:
      'Even Kagyü masters reply that while *Sūtra-Mahāmudrā* directly points out the empty-luminous nature of mind (*Dharmakāya*), Tantric *abhiṣeka* and subtle-body yogas accelerate stabilizing that recognition across sleep, dying, and *Rūpakāya* manifestation.',
    seminarDebateMove:
      'Distinguish *ontological content* (mind’s luminous emptiness = shared by Sūtra and Tantra) from *somatic catalyst* (subtle-body *mahāsukha* = uniquely Tantric).',
    teachingAnalogy:
      'One path points out the ocean’s clear depth directly from the shore (*Sūtra-Mahāmudrā*); the other equips a deep-sea submersible (*Tantric Six Dharmas*) to navigate every undercurrent.',
  },
  {
    id: 'vt-arg-three-vows-integrity',
    title: 'Atiśa’s Three-Vow Integrity Argument Against Tantric Antinomianism',
    proponent: 'Atiśa Dīpaṃkaraśrījñāna',
    sourceWork: 'Bodhipathapradīpa & Svavṛtti',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    premises: [
      'P1: In the late Pāla era, some practitioners invoked *Anuttarayoga* *samaya* and *sandhābhāṣā* to justify breaking monastic *Prātimokṣa* celibacy and indulging recklessly in sensual feasts.',
      'P2: Every *Anuttarayoga* empowerment presupposes prior *Prātimokṣa* restraint (renunciation) and *Bodhisattva* vows (universal compassion) as its indispensable foundation.',
      'P3: Specifically, the Secret (*guhya*) and Wisdom-Gnosis (*prajñājñāna*) empowerments in literal *karmamudrā* form compromise celibate monastic vows unless received purely symbolically or after relinquishing monastic ordination.',
    ],
    bridgeRule:
      'A higher spiritual vehicle (*Vajrayāna*) fulfills rather than destroys the ethical foundations (*śīla*) of lower vehicles; any practice causing harm or deceit forfeits the *bodhicitta* root of Tantra itself.',
    conclusion:
      'Therefore, ordained monastics should receive the higher empowerments in symbolic/mental form (*jñānamudrā*) while preserving *Prātimokṣa*, *Bodhisattva*, and *Samaya* vows in unbroken harmony.',
    steelmanVersion:
      'Atiśa does not belittle *Anuttarayoga*—he was himself a revered initiate of *Hevajra* and *Cakrasaṃvara*! His *Bodhipathapradīpa* protects both monastic integrity and tantric authenticity.',
    classicObjection:
      'Extreme *siddha* literalists object that restricting *karmamudrā* bows to conservative *Śrāvaka* morality.',
    counterReply:
      'Atiśa explicitly allows qualified *lay* householder adepts who do not hold monastic *brahmacarya* vows to receive full literal Secret/Wisdom empowerments—separating *honest institutional alignment* from hypocrisy.',
    seminarDebateMove:
      'Highlight Atiśa’s brilliance: he rescued Tibetan Buddhism from both anti-tantric puritanism and reckless antinomianism in a single 68-verse poem (*Bodhipathapradīpa*).',
    teachingAnalogy:
      'Adding a third floor (*Samaya*) to a skyscraper doesn’t mean you knock out the ground floor (*Prātimokṣa*) and second floor (*Bodhisattva*)—knocking them out collapses the whole building.',
  },
  {
    id: 'vt-arg-subtle-body-anti-physicalism',
    title: 'Why Tantric Nāḍī–Prāṇa–Bindu Theory Refutes Both Cartesian Dualism and Reductive Materialism',
    proponent: 'Indo-Tibetan Completion-Stage Philosophy',
    sourceWork: 'Kālacakra Ch. 2; Pañcakrama; Hevajra',
    subfield: 'subtle-body-six-dharmas',
    premises: [
      'P1: Cartesian substance dualism treats mind as a non-spatial soul mysteriously disconnected from bodily currents, while reductive physicalism reduces consciousness to inert gross matter.',
      'P2: *Anuttarayoga* establishes *vāyu-citta-abheda*: every conscious event rides on an energetic *prāṇa* current, yet that subtle wind–mind continuum is non-dual, empty of *svabhāva*, and irreducible to gross anatomical tissue.',
      'P3: Consequently, meditative insight reshapes *prāṇa* channels, and *prāṇa* yogas directly transform consciousness into Clear Light.',
    ],
    bridgeRule:
      'Bidirectional psychophysical coupling without substantial souls or inert matter establishes a relational, embodied phenomenology of mind.',
    conclusion:
      'Vajrayāna subtle-body philosophy offers an original Buddhist middle way between disembodied dualism and reductive materialism.',
    steelmanVersion:
      'In dialogue with contemporary neuroscience, *nāḍī–prāṇa–bindu* functions as a first-person phenomenological–energetic model of embodied cognition rather than a rival claim about gross cadaver anatomy.',
    classicObjection:
      'Modern materialists object that surgical dissection reveals no literal *avadhūtī* tube or *cakra* lotus petals.',
    counterReply:
      'Tibetan commentators (like Kongtrul and Tsongkhapa) explicitly note that subtle channels are *non-gross* functional energetic pathways present in living embodied awareness, which dissolve or collapse upon gross anatomical death—never claiming they are calcified arteries visible to a scalpel.',
    seminarDebateMove:
      'Compare subtle channels to software traffic routes or neural synchrony patterns: real in living functioning, invisible in a dead machine’s dissected silicon.',
    teachingAnalogy:
      'Dissecting a dead radio won’t show you the live broadcast frequencies (*prāṇa*) that animated it while powered on.',
  },
  {
    id: 'vt-arg-sandhabhasa-anti-degeneration',
    title: 'Historical–Semiotic Rebuttal to the 19th-Century "Tantric Degeneration" Narrative',
    proponent: 'Modern Tantric Historiography (Snellgrove, Wedemeyer, Davidson)',
    sourceWork: 'Pradīpoddyotana; Making Sense of Tantric Buddhism',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    premises: [
      'P1: Colonial-era Indologists dismissed Vajrayāna as a decadent, sensual "corrupt degeneration" of pure rational early Buddhism.',
      'P2: Primary tantric texts (*Guhyasamāja* Ch. 18, *Hevajra* II.iii, *Vairocanābhisaṃbodhi*, *Pañcakrama*) integrate rigorous Madhyamaka *śūnyatā*, *bodhicitta*, *ṣaṭkoṭi* exegesis, and extreme yogic self-discipline (*akṣara-sukha*).',
      'P3: Antinomian imagery operates through systematic semiotic inversion (*gaṇacakra*, *sandhābhāṣā*) dismantling Brahmanical caste and purity dualisms rather than promoting lax hedonism.',
    ],
    bridgeRule:
      'An austere meditative system grounded in *śūnyatā*, *samaya* accountability, and multi-tiered hermeneutics cannot coherently be reduced to moral decadence.',
    conclusion:
      'The "degeneration" thesis reflects Protestant-Victorian anti-ritual bias rather than accurate textual reading of Indian Vajrayāna.',
    steelmanVersion:
      'Acknowledging occasional historical abuses (which Atiśa, Yeshe Ö, and *Vimalaprabhā* themselves condemned!) strengthens rather than weakens the point: abuse was recognized *as* abuse by Tantra’s own *samaya* standards.',
    classicObjection:
      'A skeptic asks: "Didn’t Yeshe Ö’s famous royal edict in Tibet prove that tantric abuses actually occurred in practice?"',
    counterReply:
      'Yes! And notice *how* Yeshe Ö and Atiśa corrected them—not by banning *Guhyasamāja* or *Hevajra*, but by inviting *Mahāpaṇḍita* Atiśa to teach authentic Sanskrit *Anuttarayoga* properly grounded in *bodhicitta* and *ṣaṭkoṭi* exegesis.',
    seminarDebateMove:
      'Point out the irony: Yeshe Ö critiqued literalist misreadings of Tantra by importing *more* authoritative Indian Tantric scholarship (Atiśa), not less.',
    teachingAnalogy:
      'Quack doctors abusing surgical tools proves the need for medical boards (*samaya* and *ṣaṭkoṭi*), not that surgery itself is a decadent fraud.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'vt-protocol-tantra-classifier',
    title: 'Fourfold & Nine-Yāna Tantra Classification Protocol',
    subfield: 'tantra-taxonomies',
    purpose:
      'Accurately classify any tantric text, *sādhana*, or philosophical motif across Sarma (*Kriyā, Caryā, Yoga, Anuttarayoga*—Father/Mother/Non-Dual) and Nyingma (*Mahā, Anu, Atiyoga*) taxonomies without category errors.',
    steps: [
      {
        phase: '1. Outer vs. Inner Ritual Ratio Check',
        operation:
          'Assess whether the practice foregrounds external purity/ablutions (*Kriyā*), balanced outer–inner yoga (*Caryā*, e.g., *Vairocanābhisaṃbodhi*), or internal deity fusion (*Yoga*, e.g., *STTS*).',
        edgeCaseFailure:
          'Mislabeling *Vairocanābhisaṃbodhi* as *Yoga* Tantra because it pairs with *STTS* in Japanese *Shingon* ignores Indo-Tibetan *Caryā* classification.',
      },
      {
        phase: '2. Anuttarayoga Markers Audit',
        operation:
          'Check for Secret/Wisdom *abhiṣekas*, *utpatti–saṃpanna* two-stage division, *nāḍī–prāṇa–bindu* subtle-body yogas, and *yab-yum* consort symbolism.',
        edgeCaseFailure:
          'Reading *Yoga* Tantra’s equal-partner visualization as *Anuttarayoga* completion-stage *caṇḍālī* misses the subtle-body threshold.',
      },
      {
        phase: '3. Father vs. Mother vs. Non-Dual Calibration',
        operation:
          'Determine if the Completion Stage emphasizes *māyādeha*/*upāya* (*Guhyasamāja* Father), *caṇḍālī*/bliss–Clear Light (*Cakrasaṃvara* Mother), or non-dual *śūnyatābimba*–*akṣara-sukha* (*Kālacakra*)—noting Sakya vs. Gelug placement of *Hevajra*.',
        edgeCaseFailure:
          'Assuming "Father = male deity only, Mother = female deity only" yields immediate misclassification.',
      },
    ],
    workedCase: {
      scenario:
        'A student classifies *Cakrasaṃvara Tantra* as a "Father Tantra" because the central deity Heruka is male, and classifies *Vairocanābhisaṃbodhi* as "Anuttarayoga" because it uses *maṇḍala* visualization.',
      diagnosis:
        'Fails Steps 2 and 3. *Maṇḍala* visualization exists across *all* four classes; *Vairocanābhisaṃbodhi* lacks *Anuttarayoga* subtle-body *bindu* yogas and is *Caryā* Tantra. *Cakrasaṃvara* is the paradigm *Mother* (*Yoginī*) Tantra because its Completion Stage emphasizes *caṇḍālī*, *ḍākinī* channels, and Clear Light bliss—not because of the central deity’s biological appearance.',
    },
    applyInDebateOrTeaching:
      'Run texts through this 3-step sieve whenever comparing East Asian *Mikkyō* (*Caryā–Yoga*) with Indo-Tibetan *Anuttarayoga*.',
  },
  {
    id: 'vt-protocol-subtle-body-cross-tradition',
    title: 'Comparative Subtle-Body Discernment Protocol (Buddhist Tantra vs. Hindu Yoga)',
    subfield: 'subtle-body-six-dharmas',
    purpose:
      'Prevent conflating Buddhist *Anuttarayoga* subtle-body physiology (*avadhūtī, caṇḍālī, bodhicitta-bindu*) with Pātañjala or Śaiva–Haṭha *Kuṇḍalinī–Ātman* metaphysics.',
    steps: [
      {
        phase: '1. Lexical & Anatomical Mapping',
        operation:
          'Check channel names (*lalanā, rasanā, avadhūtī* vs. *iḍā, piṅgalā, suṣumnā*) and *cakra* counts (4 in *Hevajra*, 5 in *Guhyasamāja*, 6 in *Kālacakra* vs. standard 7-cakra Hindu schema).',
        edgeCaseFailure:
          'Projecting the popular 7-cakra rainbow system anachronistically onto *Hevajra* or *Six Dharmas of Nāropa*.',
      },
      {
        phase: '2. Ignition & Substance Check',
        operation:
          'Verify whether inner heat is *caṇḍālī* fire-stroke melting crown *bodhicitta* drops, or coiled serpent-goddess *kuṇḍalinī* ascending toward *sahasrāra*.',
        edgeCaseFailure:
          'Equating *gtum mo* directly with *kuṇḍalinī* erases distinct iconographic and energetic mechanics.',
      },
      {
        phase: '3. Ontological Telos Audit',
        operation:
          'Confirm whether subtle-wind dissolution aims at realizing *śūnyatā* and *anātman* (*prabhāsvara* + *māyādeha*) rather than uniting an eternal *jīvātman* with *Śiva*/*Brahman*.',
        edgeCaseFailure:
          'Treating the "Indestructible Drop" (*mi shigs pa’i thig le*) as an immutable Vedāntic *Ātman*.',
      },
    ],
    workedCase: {
      scenario:
        'A wellness workshop claims "Buddhist *gtum mo* awakens the divine *Kuṇḍalinī* serpent at the base of the spine to merge the individual soul (*Ātman*) with cosmic *Brahman*."',
      diagnosis:
        'Fails all three steps. Buddhist *caṇḍālī* (*gtum mo*) is a short-stroke flame at the navel melting crown *bodhicitta* inside a 4/5-*cakra* *avadhūtī* map to dissolve conceptual winds and realize *anātman*/*śūnyatā*—expressly rejecting *Ātman* and *Brahman*.',
    },
    applyInDebateOrTeaching:
      'Use this checklist in comparative religion courses to honor genuine medieval Indian historical interaction without collapsing distinct soteriologies.',
  },
  {
    id: 'vt-protocol-amanasikara-check',
    title: 'Essence Mahāmudrā Quality-Control Protocol (Amanasikāra vs. Acittikā)',
    subfield: 'mahasiddha-sahajayana',
    purpose:
      'Distinguish authentic *Sahaja Mahāmudrā* resting (*amanasikāra*) from dull meditative blankness (*lung ma bstan*), lazy non-meditation, and emotional suppression.',
    steps: [
      {
        phase: '1. Clarity–Liveliness Test (Gsal cha)',
        operation:
          'Verify that non-mentation retains crisp, effortless luminous awareness (*gsal ba*) rather than foggy drowsiness or sleep-like dullness.',
        edgeCaseFailure:
          'Confusing subtle *śamatha* sinking (*laya* / *bying ba*) with peaceful *Mahāmudrā* resting.',
      },
      {
        phase: '2. Emptiness & Non-Clinging Test (Stong cha)',
        operation:
          'Observe whether arising thoughts and sensations self-liberate like writing on water without clinging or fighting them.',
        edgeCaseFailure:
          'Forcibly blocking thoughts (*btang snyoms* suppression) rather than recognizing their empty *sahaja* nature.',
      },
      {
        phase: '3. Ethical Compassion & Stage Calibration',
        operation:
          'Check whether practice deepens effortless compassion and respects foundational *Four Yogas* progression (*rtse gcig* before *sgom med*).',
        edgeCaseFailure:
          'Claiming Stage 4 "Non-Meditation" (*sgom med*) while still reactive to anger, pride, and distraction.',
      },
    ],
    workedCase: {
      scenario:
        'A meditator sits blankly pushing away every thought for twenty minutes, feels pleasantly numb afterward, and declares they have perfected Tilopa’s *amanasikāra* and Stage 4 *Non-Meditation*.',
      diagnosis:
        'Fails Steps 1, 2, and 3. Pushing thoughts away is conceptual suppression (*manasikāra* in disguise), numbness fails the *gsal cha* clarity test (indicating *acitta* dullness), and skipping *rtse gcig* one-pointedness violates the Four Yogas sequence.',
    },
    applyInDebateOrTeaching:
      'Pair Maitrīpa’s *Amanasikārādhāra* with Dakpo Tashi Namgyal’s *Moonbeams* diagnostics whenever teaching *Mahāmudrā*.',
  },
  {
    id: 'vt-protocol-sandhabhasa-satkoti',
    title: 'Candrakīrti’s Six-Parameter (Ṣaṭkoṭi) Exegetical Protocol',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    purpose:
      'Decode any obscure, paradoxical, or apparently antinomian verse in *Guhyasamāja*, *Hevajra*, or *Cakrasaṃvara* using canonical *ṣaṭkoṭi* and Four-Mode rules.',
    steps: [
      {
        phase: '1. Literal Ethical Coherence Gate',
        operation:
          'Test whether reading the verse literally (*yathāruta*) contradicts foundational *bodhicitta* and *ahiṃsā* (*samaya* pledges). If it does, flag immediately as *sandhāya* / *na-yathāruta*.',
        edgeCaseFailure:
          'Treating shocking metaphors ("kill your father and mother") as literal instructions.',
      },
      {
        phase: '2. Nīta vs. Neyārtha Assignment',
        operation:
          'Determine whether the phrase conveys provisional pedagogical imagery (*neyārtha*) or definitive emptiness–non-duality (*nītārtha*).',
        edgeCaseFailure:
          'Mistaking provisional subtle-body symbols for literal metaphysical entities.',
      },
      {
        phase: '3. Four-Mode Unpacking (Akṣara → Samasta → Garbha → Kolika)',
        operation:
          'Read progressively through lexical grammar (*akṣara*), general path (*samasta*), subtle winds/lights (*garbha*), and ultimate *Yuganaddha* (*kolika*).',
        edgeCaseFailure:
          'Collapsing all four modes into a single flattened allegory or ignoring the *garbha* subtle-body layer.',
      },
    ],
    workedCase: {
      scenario:
        'Decoding the classic *Cakrasaṃvara*/*Guhyasamāja* riddle: "Killing mother and father, the king and two pure Brahmins, and destroying the kingdom with its retinue, the yogin becomes pure." (Echoing *Dhammapada* 294 precedent!)',
      diagnosis:
        'Fails Step 1 literally, triggering *sandhāya*/*na-yathāruta*. At *samasta*/*garbha*/*kolika* levels: "mother and father" = craving and ignorance (or red/white *lalanā/rasanā* drops/conceptual winds); "king" = grasping consciousness; "two Brahmins" = eternalism and nihilism; "kingdom" = the twelve *āyatanas*—severing them in Clear Light purifies the mind!',
    },
    applyInDebateOrTeaching:
      'Notice the astonishing canonical continuity: *Dhammapada* v. 294 already used "kill mother and father" metaphorically for craving and conceit—proving *sandhābhāṣā* builds on pan-Buddhist poetic roots!',
  },
  {
    id: 'vt-protocol-guru-samaya-ethics',
    title: 'Guru-Vetting & Samaya Integrity Protocol',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    purpose:
      'Apply classical Indian and Tibetan canonical safeguards (*Gurupañcāśikā*, *Bodhipathapradīpa*, *Vimalaprabhā*) to distinguish genuine tantric *samaya* devotion from authoritarian spiritual abuse.',
    steps: [
      {
        phase: '1. Pre-Empowerment Examination (*Brtag pa*)',
        operation:
          'Confirm the teacher’s lineage qualification, *bodhicitta*, ethical restraint (*śīla*), and mastery of emptiness *before* entering tantric *samaya* bonds.',
        edgeCaseFailure:
          'Taking *Anuttarayoga* *abhiṣeka* impulsively from an unvetted charismatic teacher.',
      },
      {
        phase: '2. Dharma-Coherence Check on Instructions',
        operation:
          'Evaluate commands against Buddha-Dharma (*ahiṃsā*, *bodhicitta*, *prātimokṣa*/*samaya*): classical commentaries (*Gurupañcāśikā*, Tsongkhapa) explicitly direct students to respectfully decline unethical/anti-Dharma orders.',
        edgeCaseFailure:
          'Confusing *guru-yoga* pure vision with blind compliance to sexual, financial, or violent abuse.',
      },
      {
        phase: '3. Three-Vows Reconciliation',
        operation:
          'Ensure outer *Prātimokṣa* non-harm, middle *Bodhisattva* altruism, and inner *Samaya* pure vision harmonize without hypocrisy.',
        edgeCaseFailure:
          'Using "secret *samaya*" as a shield to conceal violations of basic *Bodhisattva* compassion.',
      },
    ],
    workedCase: {
      scenario:
        'A charismatic teacher demands secret sexual compliance or financial exploitation from a student, warning that questioning him incurs "breaking *samaya* and Vajra Hell."',
      diagnosis:
        'Violates Steps 1, 2, and 3. Coercive exploitation breaks the *Bodhisattva* vow of non-harm and the first/third/fifth *samaya* root downfalls; *Kalacakra*/*Vimalaprabhā* and Tsongkhapa’s *Gurupañcāśikā* commentary explicitly instruct students to distance themselves from teachers who abandon *śīla* and *bodhicitta*.',
    },
    applyInDebateOrTeaching:
      'Equip contemporary readers with primary-source citations (*Bodhipathapradīpa*, *Vimalaprabhā*, Tsongkhapa) showing that Vajrayāna’s own canon condemns coercive guru-abuse.',
  },
];

export const addedWisdom: string[] = [
  'The *Vairocanābhisaṃbodhi* roots omniscience in *bodhicitta* as cause and great compassion as root—so no tantric power ever outruns altruism.',
  '*Sarvatathāgatatattvasaṃgraha* moves awakening from a historical biography under a tree to a cosmic five-stage *abhisaṃbodhi* inside one’s own heart.',
  'The four Sarma Tantra classes (*Kriyā, Caryā, Yoga, Anuttarayoga*) measure the gradual melting of subject–object hierarchy between practitioner and Buddha.',
  'Father Tantras (*Guhyasamāja*) engineer the rainbow Illusory Body (*māyādeha*); Mother Tantras (*Cakrasaṃvara*) ignite *caṇḍālī* bliss–Clear Light; Non-Dual *Kālacakra* fuses Empty Form with Imperishable Bliss.',
  'In *Cakrasaṃvara*, twenty-four pilgrimage *pīṭhas* across India live inside twenty-four subtle channels of the human body.',
  'The Five Aggregates—analyzed as *dukkha* in Nikāya sūtras—are consecrated in *Guhyasamāja* as the Five Tathāgatas once stripped of clinging.',
  'To purify ordinary death, *bardo*, and rebirth, *Utpatti-krama* rehearses *Dharmakāya*, *Saṃbhogakāya*, and *Nirmāṇakāya* every single day.',
  'Merging *samayasattva* and *jñānasattva* (*jaḥ hūṃ baṃ hoḥ*) ends the false divide between personal effort and cosmic grace.',
  'Mind is the rider and *prāṇa* is the horse: calming conceptual storms requires guiding winds out of *lalanā* and *rasanā* into *avadhūtī*.',
  'The eight-stage dissolution at death is identical to deep Completion-Stage meditation—what puts ordinary beings to sleep wakes the yogin into Clear Light.',
  'Exemplar Clear Light (*dpe’i ’od gsal*) is radiant stillness without wisdom; Meaning Clear Light (*don gyi ’od gsal*) directly slices innate ignorance with *śūnyatā*.',
  'Dream Yoga turns Madhyamaka’s favorite metaphor ("all things are like a dream") into an empirical laboratory every night at sleep onset.',
  '*Akṣara-mahāsukha* in *Kālacakra* proves Great Bliss is the exact opposite of fleeting orgasm: not a single subtle drop is spent outward.',
  'In *Hevajra*, the fourth moment *vilakṣaṇa* ("markless") strips away attachment to pleasure *and* cessation alike, unveiling *sahaja*.',
  'Ratnākaraśānti’s *Muktāvalī* proves Indian Tantra hosted fierce philosophy: reading *Hevajra* via *Nirākāra* Yogācāra *prakāśa* against Madhyamaka *śūnyatā*.',
  'Maitrīpa’s *Apratiṣṭhāna* Madhyamaka grounds *Mahāmudrā* in non-abiding openness—neither eternalist *prakāśa* nor nihilistic void.',
  'When *Mahāsiddhas* sang Apabhraṃśa *dohās* as cobblers, hunters, and *ḍombīs*, the vernacular poem itself refuted Brahmanical caste purity.',
  'Nāropa left Nālandā’s northern gate because an old *ḍākinī* showed him that knowing the *words* of Tantra without realizing *meaning* leaves the heart frozen.',
  'In the Four Yogas of *Mahāmudrā*, *Non-Meditation* (*sgom med*) sits at Stage 4—never Stage 0—after rigorous *One-Pointedness*, *Simplicity*, and *One Taste*.',
  'Sakya Paṇḍita and Dakpo Kagyü disagreed not over whether *Mahāmudrā* is authentic, but over whether Maitrīpa’s *amanasikāra* stands independently of tantric *abhiṣeka*.',
  'Lakṣmīṅkarā’s *Advayasiddhi* rejects self-torture and wooden idols while demanding non-harm and respect for women as embodiments of *prajñā*.',
  'Even *Dhammapada* 294 spoke in twilight code ("kill mother and father"); *sandhābhāṣā* expands pan-Buddhist figurative depth across Candrakīrti’s four modes.',
  '*Vajrasattva* purification never replaces ethical repair: genuine *samaya* restoration demands ceasing harm, not reciting syllables as magic erasure.',
  'Pre-empowerment vetting (*brtag pa*) in *Gurupañcāśikā* and *Bodhipathapradīpa* protects Vajrayāna from blind obedience and guru-abuse.',
  'At its summit, Vajrayāna dissolves the ancient gap between wisdom-stillness and active compassion: *Yuganaddha* unites Clear Light and Illusory Form forever.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'vt-script-paramita-mantranaya',
    topic: 'Same View, Faster Vehicle: Explaining Phalayāna Without Belittling Sūtra',
    subfield: 'paramita-to-mantranaya',
    noviceExplanation:
      'Think of Sūtra Mahāyāna and Vajrayāna like two travelers heading to the exact same mountain summit (emptiness + universal compassion). Sūtra walks steadily up the switchbacks building strength step by step (*hetuyāna*); Vajrayāna steps onto a cable car anchored directly at the summit (*phalayāna*), rehearsing awakened vision right now.',
    expertDefense:
      'Citing Tripiṭakamāla’s *Nayātrayapradīpa* (*ekārthatve ’pi...*) and Maitrīpa’s *Tattvaratnāvalī*, demonstrate that Mantranaya claims no ontology superior to Madhyamaka *śūnyatā*; its advantage lies in four methodological factors (*asammoha*, *bahūpāya*, *aduṣkaratva*, *tīkṣṇendriya*) plus engaging subtle wind–mind directly.',
    socraticSequence: [
      'If Madhyamaka already teaches complete emptiness of all phenomena, can Vajrayāna discover something "emptier" than *śūnyatā*?',
      'Then if the ultimate object (*tattva*) is identical, what makes *phalayāna* dramatically faster—what aspect of our ordinary psychology does Sūtra reasoning alone struggle to reach quickly?',
      'Why does taking the awakened fruit as the path require *more* ethical and emptiness grounding rather than less?',
    ],
    memorableAnalogy:
      'Walking barefoot up a mountain trail (*hetuyāna*) vs. riding a pressurized gondola straight to the identical peak (*phalayāna*): same summit, radically different vehicle.',
    commonAudienceTrap:
      'Assuming "higher vehicle" means Vajrayāna replaces emptiness with a secret eternal cosmic God or regards Sūtra bodhisattvas as spiritually defective.',
  },
  {
    id: 'vt-script-taxonomies',
    topic: 'Decoding the Four Tantra Classes and Father/Mother/Non-Dual Divisions',
    subfield: 'tantra-taxonomies',
    noviceExplanation:
      'The four Sarma Tantra classes (*Kriyā, Caryā, Yoga, Anuttarayoga*) aren’t four rival religions; they are four calibrated intimacy levels—from bowing to an external Buddha like a servant (*Kriyā*), to welcoming the Buddha inside as an equal (*Yoga*), to dissolving all boundaries in non-dual subtle-body bliss (*Anuttarayoga*).',
    expertDefense:
      'Clarify historical stratification (*Vairocanābhisaṃbodhi* as *Caryā*, *STTS* as *Yoga*, *Guhyasamāja*/*Cakrasaṃvara*/*Kālacakra* as *Anuttarayoga*) alongside Nyingma’s *Mahā–Anu–Atiyoga* triad, and resolve the Sakya vs. Gelug dispute over classifying *Hevajra* as Non-Dual vs. Mother Tantra.',
    socraticSequence: [
      'Why do Buddhist doxographies map the four tantra classes onto gazing, smiling, holding hands, and union?',
      'If *Cakrasaṃvara* has a male central hero (Heruka), why is it classified as a *Mother* Tantra?',
      'How does Nyingma’s nine-yāna schema preserve the same developmental logic under different labels (*Mahāyoga*, *Anuyoga*, *Atiyoga*)?',
    ],
    memorableAnalogy:
      'Four concentric rings of closeness: greeting a king from across the courtyard (*Kriyā*), dining as friends (*Caryā*), embracing as partners (*Yoga*), and realizing two waves belong to one ocean (*Anuttarayoga*).',
    commonAudienceTrap:
      'Assuming "Father vs. Mother Tantra" dictates the biological gender of who can practice the text, or mistaking *Vairocanābhisaṃbodhi* for *Anuttarayoga*.',
  },
  {
    id: 'vt-script-bliss-emptiness',
    topic: 'Teaching Mahāsukha–Śūnyatā Without Slipping Into Pop-Tantra Hedonism',
    subfield: 'bliss-emptiness-yuganaddha',
    noviceExplanation:
      'Ordinary sensory pleasure is like scratching an itch: you crave it, chase it, lose energy, and immediately want more (*kāmasukha*). Tantric Great Bliss (*mahāsukha*) happens when mental agitation stops inside the central channel so awareness shines in crystal-clear joy while knowing everything is empty—zero craving, zero leak.',
    expertDefense:
      'Anchor *mahāsukha* in *Hevajra* II.ii.51, *Vimalaprabhā*’s *akṣara-mahāsukha* polemic against *kṣara* emission, and the Gelug/Sakya subject–object model (*mahāsukha* as ultra-subtle subjective *viṣayin* cognizing *śūnyatā* *viṣaya*), proving why *karmamudrā* is tightly restricted.',
    socraticSequence: [
      'Why does *Hevajra* compare passion to poison and water in the ear rather than praising ordinary indulgence?',
      'In *Kālacakra*, what does the literal Sanskrit word *a-kṣara* tell us about the difference between *mahāsukha* and ordinary climax?',
      'If *mahāsukha* occurs *without* knowing *śūnyatā*, does it liberate—or just create a refined attachment?',
    ],
    memorableAnalogy:
      'Spending coins impulsively (*kāmasukha* / *kṣara*) vs. locking high-voltage energy cleanly inside a superconductor (*akṣara-mahāsukha*) to illuminate emptiness.',
    commonAudienceTrap:
      'Conflating Buddhist Tantra with neo-tantric sexual wellness workshops, or conversely assuming Tantra is purely anti-body asceticism.',
  },
  {
    id: 'vt-script-two-stages',
    topic: 'Deity Yoga & The Two Stages: Why Build a Maṇḍala Only to Dissolve It?',
    subfield: 'utpatti-sampanna-krama',
    noviceExplanation:
      'Every day our minds automatically run an unexamined "ordinary deity yoga"—imagining we are solid, anxious, flawed egos trapped in a hostile world. Generation Stage (*utpatti-krama*) wipes that canvas blank in emptiness and paints an awakened *maṇḍala* instead; Completion Stage (*saṃpanna-krama*) steps through the painting into raw Clear Light.',
    expertDefense:
      'Unpack the opening *śūnyatā* mantra, the twin pillars of clear appearance and divine pride, the Three-Kāya purification of death/*bardo*/rebirth, and Ārya Nāgārjuna’s *Pañcakrama* transition from *Vajrajāpa* and *aśuddha-māyādeha* to *Yuganaddha*.',
    socraticSequence: [
      'If you already know the deity is an empty mental construction, why practice visualizing every arm, color, and ornament vividly?',
      'What goes wrong if a practitioner cultivates *divine pride* without first dissolving ordinary self into *śūnyatā*?',
      'How does *Yuganaddha* solve the Mahāyāna dilemma between resting in concept-free *Dharmakāya* and appearing in *Rūpakāya* for others?',
    ],
    memorableAnalogy:
      'Like a flight simulator (*utpatti-krama*) that breaks bad pilot habits before flying the real aircraft (*saṃpanna-krama*), or a dream-rehearsal for death.',
    commonAudienceTrap:
      'Seeing deity yoga as polytheistic prayer to external sky-gods or as grandiose ego-boosting.',
  },
  {
    id: 'vt-script-subtle-body',
    topic: 'Wind–Mind Unity & Subtle Body Philosophy Beyond Scalpels and Kuṇḍalinī',
    subfield: 'subtle-body-six-dharmas',
    noviceExplanation:
      'Notice how panic speeds up your breath and deep calm slows it down. Tantra takes that everyday mind–breath link all the way down to its subtlest core: conceptual worries ride on subtle wind-currents in side channels; guiding those currents into the central channel stills thought effortlessly into Clear Light.',
    expertDefense:
      'Articulate *vāyu-citta-abheda* via the blind-rider/lame-horse metaphor, map the 8-stage dissolution (*āloka–prabhāsvara* erasing 80 *prakṛtis*), distinguish Exemplar vs. Meaning Clear Light, and contrast Buddhist *caṇḍālī* + *anātman* against Śaiva *Kuṇḍalinī–Ātman*.',
    socraticSequence: [
      'Why doesn’t a surgical autopsy reveal *avadhūtī* or *cakras*, and why doesn’t that bother Tibetan commentators?',
      'Why is having a brilliant experience of inner white/clear light (*exemplar* clear light) not yet equivalent to enlightenment?',
      'How do *caṇḍālī* and *akṣara-bindu* avoid collapsing back into an eternal Upaniṣadic *Ātman*?',
    ],
    memorableAnalogy:
      'An operating system’s live electromagnetic currents (*prāṇa*/*nāḍī*): invisible when you saw open a powered-off computer, yet decisively shaping every screen state while running.',
    commonAudienceTrap:
      'Conflating *gtum mo* directly with Hindu *kuṇḍalinī*, or thinking subtle-body yoga replaces philosophical wisdom (*prajñā*).',
  },
  {
    id: 'vt-script-sahaja-mahamudra',
    topic: 'Mahāsiddha Sahaja & Amanasikāra: Anti-Pedantry Without Anti-Intellectualism',
    subfield: 'mahasiddha-sahajayana',
    noviceExplanation:
      'When Saraha laughs at monks memorizing thick books, he isn’t saying books are evil—he’s laughing at someone reading a recipe book all day while starving to death. *Sahaja* means awakening is already woven into ordinary living awareness the moment you stop overcomplicating and grasping it.',
    expertDefense:
      'Trace the arc from Saraha’s *Dohākoṣa* and Lakṣmīṅkarā’s *Advayasiddhi* through Tilopa’s *Gaṅgāmāhāmudrā* to Maitrīpa’s grammatical/epistemic defense of *amanasikāra* (*Amanasikārādhāra*), and clarify the Sakya Paṇḍita vs. Kagyü *Sūtra-Mahāmudrā* controversy.',
    socraticSequence: [
      'If *Mahāsiddhas* mocked monastic pedantry, why were Nāropa, Maitrīpa, and Ratnākaraśānti among the greatest university scholars of India?',
      'How does Maitrīpa prove *a-manasikāra* is hyper-lucid wisdom rather than drowsy blankness?',
      'Why does Stage 4 *Non-Meditation* sit at the *end* of the Four Yogas rather than the beginning?',
    ],
    memorableAnalogy:
      'Memorizing swimming manuals on dry land vs. finally stepping into the water—where reading helps prepare you, but only letting go into buoyancy teaches you what water is.',
    commonAudienceTrap:
      'Using Tilopa’s "don’t meditate, don’t analyze" as an excuse to skip study, ethics, and mental stability.',
  },
  {
    id: 'vt-script-sandhabhasa-ethics',
    topic: 'Decoding Sandhābhāṣā & Guarding Samaya Ethics in Tantric Texts',
    subfield: 'sandhabhasa-hermeneutics-ethics',
    noviceExplanation:
      'Imagine finding a surgeon’s cryptic notebook saying "cut the king’s heart tonight." Taken literally, it’s treason and murder; read in surgical code, it means removing a blockage. *Sandhābhāṣā* ("intentional code language") hides subtle yogic instructions behind shocking words so unqualified readers don’t misuse them.',
    expertDefense:
      'Deploy *Guhyasamāja* Ch. 18’s *ṣaṭkoṭi* Six Parameters and *Pradīpoddyotana*’s Four Modes (*akṣara, samasta, garbha, kolika*) alongside *Hevajra* II.iii’s built-in glossary, Wedemeyer’s semiotic caste-inversion thesis, and *Bodhipathapradīpa*’s Three-Vow & guru-vetting ethics.',
    socraticSequence: [
      'How does *Hevajra* II.iii refute the charge that *sandhābhāṣā* was invented centuries later as an embarrassed cover-up?',
      'Why does Candrakīrti insist on reading a single verse across *four* levels (*akṣara* through *kolika*) rather than discarding lower levels?',
      'If *guru-yoga* demands pure vision, what canonical rules protect a student from an abusive or unethical teacher?',
    ],
    memorableAnalogy:
      'A password-encrypted medical manual: the scary cover warning deters thrill-seekers while the *ṣaṭkoṭi* key unlocks life-saving precision for trained clinicians.',
    commonAudienceTrap:
      'Either falling for literal sensationalism ("Tantra commands murder and orgies") or ignoring real historical anti-caste ritual inversions (*gaṇacakra*).',
  },
];
