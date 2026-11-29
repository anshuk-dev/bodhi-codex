import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-nara-to-taimitsu',
    title: 'From Nara Institutional Pluralism to Heian Tendai–Taimitsu Synthesis',
    subfield: 'nara-heian-scholasticism',
    arcSummary:
      'Traces how Nara’s six co-existing study schools gave way to Saichō’s independent Mount Hiei ordination platform—and how his successors Ennin, Enchin, and Annen absorbed esoteric mikkyō into Tendai.',
    synthesisTakeaway:
      'Heian Tendai began as a Lotus Ekayāna protest against Nara exclusivism and evolved into Japan’s master synthesizer of Lotus philosophy, Vinaya reform, and esoteric ritual.',
    linkedConceptIds: [
      'nara-six-schools-taxonomy',
      'saicho-ekayana-precepts',
      'saicho-tokuitsu-gotra-debate',
      'taimitsu-ennin-enchin-annen',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Six Academic Guilds Under State Patronage',
        thinkerOrText: 'Gyōnen, Hasshū kōyō (survey of Nara traditions)',
        claim: 'Kusha, Jōjitsu, Ritsu, Hossō, Sanron, and Kegon operate as non-exclusive doctrinal tracks inside Tōdai-ji and Kōfuku-ji.',
        transitionWhy: 'Tōdai-ji’s Ritsu platform controlled every monk’s ordination, subordinating Mahāyāna lineages to Hīnayāna Vinaya.',
      },
      {
        stepNumber: 2,
        label: 'Ekayāna Universalism vs. Five Gotras',
        thinkerOrText: 'Saichō vs. Tokuitsu (Shugo kokkaishō)',
        claim: 'Saichō defends universal Lotus Buddha-nature against Hossō’s permanent icchantika exclusion.',
        transitionWhy: 'If Ekayāna is supreme doctrinally, Mount Hiei needs institutional independence from Nara’s Vinaya monopoly.',
      },
      {
        stepNumber: 3,
        label: 'Independent Mahāyāna Ordination Platform',
        thinkerOrText: 'Saichō, Kenkairon (820)',
        claim: 'Mount Hiei ordains monks solely on the Brahmajāla Bodhisattva Precepts (approved 822).',
        transitionWhy: 'Meanwhile, Kūkai’s returning Shingon lineage threatened to overshadow Tendai at the Kyoto court.',
      },
      {
        stepNumber: 4,
        label: 'Taimitsu Integration of Lotus & Esotericism',
        thinkerOrText: 'Ennin, Enchin & Annen (Shingonshū kyōjigi)',
        claim: 'Tendai integrates esoteric ritual as equal in ultimate principle (enmitsu itchi), even extending Buddhahood to plants (sōmoku jōbutsu).',
        transitionWhy: 'Sets the stage for medieval Tendai hongaku oral transmissions.',
      },
    ],
  },
  {
    id: 'chain-kukai-semiotic-cosmos',
    title: 'Kūkai’s Esoteric Cosmos: From Hosshin Seppō to Embodied Awakening',
    subfield: 'kukai-shingon',
    arcSummary:
      'Maps the internal logical architecture connecting Kūkai’s exoteric/esoteric divide, cosmic semiotics, Six Great Elements, and Three Mysteries.',
    synthesisTakeaway:
      'Sokushin jōbutsu is not an isolated miracle; it follows deductively from Dharmakāya preaching through the Six Elements.',
    linkedConceptIds: [
      'benkenmitsu-exoteric-esoteric',
      'kukai-hosshin-seppo',
      'rokudai-six-great-elements',
      'sanmitsu-kaji-empowerment',
      'kukai-sokushin-jobutsu',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Qualitative Hermeneutic Break',
        thinkerOrText: 'Kūkai, Benkenmitsu nikyōron',
        claim: 'Exoteric schools hear accommodated Nirmāṇakāya sermons; esoteric Shingon receives the Dharmakāya’s direct self-expression.',
        transitionWhy: 'Raises the immediate question: in what medium does a non-dual Dharmakāya speak?',
      },
      {
        stepNumber: 2,
        label: 'Cosmic Semiotics of Sound and Form',
        thinkerOrText: 'Kūkai, Shōji jissōgi & Unjigi',
        claim: 'Every vibration of matter and mind is sound (shō), every pattern is sign (ji), and those signs are reality itself (jissō).',
        transitionWhy: 'Requires an ontology where matter and consciousness are not dualistically severed.',
      },
      {
        stepNumber: 3,
        label: 'Six Great Elements Non-Duality',
        thinkerOrText: 'Kūkai, Sokushin jōbutsugi',
        claim: 'Earth, water, fire, wind, space, and consciousness interpenetrate both Mahāvairocana and the practitioner’s body.',
        transitionWhy: 'If our very body shares Mahāvairocana’s elements, how is dormant identity awakened?',
      },
      {
        stepNumber: 4,
        label: 'Sanmitsu Kaji Resonance',
        thinkerOrText: 'Kūkai, Sokushin jōbutsugi',
        claim: 'Aligning mudrā, mantra, and samādhi catalyzes mutual empowerment (kaji), manifesting Buddhahood in this very existence.',
        transitionWhy: 'Completes Kūkai’s ten-stage ascent in Jūjūshinron.',
      },
    ],
  },
  {
    id: 'chain-hongaku-dialectic',
    title: 'Rise and Crisis of the Medieval Hongaku Paradigm',
    subfield: 'hongaku-paradigm',
    arcSummary:
      'Traces how Tiantai Threefold Truth and Awakening of Faith hongaku crystallized into Mount Hiei kuden oral traditions—and triggered Kamakura’s existential break.',
    synthesisTakeaway:
      'Original enlightenment unleashed unmatched artistic and ecological profundity while exposing a fatal ethical vulnerability.',
    linkedConceptIds: [
      'hongaku-original-enlightenment',
      'somoku-jobutsu-plants-buddhahood',
      'shiso-jisso-phenomena-as-reality',
      'kuden-oral-transmission-tendai',
      'hongaku-antinomian-crisis',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Dynamic Tension in Awakening of Faith',
        thinkerOrText: 'Dasheng qixin lun (T1666)',
        claim: 'Original enlightenment (hongaku) and acquired enlightenment (shikaku) stand in mutual dependence requiring practice.',
        transitionWhy: 'When fused with Taimitsu and Lotus Chapter 2, Japanese interpreters tipped the balance toward pure innate immediacy.',
      },
      {
        stepNumber: 2,
        label: 'Primacy of Empirical Phenomena & Nature',
        thinkerOrText: 'Annen & Tendai Hongakuron (Kankō ruijū)',
        claim: 'Particular phenomena (ji) and insentient grasses/trees (sōmoku) are already ultimate reality (shihō jissō).',
        transitionWhy: 'To guard against crude misunderstandings—and claim lineage prestige—masters sealed teachings inside secret kuden.',
      },
      {
        stepNumber: 3,
        label: 'Secret Oral Transmissions & Antinomian Drift',
        thinkerOrText: 'Sanjūshika no kotogaki',
        claim: 'Declaring even ordinary afflictions and precept-violations non-dual with Buddhahood risked dissolving ethical urgency.',
        transitionWhy: 'Young monk-reformers on Mt. Hiei experienced a sharp clash between hongaku complacency and lived Mappō turmoil.',
      },
      {
        stepNumber: 4,
        label: 'Kamakura Bifurcation',
        thinkerOrText: 'Dōgen, Shinran & Nichiren',
        claim: 'Dōgen restores non-dual practice (shushō-ittō); Shinran transfers perfection wholly to Amida’s Vow; Nichiren centers faith on Gohonzon.',
        transitionWhy: 'Centuries later, Critical Buddhism reopened the exact same hongaku dossier.',
      },
    ],
  },
  {
    id: 'chain-nichiren-lotus-evolution',
    title: 'Nichiren’s Reconstruction of Tendai Lotus Cosmology',
    subfield: 'kamakura-reformation',
    arcSummary:
      'Shows how Nichiren diagnosed national calamity via Dharma-slander, transformed Tiantai ichinen sanzen into the Gohonzon, and forged prophetic shakubuku.',
    synthesisTakeaway:
      'Nichiren turned Tendai’s contemplative cosmos into an urgent historical-political manifesto centered on the Lotus Sūtra’s title.',
    linkedConceptIds: [
      'mappo-senju-nenbutsu',
      'nichiren-rissho-ankoku-shakubuku',
      'nichiren-ichinen-sanzen-honzon',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Crisis of Calamity and Slander',
        thinkerOrText: 'Nichiren, Risshō Ankokuron (1260)',
        claim: 'Famines and invasion arise because Japan abandoned the Lotus Sūtra for Hōnen’s provisional nenbutsu.',
        transitionWhy: 'Demand for national conversion requires an accessible Mappō practice matching Pure Land’s simplicity.',
      },
      {
        stepNumber: 2,
        label: 'Shift from Shakumon to Honmon',
        thinkerOrText: 'Nichiren, Kaimoku shō (1272)',
        claim: 'Elevates Lotus Chapter 16 (Eternal Śākyamuni, honmon) above theoretical emptiness (shakumon) as the heart of Mappō.',
        transitionWhy: 'Next, Nichiren needed an objective focus of devotion replacing Tiantai’s difficult mental contemplation.',
      },
      {
        stepNumber: 3,
        label: 'Calligraphic Gohonzon & Daimoku',
        thinkerOrText: 'Nichiren, Kanjin no honzon shō (1273)',
        claim: 'Inscribes the Ten Worlds around Namu Myōhō Renge Kyō, making ichinen sanzen accessible through chanting and faith.',
        transitionWhy: 'Combines individual awakening with public prophetic critique (shakubuku).',
      },
    ],
  },
  {
    id: 'chain-nishida-philosophical-evolution',
    title: 'Nishida Kitarō’s Three Philosophical Turnings',
    subfield: 'nishida-basho',
    arcSummary:
      'Follows Nishida from 1911 Pure Experience through 1926 Logical Basho to his 1945 historical-religious synthesis of Contradictory Self-Identity and Inverse Correspondence.',
    synthesisTakeaway:
      'Nishida kept revising his own vocabulary whenever he detected residual subjectivism or static contemplation.',
    linkedConceptIds: [
      'nishida-pure-experience-basho',
      'three-basho-hierarchy',
      'koiteki-chokkan-acting-intuition',
      'nishida-zettai-mu-contradictory-identity',
      'gyaku-taio-inverse-correspondence',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Pre-Reflective Pure Experience',
        thinkerOrText: 'Nishida, Zen no kenkyū (1911)',
        claim: 'Reality precedes the subject–object split in unified Pure Experience.',
        transitionWhy: 'Neo-Kantian critics charged this still sounded psychologically subjective.',
      },
      {
        stepNumber: 2,
        label: 'Predicate-Field Logic of Basho',
        thinkerOrText: 'Nishida, Basho (1926)',
        claim: 'Replaces psychologism with ontological logic: subjects appear inside three ascending predicate-places culminating in Absolute Nothingness.',
        transitionWhy: 'Tanabe then criticized Basho as overly static and contemplative.',
      },
      {
        stepNumber: 3,
        label: 'Historical World & Acting Intuition',
        thinkerOrText: 'Nishida, Philosophical Essays (1935–1940)',
        claim: 'Embodied historical creation ("from the made to the making") unites action and perception.',
        transitionWhy: 'In the final year of his life, Nishida brought this historical dialectic into direct dialogue with Pure Land and Zen.',
      },
      {
        stepNumber: 4,
        label: 'Contradictory Identity & Inverse Correspondence',
        thinkerOrText: 'Nishida, Bashoteki ronri to shūkyōteki sekaikan (1945)',
        claim: 'Via soku-hi and gyaku taiō, the finite self meets Absolute Nothingness precisely at its absolute self-negation.',
        transitionWhy: 'Bequeaths the foundational framework for Tanabe and Nishitani.',
      },
    ],
  },
  {
    id: 'chain-tanabe-specific-to-metanoetics',
    title: 'Tanabe’s Crisis Journey: From Specific Logic to Metanoetics',
    subfield: 'tanabe-metanoetics',
    arcSummary:
      'Charts Tanabe’s move from critiquing Nishida via the socio-historical Specific to his agonizing postwar confession in Zangedō.',
    synthesisTakeaway:
      'Tanabe’s metanoetics is the rarest phenomenon in twentieth-century philosophy: an entire metaphysical system rebuilt out of the author’s own moral-political failure.',
    linkedConceptIds: [
      'tanabe-critique-of-nishida',
      'tanabe-shu-no-ronri-specific',
      'tanabe-zangedo-metanoetics',
      'tanabe-zettai-baikai-mediation',
      'tanabe-shinran-tariki-philosophy',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Anti-Intuitionist Break',
        thinkerOrText: 'Tanabe, 1930s Nishida critiques',
        claim: 'Rejects immediate intuition of basho; insists Nothingness acts strictly via dialectical mediation.',
        transitionWhy: 'To concretize mediation in real human history, Tanabe needed a social middle term.',
      },
      {
        stepNumber: 2,
        label: 'The Logic of the Specific & Its Wartime Trap',
        thinkerOrText: 'Tanabe, Shu no ronri (1934–1940)',
        claim: 'Posits the Specific (society/state) between Universal and Individual—but wartime essays flirted with sacralizing the Japanese state.',
        transitionWhy: 'National defeat and moral guilt shattered Tanabe’s confidence in both state-logic and autonomous reason.',
      },
      {
        stepNumber: 3,
        label: 'Self-Shattering of Reason (Zangedō)',
        thinkerOrText: 'Tanabe, Zangedō toshite no tetsugaku (1946)',
        claim: 'Confesses the bankruptcy of self-powered reason (jiriki); philosophy dies and is reborn through repentance (zange).',
        transitionWhy: 'Reinterprets Shinran’s Pure Land soteriology as universal philosophical dialectic.',
      },
      {
        stepNumber: 4,
        label: 'Absolute Mediation & Tariki Dialectic',
        thinkerOrText: 'Tanabe, Zangedō & late works',
        claim: 'Nothingness operates strictly as zettai baikai—transforming guilt into ethical love across finite individuals.',
        transitionWhy: 'Prepares Nishitani’s generation to engage global existentialism.',
      },
    ],
  },
  {
    id: 'chain-nihilism-to-critical-buddhism',
    title: 'From European Nihilism to Śūnyatā and the Critical Buddhism Counter-Attack',
    subfield: 'nishitani-kyoto-dialogue',
    arcSummary:
      'Follows Nishitani’s constructive synthesis of Zen Śūnyatā against European nihilism, followed by Hakamaya and Matsumoto’s sharp Critical Buddhism challenge.',
    synthesisTakeaway:
      'Contemporary Japanese Buddhist philosophy turns on whether Śūnyatā/Zettai Mu is truly anti-essentialist interdependence or disguised topical monism.',
    linkedConceptIds: [
      'nishitani-nietzsche-heidegger-dialogue',
      'nishitani-great-doubt-ego-breakdown',
      'nishitani-nihility-vs-sunyata',
      'nishitani-circuminsessional-egoteki-sonyu',
      'critical-buddhism-dhatuvada-critique',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Diagnosis of Western Nihilism',
        thinkerOrText: 'Nishitani, Nihirizumu (1949)',
        claim: 'Science and secularization collapse Western teleology into Nietzschean and Sartrean nihility.',
        transitionWhy: 'Nishitani seeks an existential passage *through* nihilism rather than retreating to pre-modern dogma.',
      },
      {
        stepNumber: 2,
        label: 'Great Doubt & Standpoint of Śūnyatā',
        thinkerOrText: 'Nishitani, Shūkyō to wa nanika (1961)',
        claim: 'When Great Doubt shatters the ego, relative nihility empties into Śūnyatā and circuminsessional interpenetration.',
        transitionWhy: 'Decades later, scholars interrogated the political and doctrinal roots of Kyoto/hongaku metaphysics.',
      },
      {
        stepNumber: 3,
        label: 'Critical Buddhism’s Dhātu-vāda Indictment',
        thinkerOrText: 'Matsumoto (1989) & Hakamaya (1990)',
        claim: 'Charges that hongaku, Tathāgatagarbha, and basho posit an essentialist ground (dhātu-vāda) hostile to pratītyasamutpāda and social justice.',
        transitionWhy: 'Ignites ongoing global debate on whether relational emptiness survives the critique.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-annen-somoku-jobutsu',
    title: 'Annen’s Taimitsu Argument for the Buddhahood of Grasses and Trees (Sōmoku Jōbutsu)',
    subfield: 'nara-heian-scholasticism',
    proponent: 'Annen (五大院安然)',
    sourceWork: 'Shingonshū kyōjigi (T2396) & Shinjō sōmoku jōbutsu shiki',
    premises: [
      'P1: In Mahāvairocana’s Dharmakāya and Lotus Ekayāna truth, there is no ontological separation between sentient mind (shō) and insentient physical environment (ehō / eshō funi).',
      'P2: All insentient forms—grasses, trees, earth, and stones—share the exact same unobstructed Dharma-nature and Six Great Elements as Buddhas.',
      'P3: As Zhanran already argued in Jin’gangpi, Dharma-nature is non-dual and indivisible across sentient and insentient realms.',
    ],
    bridgeRule:
      'If Buddhahood is identical with universal Dharma-nature/Dharmakāya and matter is non-dual with mind, insentient nature cannot be excluded from Buddhahood.',
    conclusion:
      'Therefore, grasses and trees inherently possess Buddha-nature and manifest Buddhahood (sōmoku jōbutsu).',
    steelmanVersion:
      'Classical Abhidharma and Hossō reply that "awakening" (bodhi) presupposes intentional consciousness, moral volition (cetanā), and mental affliction to be purified—none of which stones or pines possess.',
    classicObjection:
      'How can a pine tree "arouse bodhicitta" or cultivate the six pāramitās if it lacks sensory cognition and karmic volition?',
    counterReply:
      'Annen distinguishes literal psychological striving from cosmic participation: grasses and trees manifest the four phases of bodhisattva life (sprouting, abiding, flowering, fruiting) within non-dual Dharmakāya resonance—or symbolically through sentient beings’ awakened perception.',
    seminarDebateMove:
      'Ask whether sōmoku jōbutsu promotes deep ecological ethics or anthropomorphizes plants by forcing them into human soteriological metaphors.',
    teachingAnalogy:
      'An ecosystem’s rivers and oaks don’t take monastic vows—yet like instruments in an orchestra, they already sound the symphony when the conductor (awakened mind) listens.',
  },
  {
    id: 'arg-kukai-sokushin-jobutsu',
    title: 'Kūkai’s Deduction of Sokushin Jōbutsu from Non-Dual Elements',
    subfield: 'kukai-shingon',
    proponent: 'Kūkai (Kōbō Daishi)',
    sourceWork: 'Sokushin jōbutsugi (T2428)',
    premises: [
      'P1: The Six Great Elements (earth, water, fire, wind, space, consciousness) are unobstructed and constitutively identical in both Dharmakāya Mahāvairocana and ordinary sentient beings.',
      'P2: The Four Mandalas (Mahā, Samaya, Dharma, Karma) are inseparable across the entire cosmos, and the practitioner’s body-speech-mind correspond directly to the Buddha’s Three Mysteries (sanmitsu).',
      'P3: Through mutual empowerment (kaji), the Buddha’s Three Mysteries resonate directly with the practitioner’s mudrā, mantra, and samādhi.',
    ],
    bridgeRule:
      'Where the constituent ontology of Buddha and practitioner is already non-dual and an active resonance technology (sanmitsu kaji) bridges them immediately, multi-kalpa temporal delay is unnecessary.',
    conclusion:
      'Therefore, Buddhahood can be realized directly in this very physical body (sokushin jōbutsu) rather than after three incalculable eons.',
    steelmanVersion:
      'Gradualist Mahāyāna insists that deep subconscious habitual tendencies (vāsanā) accumulated over beginningless lifetimes require vast temporal purification even if Dharma-nature is non-dual in principle.',
    classicObjection:
      'If one’s body is already made of the Six Great Elements of Mahāvairocana, why do most people still suffer greed, illness, and delusion?',
    counterReply:
      'Potential unity (rigyō) is latent, like gold hidden in ore; only disciplined initiation and sanmitsu kaji resonance actualize manifest awakening (kaji and kendoku sokushin jōbutsu).',
    seminarDebateMove:
      'Test the three levels of sokushin jōbutsu in Kūkai (principle, empowerment, manifest attainment) to show he avoids naive instantaneous complacency.',
    teachingAnalogy:
      'Radio waves already fill the room (principle), yet you still need a tuned receiver (sanmitsu kaji) to hear the broadcast clearly.',
  },
  {
    id: 'arg-hongaku-antinomian-deduction',
    title: 'The Medieval Hongaku Antinomian Syllogism & Its Rebuttal',
    subfield: 'hongaku-paradigm',
    proponent: 'Radicalized Medieval Tendai Hongaku Texts (and Kamakura Critics)',
    sourceWork: 'Kankō ruijū / Sanjūshika no kotogaki vs. Tannishō §13 / Dōgen',
    premises: [
      'P1: All phenomena—including mental afflictions (kleśa) and karmic actions—are already expressions of original enlightenment (shihō jissō / bonnō soku bodai).',
      'P2: Whatever is already fully awakened requires no gradual elimination or causal production to become Buddha.',
      'P3: Deliberate ethical striving or precept-keeping assumes an unawakened gap between delusion and enlightenment.',
    ],
    bridgeRule:
      'If moral effort presupposes a false dualism and awakening is already complete in every impulse, conventional discipline appears redundant.',
    conclusion:
      'Therefore (in extreme antinomian inference), one need neither eradicate passions nor adhere strictly to monastic precepts.',
    steelmanVersion:
      'Orthodox hongaku masters reply that "afflictions are awakening" is a contemplative realization of emptiness, never a license for ego-driven indulgence—which re-solidifies delusion.',
    classicObjection:
      'Doesn’t claiming "greed and harm are already Buddha" collapse the difference between compassionate bodhisattvas and violent predators?',
    counterReply:
      'Kamakura reformers exposed the flaw in P2–P3: Dōgen argued in Shōbōgenzō that precisely *because* enlightenment is original, authentic practice IS its continuous expression (shushō-ittō); Shinran insisted humans remain blinded by passions and need Amida’s Vow rather than pretending innate mastery.',
    seminarDebateMove:
      'Demonstrate how the exact same Premise 1 yields three wildly different outcomes: antinomian laxity, Dōgen’s continuous practice, or Shinran’s humility.',
    teachingAnalogy:
      'Saying "a master pianist’s music is inherent in the piano keys" does not mean banging random fists on the keyboard produces Chopin.',
  },
  {
    id: 'arg-honen-senchaku-argument',
    title: 'Hōnen’s Senchaku Argument for Exclusive Nenbutsu in Mappō',
    subfield: 'kamakura-reformation',
    proponent: 'Hōnen (法然)',
    sourceWork: 'Senchaku hongan nenbutsushū (T2608)',
    premises: [
      'P1: In the Latter Age of Dharma Decline (Mappō), ordinary beings lack the moral purity and meditative stamina required for the Path of Sages (shōdōmon).',
      'P2: A universal soteriological path must be both easy (igyō) and supreme/all-inclusive so no sentient being is excluded.',
      'P3: In the 18th Vow of the Larger Sukhāvatīvyūha Sūtra, Dharmākara (Amida) specifically selected vocal recitation of his Name (senju nenbutsu) over meditative and ethical prerequisites.',
    ],
    bridgeRule:
      'When an age’s existential capacity renders multi-practice gradualism impossible and an authoritative Buddha-vow explicitly selects one universal easy practice, mixing rival practices dilutes reliance on the Vow.',
    conclusion:
      'Therefore, practitioners in Mappō must set aside auxiliary practices (zōgyō) and rely exclusively on the vocal nenbutsu.',
    steelmanVersion:
      'Myōe Kōben (Zaijarin) countered that abandoning bodhicitta ("aspiration for enlightenment")—even in the name of Pure Land—severs the very heart of Mahāyāna Buddhism and contradicts the Larger Sūtra’s own praise of virtue.',
    classicObjection:
      'Does Hōnen’s rejection of miscellaneous practices imply disrespecting Śākyamuni’s moral precepts and the Lotus Sūtra?',
    counterReply:
      'Hōnen maintained that setting aside auxiliary practices as causal *means* to Pure Land birth is pedagogical triage for Mappō, not hatred of other Buddhas or permission to violate ethics.',
    seminarDebateMove:
      'Pair Hōnen’s Senchakushū directly against Myōe’s Zaijarin ("Tract Destroying Heresy") to show the high philosophical stakes of the 1207–1212 polemic.',
    teachingAnalogy:
      'If a hospital evacuates during a flood, prioritizing the single working ambulance doesn’t mean the doctors despise orthopedic physical therapy.',
  },
  {
    id: 'arg-nichiren-honzon-argument',
    title: 'Nichiren’s Argument for the Gohonzon & Daimoku Over Meditative Ichinen Sanzen',
    subfield: 'kamakura-reformation',
    proponent: 'Nichiren (日蓮)',
    sourceWork: 'Kanjin no honzon shō (T2692)',
    premises: [
      'P1: Zhiyi’s meditative contemplation of ichinen sanzen (three thousand realms in one thought-moment) was designed for the Former/Middle Dharma Ages and demands extraordinary contemplative rigor.',
      'P2: In Mappō, ordinary people cannot sustain Zhiyi’s meditative insight through unaided mental concentration.',
      'P3: In Lotus Sūtra Chapter 16 (Honmon), the Eternal Śākyamuni embeds the entirety of his causal practice and resultant Buddhahood within the five characters Myōhō Renge Kyō.',
    ],
    bridgeRule:
      'Whatever objectively embodies the Eternal Buddha’s unified cause-and-effect in Mappō and activates ichinen sanzen through faith replaces difficult subjective meditation.',
    conclusion:
      'Therefore, devotion to the calligraphic Gohonzon and chanting Namu Myōhō Renge Kyō constitute the true "observation of the mind" (kanjin) for Mappō.',
    steelmanVersion:
      'Traditional Mount Hiei Tendai objected that reducing the twenty-eight-chapter Lotus Sūtra and its meditative richness to a five-character title risks fetishizing a mantra.',
    classicObjection:
      'How can chanting a sūtra’s title without understanding its scholastic commentary count as supreme wisdom?',
    counterReply:
      'Nichiren argues via the Lotus Sūtra’s "faith in place of wisdom" (ishin daie): just as a sick infant recovers from medicine without knowing chemistry, chanting daimoku with faith in the Gohonzon embodies the Buddha’s wisdom directly.',
    seminarDebateMove:
      'Compare Nichiren’s "faith replacing wisdom" (ishin daie) directly with Shinran’s gifted shinjin—two rival Mappō translations of Mahāyāna praxis.',
    teachingAnalogy:
      'A seed contains the genetic code of a towering cedar; chanting the daimoku is planting the living seed rather than dissecting timber anatomy.',
  },
  {
    id: 'arg-nishida-predicate-basho',
    title: 'Nishida’s Predicate-Logic Argument Against Substance Ontology',
    subfield: 'nishida-basho',
    proponent: 'Nishida Kitarō',
    sourceWork: 'Basho (1926)',
    premises: [
      'P1: In Aristotelian ontology, ultimate reality is identified with primary substance—a grammatical subject (hypokeimenon) that underlies predicates and cannot itself become a predicate.',
      'P2: However, any objectified "subject" (including Kant’s transcendental ego when reflected upon) is already known *within* an enveloping horizon of consciousness/intelligibility.',
      'P3: What enables both knowing subject and known object to appear can never itself be turned into an objectified thing inside the field without infinite regress.',
    ],
    bridgeRule:
      'To halt infinite regress and account for the horizon of intelligibility itself, grounding must shift from an enclosed grammatical subject to the infinitely enveloping non-objectifiable predicate-field (basho).',
    conclusion:
      'Therefore, ultimate reality is not a substantial Being-subject, but the Basho of Absolute Nothingness.',
    steelmanVersion:
      'Aristotelians and analytic metaphysicians counter that predicates are merely properties or universals dependent on concrete individuals (tropes/substances); treating a predicate-horizon as primary risks reifying linguistic syntax.',
    classicObjection:
      'If Absolute Nothingness cannot be made a grammatical subject, how are you currently talking and making assertions *about* it?',
    counterReply:
      'Nishida admits the paradox: philosophical language always objectifies basho into a "subject" of discourse—which is why logical discourse about basho must continually self-negate (via soku-hi) rather than pretend to capture Nothingness as an entity.',
    seminarDebateMove:
      'Compare this self-referential paradox directly with Nāgārjuna’s Vigrahavyāvartanī ("my words too are empty") and Wittgenstein’s Tractatus ladder.',
    teachingAnalogy:
      'You can photograph everything inside the frame, and even photograph another camera—but the visual field *as such* never sits inside the frame as one more object.',
  },
  {
    id: 'arg-tanabe-anti-nishida-mediation',
    title: 'Tanabe’s Dialectical Refutation of Unmediated Intuition (Zettai Baikai)',
    subfield: 'tanabe-metanoetics',
    proponent: 'Tanabe Hajime',
    sourceWork: 'Zangedō toshite no tetsugaku (1946)',
    premises: [
      'P1: If Absolute Nothingness is grasped through direct mystical or acting intuition—even as an enveloping "basho"—it becomes an immediate positive presence for the contemplator.',
      'P2: Any immediate positive presence stands outside historical conflict and negates the necessity of real moral struggle and social mediation.',
      'P3: True Absolute Nothingness cannot be a static container or immediate aesthetic datum; it can exist only in the act of negating every self-sufficient claim of finite beings.',
    ],
    bridgeRule:
      'Only that which operates purely through negating and mediating finite terms avoids collapsing back into an absolutized Being.',
    conclusion:
      'Therefore, Nishida’s Logic of Basho must be replaced by Absolute Mediation (zettai baikai) grounded in metanoetic repentance (zangedō).',
    steelmanVersion:
      'Nishida defenders respond that Tanabe caricatures basho: Nishida’s "absolutely contradictory self-identity" already builds mutual negation into the very core of the historical world and never posits a passive Plotinian One.',
    classicObjection:
      'If everything is mediated infinitely without any immediacy at all, how does action ever begin, and doesn’t absolute mediation become an empty endless deferral?',
    counterReply:
      'Tanabe answers via religious conversion (tariki): mediation breaks the deadlock not by human willpower, but through the transformative event of repentance where death-of-ego turns immediately into ethical action-in-grace.',
    seminarDebateMove:
      'Highlight how both thinkers claim to be more faithful to Śūnyatā: Nishida via non-dual place, Tanabe via non-self-sufficient mediation.',
    teachingAnalogy:
      'Nishida points to the clear sky embracing the storm; Tanabe insists there is no separate sky apart from the lightning discharging between storm clouds.',
  },
  {
    id: 'arg-nishitani-overcoming-nihilism',
    title: 'Nishitani’s Argument That Only Śūnyatā Overcomes Modern Nihilism',
    subfield: 'nishitani-kyoto-dialogue',
    proponent: 'Nishitani Keiji',
    sourceWork: 'Shūkyō to wa nanika (1961)',
    premises: [
      'P1: Modern scientific mechanism and the collapse of traditional metaphysics strip the world of intrinsic teleology, confronting humanity with an abyss of meaninglessness (nihility / kūmu).',
      'P2: Existential thinkers like Sartre and Nietzsche confront this abyss, yet still experience nihility as an alien void standing *over against* an isolated affirming or choosing ego.',
      'P3: As long as the ego remains intact outside the void, nihilism is merely endured or defied heroically—never truly overcome.',
    ],
    bridgeRule:
      'Nihilism is overcome only when the ego itself undergoes the Great Doubt and empties into non-dual Śūnyatā, transforming the void from an alien abyss into the home-ground of things.',
    conclusion:
      'Therefore, neither traditional theism nor heroic existential defiance, but the Standpoint of Śūnyatā alone resolves modern nihilism.',
    steelmanVersion:
      'Secular humanists and existentialists reply that projecting "Śūnyatā" as cosmic reconciliation risks romanticizing suffering or smoothing over the absurd resistance of brute historical evil.',
    classicObjection:
      'How does Nishitani’s "home-ground" of Śūnyatā differ from passive resignation to a meaningless mechanistic universe?',
    counterReply:
      'Because on the field of Śūnyatā, things lose illusory substantial isolation and reveal circuminsessional interpenetration (egoteki sōnyū)—giving birth to concrete moral responsibility (mahākaruṇā) rather than Stoic detachment.',
    seminarDebateMove:
      'Ask students whether Sartre’s "condemned to be free" actually preserves more political urgency or more egoic alienation than Nishitani’s Śūnyatā.',
    teachingAnalogy:
      'A swimmer panicking over a bottomless trench (nihility) vs. discovering buoyancy itself holds you up effortlessly once you stop thrashing (Śūnyatā).',
  },
  {
    id: 'arg-critical-buddhism-dhatuvada',
    title: 'Critical Buddhism’s Anti-Essentialist Argument Against Hongaku & Kyoto Basho',
    subfield: 'nishitani-kyoto-dialogue',
    proponent: 'Matsumoto Shirō & Hakamaya Noriaki',
    sourceWork: 'Engi to kū (1989) & Hihan Bukkyō (1990)',
    premises: [
      'P1: Authentic Buddhism is defined by Śākyamuni’s discoveries of non-self (anātman) and linear/relational dependent origination (pratītyasamutpāda), together with critical discrimination (vikalpa / prajñā) capable of judging injustice.',
      'P2: Any ontology that posits a single underlying generative locus (dhātu) from which phenomena arise—even called Buddha-nature, hongaku, or Absolute Nothingness-basho—exhibits the structural form of substantialist dhātu-vāda.',
      'P3: Historical Japanese hongaku and Kyoto rhetoric ("all is already originally enlightened / mutually harmonious") repeatedly functioned ideologically to sanctify feudal hierarchy, discriminate against outcastes, and rationalize wartime imperialism.',
    ],
    bridgeRule:
      'A doctrine that violates dependent origination structurally and pacifies critical moral resistance historically cannot qualify as authentic Buddhism.',
    conclusion:
      'Therefore, Tathāgatagarbha, medieval hongaku, and Kyoto School basho philosophy must be rejected as non-Buddhist dhātu-vāda.',
    steelmanVersion:
      'Defenders (Sallie King, Dan Lusthaus, Jacqueline Stone, Kyoto scholars) argue Matsumoto conflates *ontological substratum* with *soteriological potential/emptiness*: neither Tathāgatagarbha (properly read) nor self-negating Zettai Mu posits a static generating thing (dhātu).',
    classicObjection:
      'Does Hakamaya’s strict definition of "true Buddhism" commit the exact essentialist fallacy ("one timeless true essence of Buddhism") that Critical Buddhism condemns?',
    counterReply:
      'Hakamaya replies that critical rationalism is a normative ethical commitment, not a metaphysical substance—yet critics continue debating whether Hihan Bukkyō throws out the liberating ecological and existential baby with the ideological bathwater.',
    seminarDebateMove:
      'Have students test whether Nishida’s "self-negating Nothingness" passes or fails Matsumoto’s exact structural test for dhātu-vāda.',
    teachingAnalogy:
      'Like a constitutional lawyer arguing that romantic metaphors of "innate national harmony" quietly gut the civil-rights protections written into the original charter.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'proto-shingon-kengyo-mikkyo',
    title: 'Protocol for Separating Shingon Mikkyō from Exoteric Mahāyāna & Later Tantra',
    subfield: 'kukai-shingon',
    purpose:
      'Prevent category errors when comparing Kūkai’s Shingon to Huayan/Tiantai on one side and Indo-Tibetan Highest Yoga Tantra on the other.',
    steps: [
      {
        phase: '1. Audit the Speaker Criterion (Hosshin Seppō)',
        operation:
          'Check whether the text attributes ultimate teaching to accommodated Nirmāṇakāya/Saṃbhogakāya forms or directly to the Dharmakāya Mahāvairocana.',
        edgeCaseFailure:
          'Assuming "Dharmakāya is always silent" applies universally across all Mahāyāna.',
      },
      {
        phase: '2. Map Element–Mystery Mechanics (Rokudai + Sanmitsu)',
        operation:
          'Verify how physical elements plus consciousness (rokudai) link with mudrā, mantra, and samādhi (sanmitsu kaji) to achieve sokushin jōbutsu.',
        edgeCaseFailure:
          'Reducing sokushin jōbutsu to anti-ritual spontaneous Zen or non-ritual materialism.',
      },
      {
        phase: '3. Distinguish Tang Yogācāra-Tantra from Anuttarayogatantra',
        operation:
          'Check whether the ritual repertoire comes from mid-Tang Mahāvairocana / Vajraśekhara lineages (no sexual completion-stage yogas) or later Indian yoginī tantras.',
        edgeCaseFailure:
          'Projecting Tibetan Kālacakra/Hevajra sexual-channel practices onto orthodox Japanese Shingon (except fringe medieval Tachikawa-ryū).',
      },
    ],
    workedCase: {
      scenario:
        'A student claims: "Kūkai’s Shingon is basically Tibetan Vajrayāna translated into Japanese, teaching sexual bliss-emptiness beyond monastic rules."',
      diagnosis:
        'Step 3 immediately catches the historical confusion: Kūkai transmitted Tang mid-period Yoga/Caryā tantra (Ryōbu Mandara) emphasizing monastic purity, Siddhaṃ mantras, and fire/empowerment rituals—distinct from later Indo-Tibetan Highest Yoga Tantra (and medieval Tachikawa-ryū was condemned by orthodox Shingon).',
    },
    applyInDebateOrTeaching:
      'Use whenever situating Japanese mikkyō inside global Vajrayāna studies.',
  },
  {
    id: 'proto-hongaku-vs-kamakura',
    title: 'Protocol for Distinguishing Hongaku Immanence from Kamakura Reform Responses',
    subfield: 'hongaku-paradigm',
    purpose:
      'Accurately diagnose whether a medieval Japanese passage reflects Tendai hongaku complacency, Dōgen’s practice-enlightenment, Shinran’s tariki, or Nichiren’s Honzon.',
    steps: [
      {
        phase: '1. Identify the Locus of Awakening',
        operation:
          'Ask: Is awakening located in every ordinary phenomenon/human mind automatically (hongaku), in the embodied act of zazen (Dōgen), in Amida’s gifted shinjin (Shinran), or in faith-chanting before the Gohonzon (Nichiren)?',
        edgeCaseFailure:
          'Grouping all four under vague "Japanese non-duality."',
      },
      {
        phase: '2. Check the Status of Moral Incapacity & Practice',
        operation:
          'Determine whether gradual moral/ritual discipline is declared superfluous (radical hongaku), indispensable as expression (Dōgen), helpless as cause yet grateful as response (Shinran), or channeled into prophetic daimoku (Nichiren).',
        edgeCaseFailure:
          'Confusing Shinran’s abandonment of self-power merit with medieval hongaku antinomianism.',
      },
      {
        phase: '3. Inspect the Relation to Insentient Nature',
        operation:
          'Verify whether grasses and trees are invoked as innate Buddhas (Annen/hongaku) or through practice-presencing (Dōgen’s mountains and waters).',
        edgeCaseFailure:
          'Equating all Japanese nature imagery with Shinto animism.',
      },
    ],
    workedCase: {
      scenario:
        'An essay argues: "Since Shinran says even the evil person is saved and jinen hōni works naturally, Shinran is just repeating medieval Tendai hongaku without any change."',
      diagnosis:
        'Step 1 & Step 2 refute the conflation: medieval hongaku locates perfection natively in the human mind/phenomena (risking egoic complacency), whereas Shinran insists human beings are utterly incapable bonbu whose rescue comes solely from Amida’s transferred Vow (tariki)—and explicitly rejects zōaku muge.',
    },
    applyInDebateOrTeaching:
      'Essential for comparative exams on Kamakura Buddhism.',
  },
  {
    id: 'proto-shinran-jiriki-audit',
    title: 'Protocol for Auditing Subtle Jiriki Relapses in Pure Land Soteriology',
    subfield: 'kamakura-reformation',
    purpose:
      'Identify hidden forms of self-power (hakarai / jiriki) inside Pure Land formulations using Shinran’s Kyōgyōshinshū and Tannishō.',
    steps: [
      {
        phase: '1. Audit the Causal Agent of Faith (Shinjin)',
        operation:
          'Check whether faith is described as the believer’s psychological effort ("I must believe harder") or as Amida’s transferred mind (ekō).',
        edgeCaseFailure:
          'Treating shinjin as an inner human qualification earned to trigger Amida’s response.',
      },
      {
        phase: '2. Audit the Role of Vocal Recitation & Counting',
        operation:
          'Determine whether saying Namu Amida Butsu is used instrumentally to accumulate merit/guarantee deathbed lucidity or expressed spontaneously in gratitude after settled shinjin (shōjōju).',
        edgeCaseFailure:
          'Assuming Shinran rejected saying the nenbutsu—he treasured it as gratitude, not causal currency.',
      },
      {
        phase: '3. Screen for Reverse Pride (Zōaku Muge)',
        operation:
          'Verify that recognition of helplessness does not flip into calculating sin ("Amida will forgive me anyway").',
        edgeCaseFailure:
          'Misreading akunin shōki as antinomian permission.',
      },
    ],
    workedCase: {
      scenario:
        'A practitioner asks: "Shouldn’t I try to keep my mind completely calm and recite nenbutsu one hundred thousand times before dying so Amida comes to welcome me?"',
      diagnosis:
        'Step 1 & 2 expose a classic jiriki relapse: waiting for deathbed mental purity (raikō / rinjū shōnen) and counting recitations as causal currency contradicts Shinran’s teaching that Amida’s ekō settles shōjōju right now in ordinary life.',
    },
    applyInDebateOrTeaching:
      'Clarifies the exact doctrinal fracture separating Hōnen’s later literalist disciples from Shinran.',
  },
  {
    id: 'proto-nishida-vs-tanabe',
    title: 'Protocol for Adjudicating Nishida vs. Tanabe on Absolute Nothingness',
    subfield: 'tanabe-metanoetics',
    purpose:
      'Systematically distinguish Nishida’s basho/acting-intuition framework from Tanabe’s specific/metanoetic mediation framework.',
    steps: [
      {
        phase: '1. Check the Primary Mode of Access',
        operation:
          'Ask whether Nothingness is disclosed as an enveloping experiential/logical place (Nishida’s basho / kōiteki chokkan) or exclusively through dialectical crisis and repentance (Tanabe’s zangedō / zettai baikai).',
        edgeCaseFailure:
          'Lumping Nishida and Tanabe into a single homogeneous "Kyoto doctrine."',
      },
      {
        phase: '2. Examine the Social Middle Term',
        operation:
          'Identify whether the relation links Individual ↔ Historical World directly (Nishida’s focal points) or passes through a triadic Universal–Specific–Individual structure (Tanabe’s shu).',
        edgeCaseFailure:
          'Overlooking how Tanabe’s Specific created both sharper sociology and deeper wartime peril.',
      },
      {
        phase: '3. Identify the Dominant Buddhist Paradigm',
        operation:
          'Notice whether the thinker leans toward Zen immediacy + soku-hi (Nishida) or Shinran’s Pure Land tariki + guilt (Tanabe).',
        edgeCaseFailure:
          'Forgetting Nishida’s own 1945 turn toward Shinran in gyaku taiō.',
      },
    ],
    workedCase: {
      scenario:
        'A textbook claims: "Tanabe Hajime simply repeated Nishida’s Logic of Basho and applied it to politics."',
      diagnosis:
        'Steps 1–3 refute this completely: Tanabe attacked basho as neo-Plotinian intuitionism, inserted the Logic of the Specific, and after WWII rebuilt philosophy around Shinran-inspired metanoetics and absolute mediation precisely against Nishida’s immediacy.',
    },
    applyInDebateOrTeaching:
      'Indispensable for graduate seminars on twentieth-century Japanese philosophy.',
  },
  {
    id: 'proto-nishitani-critical-buddhism',
    title: 'Protocol for Stress-Testing Kyoto Śūnyatā Against Critical Buddhism',
    subfield: 'nishitani-kyoto-dialogue',
    purpose:
      'Evaluate whether a Buddhist/Kyoto claim survives Matsumoto and Hakamaya’s dhātu-vāda and ethical-ideological critiques.',
    steps: [
      {
        phase: '1. Run the Dhātu-vāda Structural Check',
        operation:
          'Ask: Does the text treat emptiness/nothingness/Buddha-nature as a generative substantial ground (locus) producing phenomena, or strictly as non-substantial interdependent emptiness (pratītyasamutpāda)?',
        edgeCaseFailure:
          'Confusing metaphorical spatial words ("field," "place") automatically with substantial ontology without checking self-negation clauses.',
      },
      {
        phase: '2. Run the Critical Discrimination (Vikalpa / Ethics) Check',
        operation:
          'Test whether the non-dual claim preserves moral capacity to condemn social oppression and state violence, or numbs critique by declaring status quo "already suchness."',
        edgeCaseFailure:
          'Defending sublime metaphysics while ignoring real-world historical complicity.',
      },
      {
        phase: '3. Check for Counter-Essentialism in the Critic',
        operation:
          'Assess whether Critical Buddhism’s own criterion ("true Buddhism = X") avoids dogmatic historical purism.',
        edgeCaseFailure:
          'Treating Critical Buddhism as an infallible final verdict rather than a vital hermeneutic corrective.',
      },
    ],
    workedCase: {
      scenario:
        'Evaluate Nishitani’s statement: "On the field of Śūnyatā, every thing stands on its own home-ground (jitai) in circuminsessional interpenetration."',
      diagnosis:
        'Step 1 notes that "home-ground" and "field" trigger Critical Buddhism’s dhātu-vāda alarm; yet Nishitani explicitly defines jitai as non-substantial self-emptying into all other things (pratītyasamutpāda). Step 2 remains the live tension: does Nishitani’s pre-1945 political rhetoric show insufficient critical ethical barrier even if his 1961 metaphysics escapes pure substantialism?',
    },
    applyInDebateOrTeaching:
      'Frames advanced debates uniting medieval hongaku studies with modern global Buddhist ethics.',
  },
];

export const addedWisdom: string[] = [
  'Nara’s Six Schools proved that deep doctrinal disagreement—Hossō idealism vs. Sanron emptiness—can coexist inside shared monastic walls.',
  'Saichō’s genius was seeing that metaphysics has institutional teeth: universal Ekayāna meant nothing until Mount Hiei won its own ordination platform.',
  'Taimitsu shows that traditions borrow fiercely from their rivals in order to survive: Tendai mastered esoteric ritual precisely to keep the Lotus supreme.',
  'For Kūkai, the body is neither an obstacle to escape nor an illusion to despise; it is the six-element instrument tuned to cosmic Dharmakāya.',
  'Kūkai’s Jūjūshinron ranks rival philosophies like ascending floors of an observatory—honoring every view while reserving the panoramic roof for Shingon.',
  'Sōmoku jōbutsu radicalized compassion beyond animal psychology: even mountains, pines, and stones belong to the Dharma’s living resonance.',
  'Medieval hongaku teaches a perennial spiritual truth and peril: affirming everyday reality heals dualism, yet without moral rigor it invites complacency.',
  'Hōnen’s Mappō diagnosis was sociological realism disguised as eschatology: elite monastic mastery could never rescue exhausted commoners.',
  'Shinran’s stroke of genius was realizing that turning faith into human willpower secretly rebuilds the very ego-pride Pure Land set out to dismantle.',
  'Akunin shōki is not a license for cruelty; it is a diagnostic mirror exposing how moral self-satisfaction locks the door against grace.',
  'In Shinran’s ōsō and gensō ekō, the Pure Land is never an escape hatch from history—Amida sends awakened beings straight back into saṃsāra.',
  'Nichiren compressed an entire library of Tiantai scholasticism into a five-character chant and a sheet of calligraphy so ordinary people could hold the cosmos.',
  'Risshō Ankokuron reminds every tradition that when religion flatters corrupt power instead of speaking truth, the whole land pays the price.',
  'Nishida’s Pure Experience didn’t deny science or logic—it asked what undivided awareness allows subjects and objects to split apart in the first place.',
  'Flipping Aristotle from subject-substance to predicate-basho is Nishida’s quiet Copernican revolution in comparative ontology.',
  'Relative nothingness is merely an empty room; Absolute Nothingness is the openness that lets rooms, furniture, and empty spaces appear.',
  'Tanabe’s Zangedō proves that philosophical greatness includes knowing when to confess that your own previous system failed history.',
  'Nishitani taught the modern world that nihilism is not too much emptiness—it is stopping halfway in an abyss still haunted by a clinging ego.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'ts-nara-heian',
    topic: 'Why Saichō’s Debate with Tokuitsu Still Matters',
    subfield: 'nara-heian-scholasticism',
    noviceExplanation:
      'Imagine two teachers arguing about whether every single student in a school has the potential to graduate (Saichō), or whether some students simply lack the innate capacity no matter what (Tokuitsu). Saichō fought to win Mount Hiei its own independent charter so Tendai could teach universal Buddhahood without Nara’s gatekeeping.',
    expertDefense:
      'The Saichō–Tokuitsu controversy (815–821) turns on scriptural hermeneutics (Lotus Sūtra Ekayāna vs. Saṃdhinirmocana Sūtra Triyāna) and Yogācāra seed theory (bīja / pañcagotra). Saichō’s triumph secured Ekayāna universalism as the normative horizon of Japanese Mahāyāna while motivating his Brahmajāla ordination reform in Kenkairon.',
    socraticSequence: [
      'If two canonical Mahāyāna sūtras disagree on whether everyone can become a Buddha, how do you decide which one is provisional and which is definitive?',
      'Why might Tokuitsu think empirical moral differences across people support fixed spiritual lineages (gotra)?',
      'Once Saichō insists every monk is already walking the One Buddha Vehicle, why does taking a "Hīnayāna" 250-precept ordination at Tōdai-ji become philosophically intolerable?',
    ],
    memorableAnalogy:
      'Tokuitsu sees spiritual capacities like distinct metal alloys—some can never become gold; Saichō sees them like unpolished diamonds covered by varying thickness of mud.',
    commonAudienceTrap:
      'Assuming Nara’s Six Schools were hostile exclusive churches rather than academic guilds, or thinking Saichō rejected monastic discipline when he actually instituted stricter twelve-year Hiei training.',
  },
  {
    id: 'ts-kukai-shingon',
    topic: 'Hosshin Seppō & Sokushin Jōbutsu in Kūkai',
    subfield: 'kukai-shingon',
    noviceExplanation:
      'Most Buddhist schools say ultimate truth cannot be spoken directly, so historical teachers have to translate it into simplified stories. Kūkai flips that around: the ultimate cosmic Buddha (Dharmakāya) is speaking directly right now through all colors, sounds, and our physical elements—and by tuning body, speech, and mind via mudrā, mantra, and meditation, this very body awakens.',
    expertDefense:
      'In Benkenmitsu nikyōron and Sokushin jōbutsugi, Kūkai establishes hosshin seppō (self-enjoyment Dharmakāya preaching) anchored in cosmic semiotics (shōji jissō) and the non-duality of the Six Great Elements (rokudai). Mutual empowerment (sanmitsu kaji) collapses the gulf between mundane embodiment and Buddhahood without abandoning ritual precision.',
    socraticSequence: [
      'If ultimate truth is utterly beyond words and forms, how can ritual art, mantra, or language ever connect you to it?',
      'Why did Kūkai add "consciousness" as the sixth element alongside earth, water, fire, wind, and space?',
      'How does kaji ("sunlight shining onto clear water") avoid reducing awakening to either unaided willpower or passive magic?',
    ],
    memorableAnalogy:
      'Exoteric Buddhism is reading a translated owner’s manual; Shingon is plugging your body-speech-mind directly into the cosmic power grid via three-pronged resonance.',
    commonAudienceTrap:
      'Confusing Kūkai’s embodied sokushin jōbutsu with later Tibetan sexual completion-stage tantra or anti-ritual Zen spontaneity.',
  },
  {
    id: 'ts-hongaku',
    topic: 'The Beauty and Danger of Medieval Hongaku',
    subfield: 'hongaku-paradigm',
    noviceExplanation:
      'Hongaku means "original enlightenment": instead of climbing a million-year ladder to become Buddha someday, medieval Tendai taught that you, the mountains, and even weeds and pebbles are already awakened right now. That inspired breathtaking nature poetry—yet also created a huge problem: if we are already Buddha, why bother practicing or keeping moral rules?',
    expertDefense:
      'Rooted in the Awakening of Faith and Lotus Chapter 2 (shihō jissō), medieval Tendai kuden lineages radicalized innate awakening by elevating concrete phenomena (ji) over abstract principle (ri) and extending Buddhahood to insentient nature (sōmoku jōbutsu). This non-dual immanence directly catalyzed Kamakura reforms and later provoked Critical Buddhism’s dhātu-vāda critique.',
    socraticSequence: [
      'If you tell a struggling monk that delusion and awakening are already non-dual, what positive freedom does that give him—and what dangerous excuse?',
      'How can a pine tree or pebble "attain Buddhahood" if it doesn’t have a thinking mind?',
      'Why did Dōgen, Shinran, and Nichiren all leave Mount Hiei yet carry pieces of hongaku thinking with them?',
    ],
    memorableAnalogy:
      'Telling a musician "perfect harmony is already inside every violin string" can inspire fearless artistry—or convince a lazy student never to practice scales.',
    commonAudienceTrap:
      'Thinking hongaku was invented by Zen rather than medieval Tendai, or ignoring how deeply it shaped Japanese aesthetics and Kamakura reactions.',
  },
  {
    id: 'ts-kamakura-shinran-nichiren',
    topic: 'Shinjin, Akunin Shōki & Mappō Single-Practice Shifts',
    subfield: 'kamakura-reformation',
    noviceExplanation:
      'During Japan’s turbulent Kamakura era, people believed history had entered Mappō—a dark age when nobody had the purity for complex monastic enlightenment. Hōnen said: drop everything else and just call Amida’s name. His disciple Shinran went even deeper: even your trust (shinjin) is Amida’s gift, so the person who knows they are morally helpless surrenders most completely (akunin shōki).',
    expertDefense:
      'In Kyōgyōshinshū and Tannishō, Shinran deconstructs residual jiriki inside Hōnen’s movement by locating shinjin in Amida’s bidirectional ekō (ōsō and gensō), culminating in non-calculating naturalness (jinen hōni). Simultaneously, Nichiren answered Mappō with Risshō Ankokuron’s prophetic critique and concrete actualization of ichinen sanzen in the Gohonzon and daimoku.',
    socraticSequence: [
      'If Hōnen already dropped monastic rituals for the simple vocal nenbutsu, how could counting nenbutsu recitations become another form of egoic self-power?',
      'Why does Shinran say "even a good person is saved—how much more the evil person," yet forbid deliberately doing evil?',
      'How do Shinran’s Pure Land trust and Nichiren’s Gohonzon/daimoku represent mirror-image solutions to the exact same Mappō diagnosis?',
    ],
    memorableAnalogy:
      'When a drowning swimmer stops thrashing and trusts the lifeguard’s grip, that surrender isn’t an extra athletic stroke—and it certainly doesn’t mean swimming into sharks on purpose.',
    commonAudienceTrap:
      'Translating shinjin as self-powered psychological belief, or reading akunin shōki as antinomian celebration of wrongdoing.',
  },
  {
    id: 'ts-nishida-basho',
    topic: 'Nishida’s Logic of Basho & Absolute Nothingness',
    subfield: 'nishida-basho',
    noviceExplanation:
      'Western philosophy usually starts with solid "things" (substances) or a detached "I" looking out at objects. Nishida flips the camera: before "I" and "object" split apart, there is Pure Experience; and logically, any thing can only appear inside an open Place or Field (basho). The ultimate field isn’t a giant invisible thing—it is Absolute Nothingness, an open space where everything co-exists by mutually negating and shaping one another.',
    expertDefense:
      'In Basho (1926) and his 1945 essay, Nishida inverts Aristotle’s hypokeimenon into predicate-field logic across three tiers (Being, Relative Nothingness, Absolute Nothingness), grounding historical reality in acting intuition (kōiteki chokkan), soku-hi contradictory self-identity (zettai mujunteki jiko dōitsu), and inverse correspondence (gyaku taiō).',
    socraticSequence: [
      'When you say "this leaf is green," why does Nishida argue the enveloping horizon ("color/experience") is logically prior to the isolated "leaf"?',
      'What is the crucial difference between an empty cardboard box (relative nothingness) and Absolute Nothingness?',
      'How does "A is A because A is not-A" let One and Many coexist without melting individuals into one bland blob?',
    ],
    memorableAnalogy:
      'A mirror or open sky lets clouds, mountains, and colors appear vividly without itself being one more colored object crowding the canvas.',
    commonAudienceTrap:
      'Equating Zettai Mu with nihilistic emptiness (privation) or with a disguised Spinozist/Neo-Platonic super-substance.',
  },
  {
    id: 'ts-tanabe-metanoetics',
    topic: 'Tanabe’s Critique of Nishida & Philosophy as Metanoetics',
    subfield: 'tanabe-metanoetics',
    noviceExplanation:
      'Tanabe Hajime—Nishida’s brilliant colleague and critic—worried that "contemplating Absolute Nothingness" lets philosophers float above messy political guilt and moral struggle. After World War II devastated Japan and exposed his own wartime compromises, Tanabe declared that proud human reason (jiriki) must shatter in repentance (zange) so philosophy can be reborn through Other-Power (tariki).',
    expertDefense:
      'Tracing Tanabe from Shu no ronri (1934–40) to Zangedō toshite no tetsugaku (1946), his decisive move is replacing Nishida’s intuitive basho with Absolute Mediation (zettai baikai): Nothingness has zero immediate presence and exists solely by negating finite particulars through historical crisis and Shinran-modeled tariki conversion.',
    socraticSequence: [
      'Why did Tanabe argue that claiming to "intuit" Absolute Nothingness turns Nothingness back into a static object of Being?',
      'How did Tanabe’s Logic of the Specific expose both the necessity of community/nation and the lethal danger of absolutizing the state?',
      'What makes Zangedō remain rigorous philosophy rather than a retreat into anti-intellectual religious dogma?',
    ],
    memorableAnalogy:
      'Nishida looks at the serene ocean from the lighthouse; Tanabe insists philosophy only happens inside the shipwreck where self-reliant navigation breaks and rescue comes from beyond.',
    commonAudienceTrap:
      'Treating the Kyoto School as a single monolithic voice or dismissing Tanabe’s metanoetics as non-philosophical piety.',
  },
  {
    id: 'ts-nishitani-critical',
    topic: 'Nishitani on Nihilism vs. Critical Buddhism’s Challenge',
    subfield: 'nishitani-kyoto-dialogue',
    noviceExplanation:
      'Nishitani Keiji asked why modern science and existentialism leave people staring into a bleak void (nihility): because even when you say "life has no meaning," a lonely ego is still clinging at the edge of the pit. True Buddhist emptiness (Śūnyatā) empties the ego itself so things shine back to life in mutual connection. Yet later Japanese Critical Buddhists fired back: does talking about a "field of emptiness" quietly bring back essentialism and numb political protest?',
    expertDefense:
      'In Shūkyō to wa nanika (1961), Nishitani tracks Consciousness → Nihility (Nietzsche/Sartre) → Śūnyatā via the Great Doubt and circuminsessional interpenetration (egoteki sōnyū). Against this, Hakamaya and Matsumoto (Hihan Bukkyō) charge hongaku, Tathāgatagarbha, and Kyoto basho with dhātu-vāda essentialism and historical complicity—sparking today’s defining intra-Buddhist debate.',
    socraticSequence: [
      'Why does Nishitani say Sartre and Nietzsche stand on "nihility" rather than "Śūnyatā" even though both reject traditional metaphysics?',
      'In egoteki sōnyū, how does fire stay distinctly fire while being completely interdependent with water and air?',
      'If Matsumoto says "any underlying field/locus is non-Buddhist dhātu-vāda," how can a Kyoto defender reply—and where does Critical Buddhism’s ethical critique still sting?',
    ],
    memorableAnalogy:
      'Nihility is realizing you’re suspended over a canyon with a frayed rope; Śūnyatā is growing wings—while Critical Buddhism warns against pretending the canyon itself proves every social injustice is "already enlightened."',
    commonAudienceTrap:
      'Conflating Nishitani’s Śūnyatā with existential nihilism, or taking Critical Buddhism’s polemic as uncontested consensus.',
  },
];
