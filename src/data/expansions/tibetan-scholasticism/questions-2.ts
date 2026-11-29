import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart2: ExamQuestion[] = [
  // Subfield 1: nga-dar-phyi-dar (151..164)
  {
    id: 'ts-q151',
    number: 151,
    tier: 'Intermediate',
    subfield: 'nga-dar-phyi-dar',
    topic: 'Vimalamitra & Early Dzogchen Transmission',
    sourceAnchor: 'Blue Annals; Nyingma Gyubum & Vima Nyingthig',
    stem: 'Alongside Padmasambhava, which Indian pandit invited during Trisong Detsen’s reign is credited in Nyingma historiography with transmitting the Vima Nyingthig Dzogchen lineage to Tibet?',
    options: [
      'Dharmakīrti',
      'Vimalamitra',
      'Atiśa Dīpaṃkara Śrījñāna',
      'Nāropa',
    ],
    correctIndex: 1,
    correctExplanation:
      'Alongside Padmasambhava (Khandro Nyingthig) and Vairocana (Semde/Longde), Indian master Vimalamitra visited Samye during Trisong Detsen’s reign and transmitted the *Vima Nyingthig* ("Heart Essence of Vimalamitra"), later synthesized by Longchenpa.',
    teachingTakeaway:
      'Three Nga-dar Atiyoga pillars: Padmasambhava, Vimalamitra, and Tibetan translator Vairocana.',
    distractorAnalysis: {
      0: {
        trapName: 'Date & Geography Error',
        whyTempting: 'Dharmakīrti is monumental in Tibet.',
        refutation: 'Dharmakīrti lived in 7th-century India and never visited Samye.',
      },
      2: {
        trapName: 'Phyi-dar Swap',
        whyTempting: 'Atiśa was invited by Tibetan royalty too.',
        refutation: 'Atiśa came in 1042 during the Later Dissemination (phyi dar), not under Trisong Detsen.',
      },
      3: {
        trapName: 'Indian Mahāsiddha Swap',
        whyTempting: 'Nāropa’s teachings reached Tibet too.',
        refutation: 'Nāropa never traveled to Tibet; Marpa brought his lineage during the Phyi-dar.',
      },
    },
  },
  {
    id: 'ts-q152',
    number: 152,
    tier: 'Advanced',
    subfield: 'nga-dar-phyi-dar',
    topic: 'Lower Vinaya Lineage (Smad ’dul) Continuity',
    sourceAnchor: 'Blue Annals (Deb ther sngon po); Lachen Gongpa Rabsal lineage',
    stem: 'How did Central Tibet regain valid Mūlasarvāstivāda monastic ordination after King Langdarma’s persecution extinguished monastic life in Ü-Tsang?',
    options: [
      'Through Western Tibetan kings inventing a brand-new Tibetan Vinaya without monks',
      'Via Chinese Chan abbots ordaining Tibetan monks into Dharmaguptaka vows',
      'Three surviving Tibetan monks fled to Amdo (Domed), preserved the Nga-dar Vinaya, and ordained Lachen Gongpa Rabsal—who transmitted the "Lower Vinaya" back to Central Tibet',
      'Monastic ordination was suspended permanently in Tibet until the 15th century',
    ],
    correctIndex: 2,
    correctExplanation:
      'Three Samye-lineage monks (Mar Śākyamuni, Yo Gejung, Tsang Rabsal) escaped Langdarma’s purge to Amdo and ordained Lachen Gongpa Rabsal (assisted by two Chinese monks to complete the quorum of five), sparking the *Smad ’dul* ("Eastern/Lower Vinaya") revival in Ü-Tsang.',
    teachingTakeaway:
      'Tibet’s Vinaya survived through a tiny Amdo thread (*Smad ’dul*) alongside Western Tibet’s *Stod ’dul* revival.',
    distractorAnalysis: {
      0: {
        trapName: 'Self-Ordination Fallacy',
        whyTempting: 'Yeshe Ö led Western Tibetan restoration.',
        refutation: 'Vinaya forbids inventing ordination without an unbroken quorum; Western Tibet invited Kashmiri pandit Dharmapāla (*Stod ’dul*).',
      },
      1: {
        trapName: 'Wrong Vinaya School',
        whyTempting: 'Two Chinese monks *did* help form the five-monk quorum in Amdo!',
        refutation: 'The ordination lineage conferred on Lachen Gongpa Rabsal remained Tibetan Mūlasarvāstivāda, not Dharmaguptaka.',
      },
      3: {
        trapName: 'Multi-Century Gap Fiction',
        whyTempting: 'Fragmentation lasted over a century.',
        refutation: 'Full monastic ordination returned to Ü-Tsang by the late 10th century.',
      },
    },
  },
  {
    id: 'ts-q153',
    number: 153,
    tier: 'Basic',
    subfield: 'nga-dar-phyi-dar',
    topic: 'Potowa, Chenngawa & Phuchungwa',
    sourceAnchor: 'Kadampa Lineage Chronicles; Bka’ gdams glegs bam',
    stem: 'What were the three distinct Kadampa sub-streams transmitted by Dromtön’s chief disciples—Potowa, Chenngawa, and Phuchungwa?',
    options: [
      'Scriptural/Textualists (Bka’ gdams gzhung pa), Oral-Advice Lineage (Gdams ngag pa), and Path-Stage Lineage (Lam rim pa)',
      'Rangtong, Shentong, and Dzogchen',
      'Semde, Longde, and Menngagde',
      'Kriyā, Ubhaya, and Yoga',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dromtön’s "Three Brothers" diversified Kadampa smoothly: Potowa led the Six Treatises textual stream (*gzhung pa*), Phuchungwa preserved esoteric oral advice (*gdams ngag pa*), and Chenngawa/Gonpawa transmitted Atiśa’s *Lam rim* (*lam rim pa*).',
    teachingTakeaway:
      'Early Kadampa balanced textual scholarship (*gzhung*), intimate mind-training (*gdams ngag*), and staged path manuals (*lam rim*).',
    distractorAnalysis: {
      1: {
        trapName: 'Macro-School Swap',
        whyTempting: 'Three major Tibetan traditions.',
        refutation: 'Those are later cross-sectarian designations, not Dromtön’s three Kadampa branches.',
      },
      2: {
        trapName: 'Atiyoga Triad Swap',
        whyTempting: 'Famous Tibetan threefold division.',
        refutation: 'Those are the three classes of Nyingma Dzogchen.',
      },
      3: {
        trapName: 'Outer Tantra Swap',
        whyTempting: 'Classic threefold tantra list.',
        refutation: 'Those are the three Outer Tantras.',
      },
    },
  },
  {
    id: 'ts-q154',
    number: 154,
    tier: 'Intermediate',
    subfield: 'nga-dar-phyi-dar',
    topic: 'Lojong vs. Mundane Self-Improvement',
    sourceAnchor: 'Chekawa Yeshe Dorje, Blo sbyong don bdun ma, Point 5 & 7',
    stem: 'What diagnostic test in Chekawa’s Seven-Point Mind Training tells practitioners whether their Dharma practice is genuinely working rather than feeding subtle spiritual ego?',
    options: [
      'Whether one accumulates larger monasteries and political titles',
      'Whether one memorizes more debate manuals than rivals',
      'Whether self-cherishing and afflictive reactivity visibly diminish—measured by "the two witnesses, rely on the joyful mind, and practice even when distracted"',
      'Whether one stops feeling compassion for irritating neighbors',
    ],
    correctIndex: 2,
    correctExplanation:
      'Chekawa’s Point 5 ("Measure of Mind Training") states that all Dharma converges on one point—taming self-grasping—and prescribes holding "the two witnesses" (one’s own candid conscience over external reputation) to verify real inner transformation.',
    teachingTakeaway:
      'Lojong’s gold standard: "Hold the two witnesses—especially the witness of your own mind over others’ applause."',
    distractorAnalysis: {
      0: {
        trapName: 'Worldly Eight Dharmas Trap',
        whyTempting: 'Monastic institutions grew wealthy.',
        refutation: 'Lojong explicitly targets praise, gain, fame, and worldly status as ego-traps.',
      },
      1: {
        trapName: 'Scholastic Pride Trap',
        whyTempting: 'Monasticism prizes erudition.',
        refutation: 'Chekawa insists erudition that increases arrogance fails the lojong test.',
      },
      3: {
        trapName: 'Stoic Detachment Confusion',
        whyTempting: 'Equanimity sounds cool.',
        refutation: 'Lojong increases tender warmth toward difficult people rather than cold indifference.',
      },
    },
  },
  {
    id: 'ts-q155',
    number: 155,
    tier: 'Expert',
    subfield: 'nga-dar-phyi-dar',
    topic: 'Six Kadampa Treatises (Bka’ gdams gzhung drug)',
    sourceAnchor: 'Potowa Rinchen Sal; Bka’ gdams gzhung drug curriculum',
    stem: 'Which six Indian works formed Potowa’s foundational Kadampa Textualist curriculum (bka’ gdams gzhung drug), weaving ethics, aspiration, and Mahāyāna path psychology together?',
    options: [
      'Jātakamālā, Udānavarga, Bodhisattvabhūmi, Mahāyānasūtrālaṃkāra, Śikṣāsamuccaya, and Bodhicaryāvatāra',
      'Mūlamadhyamakakārikā, Prasannapadā, Pramāṇavārttika, Guhyasamāja, Hevajra, and Kālacakra',
      'Dīgha Nikāya, Majjhima Nikāya, Visuddhimagga, Kathāvatthu, Abhidhammattha-saṅgaha, and Milindapañha',
      'Platform Sūtra, Blue Cliff Record, Gateless Gate, Shōbōgenzō, Awakening of Faith, and Lotus Sūtra',
    ],
    correctIndex: 0,
    correctExplanation:
      'Potowa paired narrative faith (*Jātakamālā*, *Udānavarga*), Yogācāra bodhisattva path (*Bodhisattvabhūmi*, *Mahāyānasūtrālaṃkāra*), and Śāntideva’s altruistic practice (*Śikṣāsamuccaya*, *Bodhicaryāvatāra*)—all directly supporting *lam rim* transformation.',
    teachingTakeaway:
      'Potowa’s Six Treatises show how early Kadampa prioritized ethical narrative and bodhisattva psychology before Tibet’s later obsession with Pramāṇa-only debate.',
    distractorAnalysis: {
      1: {
        trapName: 'Late Shedra/Tantra Mix',
        whyTempting: 'All six are famous in Tibet.',
        refutation: 'Those belong to later scholastic shedras and Anuttarayoga tantra colleges, not Potowa’s Six Kadampa Treatises.',
      },
      2: {
        trapName: 'Theravāda Canon Swap',
        whyTempting: 'Famous Pāli classics.',
        refutation: 'Not part of the Tibetan Kadampa textualist curriculum.',
      },
      3: {
        trapName: 'East Asian Chan/Zen Swap',
        whyTempting: 'Major Mahāyāna classics.',
        refutation: 'Belongs to Chinese and Japanese Zen traditions.',
      },
    },
  },
  {
    id: 'ts-q156',
    number: 156,
    tier: 'Basic',
    subfield: 'nga-dar-phyi-dar',
    topic: 'Atiśa’s Lineage of Bodhicitta',
    sourceAnchor: 'Atiśa, Bodhipathapradīpa & Lam rim Lineage Lists',
    stem: 'Atiśa famously united two distinct Indian methods for generating bodhicitta—one from Maitreya/Asaṅga and one from Mañjuśrī/Śāntideva. What are these two methods?',
    options: [
      'Sevenfold Cause and Effect (from Asaṅga/Serlingpa) and Equalizing and Exchanging Self and Other (from Śāntideva)',
      'Tögal visionary gazing and Kālacakra astronomy',
      'Apoha exclusion and Nine-Cell Wheel of Reasons',
      'Non-affirming negation and karmic disintegratedness',
    ],
    correctIndex: 0,
    correctExplanation:
      'Traveling to Suvarṇadvīpa (Sumatra) to study under Serlingpa (Dharmakīrtiśrī), Atiśa synthesized the *Sevenfold Cause and Effect* (recognizing all beings as mothers) with Śāntideva’s *Equalizing and Exchanging Self and Other* into Tibet’s enduring dual bodhicitta curriculum.',
    teachingTakeaway:
      'Every Tibetan bodhicitta meditation traces back to Atiśa’s marriage of Serlingpa’s *Sevenfold Cause-Effect* and Śāntideva’s *Self-Other Exchange*.',
    distractorAnalysis: {
      1: {
        trapName: 'Tantric/Dzogchen Swap',
        whyTempting: 'Major Tibetan contemplations.',
        refutation: 'Neither is a Sūtra bodhicitta generation method.',
      },
      2: {
        trapName: 'Pramāṇa Swap',
        whyTempting: 'Dignāga–Dharmakīrti tools.',
        refutation: 'Those are logical-semantic theories, not bodhicitta lineages.',
      },
      3: {
        trapName: 'Gelug Emptiness/Karma Swap',
        whyTempting: 'Tsongkhapa’s doctrines.',
        refutation: 'Those belong to Gelug Prāsaṅgika ontology, not Atiśa’s two bodhicitta methods.',
      },
    },
  },
  {
    id: 'ts-q157',
    number: 157,
    tier: 'Intermediate',
    subfield: 'nga-dar-phyi-dar',
    topic: 'Role of Female & Lay Practitioners in Phyi-dar',
    sourceAnchor: 'Machig Labdrön (1055–1149); Chöd (gcod) Transmission',
    stem: 'How did the Tibetan Phyi-dar yoginī Machig Labdrön (1055–1149)—connected to Padampa Sangye’s Pacification (Zhi byed) lineage—radicalize Prajñāpāramitā and lojong into the indigenous Chöd (gcod) practice?',
    options: [
      'She taught ritual meditative "cutting" (gcod) of ego-cherishing by offering one’s visualized body in terrifying charnel grounds while resting directly in non-dual Prajñāpāramitā emptiness',
      'She banned Prajñāpāramitā sūtras and instituted purely secular medical clinics',
      'She converted Phyi-dar Tibet back to pre-Buddhist animal sacrifice',
      'She founded Sera Je Monastery for male Gelug debaters',
    ],
    correctIndex: 0,
    correctExplanation:
      'Receiving *Zhi byed* ("Pacification of Suffering") from Indian siddha Padampa Sangye, Machig Labdrön created *gcod* ("Severance"): uniting Prajñāpāramitā emptiness with radical altruistic self-offering in fearful places to sever the four demonic projections of ego-clinging.',
    teachingTakeaway:
      'Chöd is uniquely *Tibetan-born* yet canonically rooted in Prajñāpāramitā and embraced across Kagyu, Nyingma, Sakya, and Gelug!',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Prajñā Error',
        whyTempting: 'Chöd sounds purely tantric.',
        refutation: 'Machig Labdrön explicitly identified Chöd with the Mother Prajñāpāramitā (*Yum chen mo*).',
      },
      2: {
        trapName: 'Literal Sacrifice Fallacy',
        whyTempting: 'Chöd uses charnel grounds and body-offering imagery.',
        refutation: 'The offering is purely visualized in meditative compassion, cutting *ego-grasping*, never physical harm.',
      },
      3: {
        trapName: 'Gelug Anachronism',
        whyTempting: 'Sera is in Lhasa.',
        refutation: 'Sera Monastery was founded in 1419 by Jamchen Chöje, centuries after Machig Labdrön.',
      },
    },
  },
  {
    id: 'ts-q158',
    number: 158,
    tier: 'Advanced',
    subfield: 'nga-dar-phyi-dar',
    topic: 'Bhāvanākrama’s Union of Śamatha & Vipaśyanā',
    sourceAnchor: 'Kamalaśīla, Bhāvanākrama II',
    stem: 'In Bhāvanākrama II, why does Kamalaśīla insist that *neither* śamatha (calm abiding) alone *nor* vipaśyanā (analytical insight) alone suffices for liberating wisdom?',
    options: [
      'Because śamatha without vipaśyanā merely suppresses afflictions temporarily like a rock pressing grass without uprooting their root, whereas vipaśyanā without śamatha flickers unstably like a candle in the wind',
      'Because śamatha belongs exclusively to gods while vipaśyanā belongs exclusively to hungry ghosts',
      'Because śamatha destroys analytical memory permanently',
      'Because Kamalaśīla rejected both śamatha and vipaśyanā in favor of tantric chanting alone',
    ],
    correctIndex: 0,
    correctExplanation:
      'Using the classic Indian oil-lamp-in-windless-room simile (adopted directly into Tsongkhapa’s Lam rim chen mo), Kamalaśīla demonstrates that stable absorption (*śamatha*) provides the steady beam while analytical discernment (*vipaśyanā*) cuts the root of innate self-grasping.',
    teachingTakeaway:
      'Śamatha = steady windless flame; Vipaśyanā = bright light exposing the illusion. Every Tibetan *lam rim* rests on Kamalaśīla’s *Bhāvanākrama* balance.',
    distractorAnalysis: {
      1: {
        trapName: 'Cosmological Nonsense',
        whyTempting: 'None.',
        refutation: 'Both meditative faculties are cultivated by human practitioners.',
      },
      2: {
        trapName: 'Cognitive Damage Myth',
        whyTempting: 'Over-relaxed trance can dull clarity.',
        refutation: 'True śamatha includes vivid clarity alongside stability, preparing for sharp insight.',
      },
      3: {
        trapName: 'Anti-Meditation Inversion',
        whyTempting: 'None.',
        refutation: 'The entire *Bhāvanākrama* ("Stages of Meditation") is a manual of śamatha–vipaśyanā union.',
      },
    },
  },
  {
    id: 'ts-q159',
    number: 159,
    tier: 'Expert',
    subfield: 'nga-dar-phyi-dar',
    topic: 'Nga-dar Imperial Syncretism & Royal Patronage',
    sourceAnchor: 'Skar chung Inscription (Ralpachen/Trisong Detsen); Pawo Tsuklag Trengwa',
    stem: 'What political and cosmological logic tied the Yarlung Emperors’ patronage of Indian Mahāyāna and Vajrayāna during the Nga-dar directly to royal sovereignty?',
    options: [
      'Emperors positioned themselves as Bodhisattva-cakravartins—harmonizing monastic Vinaya ethics (supporting cosmic order) with Padmasambhava’s Vajrayāna subjugation of indigenous Tibetan territorial deities (lha srin) into Dharma protectors',
      'Emperors sought to abolish the Tibetan language completely and convert Tibet into an Indian colony',
      'Emperors persecuted all Buddhist monks while patronizing exclusively Daoist alchemists',
      'Emperors barred Śāntarakṣita from ordaining any Tibetan citizens',
    ],
    correctIndex: 0,
    correctExplanation:
      'Imperial inscriptions (like Skar chung) show Trisong Detsen and Ralpachen adopting the cakravartin-bodhisattva ideal: institutionalizing Vinaya monasteries for universal Dharma law while integrating local mountain/earth spirits via Vajrayāna subjugation (*dam la btags pa*).',
    teachingTakeaway:
      'The Nga-dar marriage of *Vinaya + Vajrayāna* was simultaneously philosophical, ritual, and imperial-statecraft.',
    distractorAnalysis: {
      1: {
        trapName: 'Cultural Erasure Myth',
        whyTempting: 'They imported Sanskrit texts.',
        refutation: 'Imperial decrees actively forged standardized literary Tibetan via *Mahāvyutpatti* translation boards.',
      },
      2: {
        trapName: 'Langdarma Inversion',
        whyTempting: 'Langdarma later reversed royal patronage.',
        refutation: 'Songtsen Gampo, Trisong Detsen, and Ralpachen were the Three Dharma Kings who championed Buddhism.',
      },
      3: {
        trapName: 'Reversed Policy',
        whyTempting: 'Initial noble resistance existed.',
        refutation: 'Trisong Detsen explicitly authorized Śāntarakṣita to ordain the seven trial monks.',
      },
    },
  },
  {
    id: 'ts-q160',
    number: 160,
    tier: 'Basic',
    subfield: 'nga-dar-phyi-dar',
    topic: 'Nagtso Lotsawa’s Invitation of Atiśa',
    sourceAnchor: 'Nagtso Lotsawa Tshultrim Gyalwa; Biography of Atiśa',
    stem: 'Who served as Atiśa’s devoted Tibetan translator and companion for nineteen years—from escorting him out of Vikramaśīla Monastery in India until Atiśa’s passing at Nyethang?',
    options: [
      'Marpa Chökyi Lodrö',
      'Sakya Paṇḍita',
      'Nagtso Lotsawa Tshultrim Gyalwa',
      'Longchen Rabjam',
    ],
    correctIndex: 2,
    correctExplanation:
      'Dispatched by Guge’s King Jangchub Ö after earlier emissaries failed or died, Nagtso Lotsawa persuaded Vikramaśīla’s elder Atiśa to travel to Tibet in 1042 and translated Atiśa’s treatises until Atiśa passed away at Nyethang in 1054.',
    teachingTakeaway:
      'Rinchen Zangpo translated earlier tantras; *Nagtso Lotsawa* brought Atiśa to Tibet and translated *Bodhipathapradīpa*’s world.',
    distractorAnalysis: {
      0: {
        trapName: 'Contemporary Kagyu Swap',
        whyTempting: 'Marpa actually met Atiśa briefly and studied in India at the same time.',
        refutation: 'Marpa was Nāropa’s disciple founding the Kagyu lineage, not Atiśa’s 19-year escort.',
      },
      1: {
        trapName: 'Two-Century Anachronism',
        whyTempting: 'Sakya Paṇḍita knew Sanskrit too.',
        refutation: 'Sakya Paṇḍita was born in 1182, over a century after Atiśa died.',
      },
      3: {
        trapName: 'Three-Century Anachronism',
        whyTempting: 'Longchenpa was also a master scholar.',
        refutation: 'Longchenpa lived in the 14th century.',
      },
    },
  },
  {
    id: 'ts-q161',
    number: 161,
    tier: 'Intermediate',
    subfield: 'nga-dar-phyi-dar',
    topic: 'Meaning of "Kadampa"',
    sourceAnchor: 'Bka’ gdams glegs bam; Tsongkhapa, Lam rim chen mo',
    stem: 'What does the Tibetan compound *bka’ gdams* (Kadampa) literally signify about Atiśa’s lineage?',
    options: [
      '"Verbal Instruction / Word-Advice": taking all canonical words of the Buddha (*bka’*) as personal contemplative advice (*gdams ngag*) for practice',
      '"Secret Non-Canonical Innovation": rejecting all written Buddhist scriptures',
      '"Strict Silence": forbidding monks from reading sūtras aloud',
      '"Royal Tax Law": managing monastery land grants',
    ],
    correctIndex: 0,
    correctExplanation:
      '*Bka’* refers to the Buddha’s scriptural word (*buddhavacana*), and *gdams* (from *gdams ngag*) means pithy practical advice: Kadampas insisted every philosophical scripture must be applied personally to tame one’s own mind.',
    teachingTakeaway:
      'Bka’ (scripture) + Gdams (personal advice) = healing the Tibetan divide between "book scholars" and "cave meditators."',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Scriptural Error',
        whyTempting: 'None.',
        refutation: 'Kadampa revered canonical scriptures (*bka’*) intensely.',
      },
      2: {
        trapName: 'Quietist Invention',
        whyTempting: 'None.',
        refutation: 'Kadampa monks regularly studied and debated Potowa’s Six Treatises.',
      },
      3: {
        trapName: 'Secular Etymology Foil',
        whyTempting: '*Bka’* can mean royal decree in secular Tibetan.',
        refutation: 'In Kadampa, *bka’* specifically denotes the Buddha’s scriptural Dharma.',
      },
    },
  },
  {
    id: 'ts-q162',
    number: 162,
    tier: 'Advanced',
    subfield: 'nga-dar-phyi-dar',
    topic: 'Atiśa’s Lamp vs. Antinomian Tantric Literalism',
    sourceAnchor: 'Atiśa, Bodhipathapradīpa vv. 60–68 & Svavṛtti',
    stem: 'Why did Atiśa criticize Tibetan practitioners who claimed "Because all phenomena are naturally pure in emptiness, moral rules of karma no longer bind us"?',
    options: [
      'He cited Candrakīrti and Nāgārjuna to prove that failing to respect conventional karmic cause and effect while boasting of ultimate emptiness destroys *both* truths and leads straight to lower rebirths',
      'He agreed that karma ceases to bind beginners on day one, provided they live in Western Tibet',
      'He argued that karma only applies to Hīnayāna monks and never to Mahāyāna practitioners',
      'He replaced karmic ethics with Kālacakra planetary astrology',
    ],
    correctIndex: 0,
    correctExplanation:
      'Echoing Nāgārjuna’s "emptiness wrongly grasped ruins the dull-witted like a poorly seized snake" (MMK 24.11), Atiśa warned in his autocommentary that divorcing emptiness from conventional karmic ethics collapses into nihilistic poison (*chad lta*).',
    teachingTakeaway:
      'The emptier things are ultimately, the more meticulously Kadampa guards conventional karma (*las ’bras*).',
    distractorAnalysis: {
      1: {
        trapName: 'Geographic Privilege Foil',
        whyTempting: 'Atiśa resided in Western Tibet (Tholing).',
        refutation: 'Karma applies universally without regional exemptions.',
      },
      2: {
        trapName: 'Mahāyāna Exemption Fallacy',
        whyTempting: 'Some antinomians claimed bodhisattvas are above Vinaya.',
        refutation: 'Atiśa insists Great Scope practitioners uphold *greater* ethical sensitivity, never less.',
      },
      3: {
        trapName: 'Astrological Swap',
        whyTempting: 'Atiśa actually helped introduce Kālacakra sexagenary calendar calculations (*rab byung*) in 1027/1042!',
        refutation: 'Calendar calculations never replaced karmic ethics in Atiśa’s soteriology.',
      },
    },
  },
  {
    id: 'ts-q163',
    number: 163,
    tier: 'Expert',
    subfield: 'nga-dar-phyi-dar',
    topic: 'Atiśa’s Madhyamaka Commentary (Satyadvayāvatāra)',
    sourceAnchor: 'Atiśa, Satyadvayāvatāra (Introduction to the Two Truths)',
    stem: 'In Atiśa’s brief treatise *Introduction to the Two Truths* (Satyadvayāvatāra), which Indian Madhyamaka lineage does he explicitly champion as the supreme philosophical standard for Tibet?',
    options: [
      'Candrakīrti’s Prāsaṅgika interpretation of Nāgārjuna—stressing that emptiness is realized by transcending all conceptual constructs rather than holding autonomous intrinsic properties',
      'Dolpopa’s Jonang Shentong',
      'Sarvāstivāda pan-temporal dharma realism',
      'Phya pa’s Sangphu realism over abstract universals',
    ],
    correctIndex: 0,
    correctExplanation:
      'Though Atiśa also respected Śāntarakṣita, *Satyadvayāvatāra* explicitly elevates Candrakīrti ("who directly perceived reality") as Nāgārjuna’s supreme heir—helping ignite the Phyi-dar Tibetan shift toward Candrakīrti alongside Patsab Nyima Drakpa’s translations.',
    teachingTakeaway:
      'Atiśa (*Satyadvayāvatāra*) + Patsab Lotsawa (translating *Prasannapadā* and *Madhyamakāvatāra*) propelled Candrakīrti to dominance in Tibet.',
    distractorAnalysis: {
      1: {
        trapName: 'Three-Century Anachronism',
        whyTempting: 'Atiśa praised luminous Dharma-truth.',
        refutation: 'Dolpopa lived three centuries after Atiśa.',
      },
      2: {
        trapName: 'Abhidharma Error',
        whyTempting: 'Atiśa knew all four Indian schools.',
        refutation: 'Atiśa was a dedicated Mahāyāna Madhyamika, never a Sarvāstivādin.',
      },
      3: {
        trapName: 'Next-Century Anachronism',
        whyTempting: 'Sangphu inherited Atiśa’s era.',
        refutation: 'Phya pa lived in the 12th century, after Atiśa.',
      },
    },
  },
  {
    id: 'ts-q164',
    number: 164,
    tier: 'Intermediate',
    subfield: 'nga-dar-phyi-dar',
    topic: 'Patsab Nyima Drakpa & Candrakīrti’s Entry',
    sourceAnchor: 'Blue Annals; Patsab Nyima Drakpa (1055–c.1145) translations',
    stem: 'Why was translator Patsab Nyima Drakpa’s late 11th/early 12th-century work in Kashmir decisive for all subsequent Tibetan Madhyamaka?',
    options: [
      'Because prior to Patsab, Tibet followed Śāntarakṣita and Jñānagarbha’s Svātantrika tradition; Patsab’s fresh translations of Candrakīrti’s Prasannapadā and Madhyamakāvatāra ignited the Prāsaṅgika revolution in Tibet',
      'Because Patsab translated the Pāli Majjhima Nikāya into Tibetan for the first time',
      'Because Patsab banned Candrakīrti from Sangphu Monastery',
      'Because Patsab invented the Jonang Shentong taxonomy',
    ],
    correctIndex: 0,
    correctExplanation:
      'During the Nga-dar and early Phyi-dar, Svātantrika (Śāntarakṣita, Kamalaśīla, Jñānagarbha) dominated Tibet. Studying in Kashmir for 23 years, Patsab Nyima Drakpa translated Candrakīrti’s *Prasannapadā* and *Madhyamakāvatāra* and taught them at Sangphu and Ü-Tsang—launching Tibet’s Prāsaṅgika turn.',
    teachingTakeaway:
      'Patsab Nyima Drakpa = the translator who switched Tibet’s main Madhyamaka lens from Svātantrika to Candrakīrti’s Prāsaṅgika.',
    distractorAnalysis: {
      1: {
        trapName: 'Pāli Canon Error',
        whyTempting: 'Kashmir was a major textual hub.',
        refutation: 'Patsab translated Sanskrit Mahāyāna Madhyamaka works, not the Pāli Nikāyas.',
      },
      2: {
        trapName: 'Reversed Role',
        whyTempting: 'Phya pa at Sangphu actually *debated* against Patsab’s Prāsaṅgika!',
        refutation: 'Patsab was Candrakīrti’s chief *champion*, while Phya pa mounted Svātantrika objections against Patsab’s students.',
      },
      3: {
        trapName: 'Two-Century Swap',
        whyTempting: 'Both transformed Tibetan Madhyamaka.',
        refutation: 'Dolpopa articulated Shentong two centuries later.',
      },
    },
  },

  // Subfield 2: sakya-pandita-realism (165..178)
  {
    id: 'ts-q165',
    number: 165,
    tier: 'Intermediate',
    subfield: 'sakya-pandita-realism',
    topic: 'Svalakṣaṇa vs. Sāmānyalakṣaṇa in Rigs gter',
    sourceAnchor: 'Sakya Paṇḍita, Tshad ma rigs gter Ch. 1–2',
    stem: 'In Sakya Paṇḍita’s ontology, what single rigorous test divides real particulars (rang mtshan) from unreal conceptual universals (spyi mtshan)?',
    options: [
      'Capacity for causal efficacy (don byed nus pa / arthakriyā): particulars produce real effects (boiling water, burning wood), whereas universals perform zero causal work',
      'Whether a word has more than three syllables in Tibetan',
      'Whether an entity survives permanently without changing across cosmic eons',
      'Whether Phya pa listed it inside his Collected Topics textbook',
    ],
    correctIndex: 0,
    correctExplanation:
      'Following Dharmakīrti’s criterion of reality (*arthakriyāsāmarthya*), Sakya Paṇḍita proves that only unique momentary particulars (*rang mtshan*) exercise causal power; "fireness-in-general" cannot boil a single drop of tea.',
    teachingTakeaway:
      'Sakya Paṇḍita’s razor: *Can it boil water?* If yes = real particular (*rang mtshan*); if no = conceptual universal (*spyi mtshan*).',
    distractorAnalysis: {
      1: {
        trapName: 'Grammatical Foil',
        whyTempting: 'Sakya Paṇḍita studied grammar.',
        refutation: 'Syllable count has nothing to do with Dharmakīrtian causal efficacy.',
      },
      2: {
        trapName: 'Substantialist Permanence Error',
        whyTempting: 'Real things often sound permanent.',
        refutation: 'In Buddhist nominalism, *only impermanent momentary* particulars are causally efficacious; permanence entails causal impotence.',
      },
      3: {
        trapName: 'Reversed Authority',
        whyTempting: 'Phya pa wrote the Collected Topics.',
        refutation: 'Sakya Paṇḍita specifically *rejected* Phya pa’s inclusion of universals among real knowables.',
      },
    },
  },
  {
    id: 'ts-q166',
    number: 166,
    tier: 'Advanced',
    subfield: 'sakya-pandita-realism',
    topic: 'Is "Permanent" Real in Sakya Pramāṇa?',
    sourceAnchor: 'Sakya Paṇḍita, Tshad ma rigs gter Ch. 2',
    stem: 'How does Sakya Paṇḍita evaluate unconditioned or permanent phenomena (such as empty space *nam mkha’* or universals) within Dharmakīrtian epistemology?',
    options: [
      'As strictly "non-existent ultimately" (don dam par med pa) in Pramāṇa terms—existing solely as conceptual exclusions (e.g., space as the mere absence of obstructive contact) rather than real entities',
      'As more causally powerful than impermanent fire and water',
      'As physical objects visible directly to the eye consciousness without conceptual thought',
      'As permanent creator-gods sustaining the universe',
    ],
    correctIndex: 0,
    correctExplanation:
      'In strict Dharmakīrti–Sakya Paṇḍita epistemology, "permanent" entails zero causal change and zero causal efficacy (*don byed mi nus*); thus unconditioned space is merely a conceptual negation of obstruction rather than a real objective substance.',
    teachingTakeaway:
      'Note the contrast: in Sakya Pramāṇa, "permanent" = *causally impotent conceptual construct*; in Dolpopa’s Shentong, ultimate Dharmadhātu is *permanent yet liberatingly active*—showing how radically their frameworks diverge.',
    distractorAnalysis: {
      1: {
        trapName: 'Causal Inversion',
        whyTempting: 'Permanent things sound powerful.',
        refutation: 'Dharmakīrti proved an unchanging permanent entity cannot produce successive effects.',
      },
      2: {
        trapName: 'Perceptual Error',
        whyTempting: 'We feel we "see" empty sky.',
        refutation: 'Eye consciousness sees blue light/atmosphere, never unconditioned absence-of-obstruction directly without thought.',
      },
      3: {
        trapName: 'Theistic Foil',
        whyTempting: 'None.',
        refutation: 'Buddhism uniformly refutes creator deities.',
      },
    },
  },
  {
    id: 'ts-q167',
    number: 167,
    tier: 'Expert',
    subfield: 'sakya-pandita-realism',
    topic: 'Sakya Paṇḍita’s Critique of "Substantial Generalities" (Rdzas spyi)',
    sourceAnchor: 'Sakya Paṇḍita, Tshad ma rigs gter Ch. 1 & 4; Phya pa’s bsdus grwa',
    stem: 'Why did later Gelug scholars (like Khedrup Je and Gyaltsab Je) partially push back against Sakya Paṇḍita’s Tshad ma rigs gter—rehabilitating parts of Phya pa’s vocabulary?',
    options: [
      'Gelug commentators wanted to preserve Phya pa’s pedagogical definitions (e.g., treating "permanent phenomena" and "universals" as *conventionally existent non-things* [dngos med]) rather than banning them as totally unreal mental fictions as Sakya Paṇḍita did',
      'Gelug scholars rejected Dharmakīrti altogether and replaced him with Nyāya',
      'Gelug scholars agreed with Phya pa that universals are permanent eternal Platonic substances',
      'Gelug scholars believed Sakya Paṇḍita had copied Tshad ma rigs gter from Nyingma terma',
    ],
    correctIndex: 0,
    correctExplanation:
      'Khedrup Je (*Tshad ma sde bdun gyi rgyan*) defended a middle path between Phya pa and Sakya Paṇḍita: allowing universals and uncompounded phenomena (*dngos med*) to count conventionally as valid objects of conceptual knowledge without granting them intrinsic reality.',
    teachingTakeaway:
      'A classic Tibetan triangulation: Phya pa (realist *spyi*) → Sakya Paṇḍita (strict Dharmakīrtian nominalism) → Gelug *yig cha* (conventional *dngos med* rehabilitation).',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Dharmakīrti Error',
        whyTempting: 'Gelug critiqued parts of Pramāṇa in Prāsaṅgika.',
        refutation: 'Gyaltsab Je and Khedrup Je authored the monumental Gelug commentaries on Dharmakīrti’s *Pramāṇavārttika*.',
      },
      2: {
        trapName: 'Platonic Overstatement',
        whyTempting: 'Gelug admits *dngos med* ("non-things") exist conventionally.',
        refutation: 'Gelug never treats universals as *intrinsically established* Platonic substances.',
      },
      3: {
        trapName: 'Terma Myth',
        whyTempting: 'None.',
        refutation: 'Rigs gter’s Sanskritic Dharmakīrti pedigree was universally acknowledged.',
      },
    },
  },
  {
    id: 'ts-q168',
    number: 168,
    tier: 'Basic',
    subfield: 'sakya-pandita-realism',
    topic: 'Sakya Paṇḍita on Non-Buddhist & Buddhist Debate Standards',
    sourceAnchor: 'Sakya Paṇḍita, Mkhas pa ’jug pa’i sgo & Tshad ma rigs gter Ch. 11',
    stem: 'In Chapter 11 of Tshad ma rigs gter (Inference for Others / gzhan don rjes dpag), why does Sakya Paṇḍita insist on shared evidentiary rules in public philosophical debate?',
    options: [
      'Because a valid argument for an opponent must rely only on reasons and examples accepted by *both* parties without begging the question or appealing to unshared sectarian scripture',
      'Because debaters should shout louder than their opponents until the judge yields',
      'Because only secret tantric mantras can prove logical pervasion',
      'Because private intuition counts as public proof even if the opponent rejects it',
    ],
    correctIndex: 0,
    correctExplanation:
      'Following Dharmakīrti’s *Vādanyāya* and *Nyāyabindu*, Sakya Paṇḍita enforces neutral public-reason rules (*parārthānumāna*): a valid reason (*trairūpya*) must be established for *both* proponent and opponent without dogmatic circularity.',
    teachingTakeaway:
      'Tibetan *tshad ma* requires *shared public grounds*—you cannot win a philosophical debate by quoting your own sect’s private scripture.',
    distractorAnalysis: {
      1: {
        trapName: 'Courtyard Clapping Caricature',
        whyTempting: 'Tibetan debate looks loud and theatrical.',
        refutation: 'Hand-clapping accompanies strict syllogistic rigor (*rtags gsal*, *khyab pa*), never mere volume.',
      },
      2: {
        trapName: 'Tantric Misplacement',
        whyTempting: 'Sakya practiced Lam ’bras.',
        refutation: 'Tshad ma debate operates strictly via shared perception and inference.',
      },
      3: {
        trapName: 'Subjectivism Error',
        whyTempting: 'Personal experience matters in meditation.',
        refutation: 'Private intuition does not count as *parārthānumāna* (inference for another) in public debate.',
      },
    },
  },
  {
    id: 'ts-q169',
    number: 169,
    tier: 'Intermediate',
    subfield: 'sakya-pandita-realism',
    topic: 'Three Vows & Tantric Samaya Violations',
    sourceAnchor: 'Sakya Paṇḍita, Sdom gsum rab dbye Ch. 3',
    stem: 'In Differentiation of the Three Vows, why does Sakya Paṇḍita forbid mixing or inventing "Tibetan-made" tantric empowerments and visualizations not found in Indian tantras?',
    options: [
      'Because tantric samaya and deity-yoga lineages transmit specific symbolic keys directly from Buddha Vajradhara through Indian siddhas; fabricating unauthorized rituals severs authentic consecration',
      'Because Tibetan mountains lack the correct altitude for visualization',
      'Because Sakya Paṇḍita rejected all Vajrayāna visualization in favor of Pāli Vipassanā',
      'Because Mongols outlawed Tibetan tantric art in 1240',
    ],
    correctIndex: 0,
    correctExplanation:
      'For Sakya Paṇḍita, Vajrayāna efficacy relies strictly on unbroken lineage authorization from Indian siddhas (like Virūpa and Nāropa); unverified local compositions dilute both causal transmission and samaya integrity.',
    teachingTakeaway:
      'Sakya Paṇḍita’s orthodoxy rule: *Lineage authenticity precedes ritual innovation.*',
    distractorAnalysis: {
      1: {
        trapName: 'Geographic Absurdity',
        whyTempting: 'None.',
        refutation: 'High Himalayan monasteries practiced Indian tantras vibrantly.',
      },
      2: {
        trapName: 'Anti-Tantra Foil',
        whyTempting: 'Sdom gsum critiques degenerate tantra.',
        refutation: 'Sakya Paṇḍita was an initiated Hevajra/Lam ’bras master.',
      },
      3: {
        trapName: 'Political Fiction',
        whyTempting: 'Sakya–Mongol ties began in the 1240s.',
        refutation: 'Prince Godan and Kublai Khan actually revered Tibetan tantric initiations.',
      },
    },
  },
  {
    id: 'ts-q170',
    number: 170,
    tier: 'Expert',
    subfield: 'sakya-pandita-realism',
    topic: 'Sakya Paṇḍita on "Self-Cognizing" (Rang rig) & Epistemology',
    sourceAnchor: 'Sakya Paṇḍita, Tshad ma rigs gter Ch. 1 & 9',
    stem: 'Why does Sakya Paṇḍita retain Dharmakīrti’s fourfold taxonomy of direct perception—including yogic perception and reflexive self-awareness (rang rig)—inside Tshad ma rigs gter?',
    options: [
      'Because as a faithful expositor of Dignāga and Dharmakīrti’s Yogācāra–Sautrāntika Pramāṇa system, he accepts reflexive awareness as the immediate non-conceptual self-illumination of every mental state prior to conceptual distortion',
      'Because he had never heard of Madhyamaka emptiness',
      'Because he agreed with Phya pa that universals are perceived directly by the eye',
      'Because he equated reflexive awareness with a permanent Nyāya ātman',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Pramāṇa, Sakya Paṇḍita defends all four classical Dharmakīrtian *pratyakṣas* (sensory, mental, reflexive *svasaṃvedana*, and yogic), arguing that without *svasaṃvedana* cognition could neither feel pleasure/pain nor account for self-knowing consciousness conventionally.',
    teachingTakeaway:
      'Rigs gter keeps Dharmakīrti’s full four-pratyakṣa architecture intact—setting up the later clash when Tsongkhapa expels *svasaṃvedana* from Prāsaṅgika.',
    distractorAnalysis: {
      1: {
        trapName: 'Madhyamaka Ignorance Foil',
        whyTempting: 'Rigs gter focuses on Pramāṇa.',
        refutation: 'Sakya Paṇḍita was a master of Nāgārjuna and Candrakīrti, as shown in *Thub pa’i dgongs gsal*.',
      },
      2: {
        trapName: 'Phya pa Reversal',
        whyTempting: 'Both wrote on perception.',
        refutation: 'Sakya Paṇḍita vehemently refuted Phya pa’s view that universals are perceived.',
      },
      3: {
        trapName: 'Nyāya Conflation',
        whyTempting: 'Self-awareness sounds like soul.',
        refutation: 'Buddhist *svasaṃvedana* is momentary and non-substantial, never an eternal Nyāya *ātman*.',
      },
    },
  },
  {
    id: 'ts-q171',
    number: 171,
    tier: 'Advanced',
    subfield: 'sakya-pandita-realism',
    topic: 'Refuting Lama Zhang’s Militant Suddenism',
    sourceAnchor: 'Sakya Paṇḍita, Sdom gsum rab dbye Ch. 2; Lama Zhang Yudrakpa context',
    stem: 'Which controversial 12th-century Kagyu figure’s political violence and "white panacea" (dkar po chig thub) teachings stood prominently behind Sakya Paṇḍita’s alarm in Sdom gsum rab dbye?',
    options: [
      'Lama Zhang Yudrakpa Tsöndru Drakpa (founder of Tshalpa Kagyu), who combined bold Mahāmudrā direct-realization claims with armed territorial rule in Lhasa',
      'Milarepa, who lived purely as a peaceful mountain hermit',
      'Atiśa, who taught gradual Three Scopes at Tholing',
      'Tsongkhapa, who lived two centuries after Sakya Paṇḍita',
    ],
    correctIndex: 0,
    correctExplanation:
      'While Sakya Paṇḍita also scrutinized Gampopa’s Sūtra-Mahāmudrā formulations, historians highlight Lama Zhang (1123–1193)—who invoked transcendent realization while waging military campaigns around Lhasa—as a vivid target of Sakya Paṇḍita’s Three-Vow alarm.',
    teachingTakeaway:
      'Historical context illuminates *Sdom gsum rab dbye*: Lama Zhang’s blend of "ultimate Mahāmudrā" and worldly warfare terrified Vinaya-centered reformers.',
    distractorAnalysis: {
      1: {
        trapName: 'Hermit Misfit',
        whyTempting: 'Milarepa is the iconic Kagyu yogi.',
        refutation: 'Milarepa rejected all political violence and wealth completely.',
      },
      2: {
        trapName: 'Kadampa Misplacement',
        whyTempting: 'Atiśa predated Sakya Paṇḍita.',
        refutation: 'Sakya Paṇḍita revered Atiśa’s Vinaya–Three-Scope synthesis.',
      },
      3: {
        trapName: 'Two-Century Anachronism',
        whyTempting: 'Sakya–Gelug polemics are famous.',
        refutation: 'Sakya Paṇḍita died over a century before Tsongkhapa was born.',
      },
    },
  },
  {
    id: 'ts-q172',
    number: 172,
    tier: 'Intermediate',
    subfield: 'sakya-pandita-realism',
    topic: 'Sakya Paṇḍita’s Subhāṣitaratnanidhi (Elegant Sayings)',
    sourceAnchor: 'Sakya Paṇḍita, Legs par bshad pa rin po che’i gter (Treasury of Good Advice)',
    stem: 'Beyond pure scholasticism, how did Sakya Paṇḍita’s *Treasury of Good Advice* (Legs bshad rin po che’i gter / Subhāṣitaratnanidhi) bridge Indian Nītiśāstra with Tibetan public culture?',
    options: [
      'Through 457 sparkling four-line aphorisms uniting worldly wisdom, ethical discernment, and Dharma character—making philosophical prudence accessible to lay nobles and monks alike',
      'By outlawing all Tibetan proverbs and stories',
      'By translating Daoist poetry verbatim without Buddhist ethics',
      'By presenting secret Anuttarayoga sexual yogas to children',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sakya Paṇḍita’s *Legs bshad* became Tibet’s most beloved literary-ethical classic (even translated into Mongol, Manchu, and Sanskrit), weaving Indic *nīti* prudence with Buddhist compassion and discernment.',
    teachingTakeaway:
      'Sakya Paṇḍita mastered *both* razor-sharp logic (*Rigs gter*) and accessible wisdom poetry (*Legs bshad*).',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Literary Myth',
        whyTempting: 'None.',
        refutation: 'The text itself became the supreme fountainhead of Tibetan proverbs.',
      },
      2: {
        trapName: 'Daoist Misattribution',
        whyTempting: 'Sakya engaged Mongol-Chinese imperial court later.',
        refutation: '*Subhāṣitaratnanidhi* is thoroughly Indic and Buddhist in form and ethic.',
      },
      3: {
        trapName: 'Tantric Mismatch',
        whyTempting: 'None.',
        refutation: 'It is a completely exoteric ethical-wisdom classic.',
      },
    },
  },
  {
    id: 'ts-q173',
    number: 173,
    tier: 'Expert',
    subfield: 'sakya-pandita-realism',
    topic: 'Sakya Paṇḍita on Knowing "Three Vows as One Vital Essence"',
    sourceAnchor: 'Sakya Paṇḍita, Sdom gsum rab dbye Ch. 3; Gorampa’s Commentary',
    stem: 'In Sakya Paṇḍita’s Three-Vow synthesis, what happens if a monk holds Prātimokṣa, Bodhisattva, and Tantric vows simultaneously and faces an apparent ethical conflict (such as a tantric pledge vs. a Vinaya rule)?',
    options: [
      'One harmonizes them by upholding outer Vinaya conduct publicly, inner altruistic bodhicitta motivation, and secret tantric pure view—reserving literal transgression only for rare realized masters acting purely for others’ welfare',
      'One automatically abandons Prātimokṣa forever the moment one hears a tantric mantra',
      'One performs the tantric transgression loudly in the village square to prove realization',
      'One quits Buddhism altogether since three vows are logically impossible',
    ],
    correctIndex: 0,
    correctExplanation:
      'Following classic Vajrayāna hermeneutics formalized in Sdom gsum rab dbye, the three vows operate seamlessly without chaos: externally Vinaya restraint, internally bodhicitta compassion, and secretly Vajrayāna pure perception.',
    teachingTakeaway:
      'Outer Prātimokṣa + Inner Bodhisattva + Secret Samaya = Sakya’s gold standard for harmonious monastic Vajrayāna.',
    distractorAnalysis: {
      1: {
        trapName: 'Cancellation Heresy',
        whyTempting: 'Higher vows feel stronger.',
        refutation: 'Sakya Paṇḍita explicitly refutes the idea that higher vows erase Prātimokṣa commitments.',
      },
      2: {
        trapName: 'Showy Antinomianism',
        whyTempting: 'Crazy-wisdom anecdotes exist.',
        refutation: 'Sakya Paṇḍita rigorously condemns public scandal and antinomian showmanship.',
      },
      3: {
        trapName: 'Impossibility Myth',
        whyTempting: 'Conflict sounds paradoxical.',
        refutation: 'The entire purpose of *Sdom gsum rab dbye* is demonstrating their coherent harmony.',
      },
    },
  },
  {
    id: 'ts-q174',
    number: 174,
    tier: 'Intermediate',
    subfield: 'sakya-pandita-realism',
    topic: 'Tshad ma rigs gter’s Structure (11 Chapters)',
    sourceAnchor: 'Sakya Paṇḍita, Tshad ma rigs gter (Chapters 1–11)',
    stem: 'How does Sakya Paṇḍita organize the eleven chapters of *Tshad ma rigs gter* compared to Dharmakīrti’s *Pramāṇavārttika*?',
    options: [
      'Chapters 1–7 analyze the *objects* of cognition (epistemic ontology: particulars, universals, exclusion, relations, language), while Chapters 8–11 analyze the *cognitive instruments* themselves (definition of pramāṇa, perception, inference for self, inference for others)',
      'All eleven chapters simply copy Dharmakīrti’s Sanskrit verses backwards',
      'Chapters 1–10 teach Jonang Shentong, and Chapter 11 teaches Dzogchen Trekchö',
      'It consists solely of Vinaya dietary rules for monks',
    ],
    correctIndex: 0,
    correctExplanation:
      'Unlike commentary-order treatises, Sakya Paṇḍita’s Rigs gter has an architectonic two-part design: first clearing away realist ontology of knowables, universals, and exclusion (Ch. 1–7), then establishing valid perception and inference (Ch. 8–11).',
    teachingTakeaway:
      'Rigs gter architecture: Part I = *Ontological Cleanup* (Ch. 1–7); Part II = *Valid Cognition Engine* (Ch. 8–11).',
    distractorAnalysis: {
      1: {
        trapName: 'Mechanical Translation Myth',
        whyTempting: 'Tibetans translated Indian texts faithfully.',
        refutation: 'Rigs gter is an original Tibetan systematic treatise synthesizing all seven Pramāṇa works of Dharmakīrti.',
      },
      2: {
        trapName: 'School Mix-Up',
        whyTempting: 'Lists other Tibetan doctrines.',
        refutation: 'Neither Shentong nor Trekchö appears in Tshad ma rigs gter.',
      },
      3: {
        trapName: 'Vinaya Confusion',
        whyTempting: 'Sakya Paṇḍita also wrote on vows.',
        refutation: 'Tshad ma rigs gter is purely epistemology and logic.',
      },
    },
  },
  {
    id: 'ts-q175',
    number: 175,
    tier: 'Advanced',
    subfield: 'sakya-pandita-realism',
    topic: 'Sakya Paṇḍita vs. Tsongkhapa on Dharmakīrti’s Idealism',
    sourceAnchor: 'Sakya Paṇḍita, Tshad ma rigs gter; Later Sakya–Gelug Pramāṇa Debates',
    stem: 'When evaluating Dharmakīrti’s philosophical standpoint in Pramāṇavārttika, how did Tibetan scholastics (including Sakya Paṇḍita and Gelugpas) handle Dharmakīrti’s shift between Sautrāntika external-world realism and Yogācāra mind-only?',
    options: [
      'By reading Dharmakīrti as strategically ascending through levels: employing Sautrāntika external particulars conventionally as a shared logical ground against Hindu realists, while advancing to Yogācāra (svasaṃvedana/mind-only) as his subtler epistemological standpoint',
      'By declaring Dharmakīrti suffered amnesia halfway through writing Pramāṇavārttika',
      'By asserting Dharmakīrti was strictly a materialist who denied consciousness',
      'By claiming Dharmakīrti only wrote about Tibetan grammar',
    ],
    correctIndex: 0,
    correctExplanation:
      'Both Sakya and Gelug commentators recognized Dharmakīrti’s layered pedagogy (*Sautrāntika* external particulars in Ch. 2/4 when debating Vaibhāṣikas and Nyāya; *Yogācāra* non-duality and *sahopalambhaniyama* in Ch. 3 Pratyakṣa)—leading to rich Tibetan debates over which level Dharmakīrti ultimately favored.',
    teachingTakeaway:
      'Dharmakīrti’s ascending ladder: Sautrāntika particulars against Hindu realists → Yogācāra mind-only in Pratyakṣa → Tibetan Madhyamaka above both.',
    distractorAnalysis: {
      1: {
        trapName: 'Rhetorical Foil',
        whyTempting: 'None.',
        refutation: 'Tibetan commentators treated Dharmakīrti’s dual registers as deliberate philosophical pedagogy.',
      },
      2: {
        trapName: 'Materialism Error',
        whyTempting: 'Sautrāntika accepts external atoms.',
        refutation: 'Dharmakīrti relentlessly refuted Cārvāka materialism and championed rebirth and omniscience.',
      },
      3: {
        trapName: 'Subject Swap',
        whyTempting: 'Dharmakīrti discussed language/apoha.',
        refutation: 'Pramāṇavārttika is logic, epistemology, and Buddhist philosophy of mind—not Tibetan grammar.',
      },
    },
  },
  {
    id: 'ts-q176',
    number: 176,
    tier: 'Expert',
    subfield: 'sakya-pandita-realism',
    topic: 'Sakya Paṇḍita on "Self-Cognizing" vs. Non-Existent Universals in Exclusion',
    sourceAnchor: 'Sakya Paṇḍita, Tshad ma rigs gter Ch. 4 (Apoha)',
    stem: 'How does Sakya Paṇḍita resolve the classic Nyāya–Mīmāṃsā objection (originally aimed at Dignāga) that *anyāpoha* ("exclusion of non-cow") is circular because you must first know what "cow" is to exclude "non-cow"?',
    options: [
      'Exclusion does not start from a pre-existing linguistic universal "cow"; it starts from directly seeing *this particular* causally efficacious animal in perception, distinguishing it from things lacking that perceptual/causal pattern, and applying a conventional name to the resulting mental exclusion-image (don spyi)',
      'He concedes to Nyāya that an eternal real universal "cowness" hovers over every cow',
      'He admits apoha is circular and abandons Dharmakīrtian semantics completely',
      'He claims cows and horses are identical particulars without causal difference',
    ],
    correctIndex: 0,
    correctExplanation:
      'Following Dharmakīrti’s *Svārthānumāna* and Śāntarakṣita, Sakya Paṇḍita grounds *apoha* in pre-linguistic perception of *particulars* (*rang mtshan*) sharing practical causal effects (producing milk, carrying loads)—avoiding circularity without reifying a real universal.',
    teachingTakeaway:
      'Break the circularity trap: *Perception of real causal similarity* comes first; *apoha naming* follows.',
    distractorAnalysis: {
      1: {
        trapName: 'Nyāya Capitulation',
        whyTempting: 'Kumārila and Uddyotakara pressed this exact objection.',
        refutation: 'Sakya Paṇḍita thoroughly refutes real *sāmānya* / *jāti* in Rigs gter.',
      },
      2: {
        trapName: 'Abandonment Myth',
        whyTempting: 'The circularity objection looks tricky.',
        refutation: 'Chapter 4 of Rigs gter is a robust defense of *apoha*, not a retraction.',
      },
      3: {
        trapName: 'Indiscriminate Particularism',
        whyTempting: 'Particulars are all unique.',
        refutation: 'Even though each particular is unique, particulars differ objectively in causal capacities (*arthakriyā*).',
      },
    },
  },
  {
    id: 'ts-q177',
    number: 177,
    tier: 'Basic',
    subfield: 'sakya-pandita-realism',
    topic: 'Sakya Paṇḍita’s Mongol Diplomacy & Dharma Legacy',
    sourceAnchor: 'Tibetan Historical Annals (1244–1251 CE); Letter to Tibetan Rulers',
    stem: 'Alongside his monumental philosophy, what geopolitical event of 1247 CE tied Sakya Paṇḍita’s prestige permanently to Tibet’s political history?',
    options: [
      'His negotiation with Mongol Prince Godan Khan at Liangzhou, averting full-scale Mongol devastation of Central Tibet and inaugurating the Sakya–Yuan Priest–Patron (*yon mchod*) relationship',
      'His military conquest of Beijing leading a Tibetan cavalry army',
      'His sailing to Sri Lanka to preside over a Theravāda council',
      'His coronation as the First Dalai Lama in Lhasa',
    ],
    correctIndex: 0,
    correctExplanation:
      'Summoned at age 63 by Godan Khan, Sakya Paṇḍita traveled to Liangzhou (1247), negotiated Tibetan submission terms that spared Tibet catastrophic slaughter, and paved the way for his nephew Chögyal Phagpa’s *yon mchod* alliance with Kublai Khan.',
    teachingTakeaway:
      '1247 Liangzhou: Sakya Paṇḍita’s intellectual stature turned him into Tibet’s statesman-protector.',
    distractorAnalysis: {
      1: {
        trapName: 'Military Inversion',
        whyTempting: 'Tibet and Mongols clashed earlier.',
        refutation: 'Sakya Paṇḍita went as a peaceful monk-diplomat, not a cavalry general.',
      },
      2: {
        trapName: 'Geographic Mismatch',
        whyTempting: 'Pāli councils happened in Sri Lanka.',
        refutation: 'Sakya Paṇḍita traveled northeast to Gansu/Liangzhou, never south to Sri Lanka.',
      },
      3: {
        trapName: 'School & Century Swap',
        whyTempting: 'Dalai Lamas later held *yon mchod* ties with Mongols too.',
        refutation: 'The Dalai Lama title was coined in 1578 for Sonam Gyatso (Gelug), three centuries later.',
      },
    },
  },
  {
    id: 'ts-q178',
    number: 178,
    tier: 'Intermediate',
    subfield: 'sakya-pandita-realism',
    topic: 'Five Patriarchs & Lam ’bras Root Text',
    sourceAnchor: 'Sachen Kunga Nyingpo; Sakya Paṇḍita, Thub pa’i dgongs gsal',
    stem: 'What distinctive meditative framework—transmitted from Indian siddha Virūpa through Drokmi Lotsawa to Sachen Kunga Nyingpo—stands as the core esoteric pillar of the Sakya tradition alongside Pramāṇa and Sdom gsum?',
    options: [
      'Lam ’bras ("The Path Including Its Result"), rooted in the Hevajra Tantra and the Vajra Verses (Rdo rje tshig rkang)',
      'The Six-Branch Yoga of Jonang Kālacakra exclusively',
      'The Five Books of Nyingma Semde exclusively',
      'The Ten Stages of Gelug Lam rim only',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sakya’s jewel-in-the-crown contemplative cycle is *Lam ’bras* ("Path with Result"), anchored in Virūpa’s *Vajra Verses* and the *Hevajra Tantra*, teaching the triple appearance/emptiness purification and inseparability of saṃsāra and nirvāṇa.',
    teachingTakeaway:
      'Sakya’s two wings: *Exoteric Scholastic Rigor* (Rigs gter / Sdom gsum) + *Esoteric Hevajra Lam ’bras*.',
    distractorAnalysis: {
      1: {
        trapName: 'Jonang Specialty',
        whyTempting: 'Sakya masters knew Kālacakra too.',
        refutation: 'Six-Branch Kālacakra is Jonang’s defining contemplative trademark, whereas Hevajra Lam ’bras is Sakya’s.',
      },
      2: {
        trapName: 'Nyingma Specialty',
        whyTempting: 'Both are esoteric.',
        refutation: 'Semde belongs to Nyingma Atiyoga, not Sakya.',
      },
      3: {
        trapName: 'Gelug Specialty',
        whyTempting: 'Both use progressive paths.',
        refutation: 'Gelug centers on Guhyasamāja/Cakrasaṃvara/Yamāntaka + Lam rim, not Sakya Lam ’bras.',
      },
    },
  },

  // Subfield 3: tsongkhapa-gelug-prasangika (179..193)
  {
    id: 'ts-q179',
    number: 179,
    tier: 'Intermediate',
    subfield: 'tsongkhapa-gelug-prasangika',
    topic: 'Tsongkhapa’s Conversion of Madhyamaka View in 1398',
    sourceAnchor: 'Tsongkhapa, Rten ’brel bstod pa; Biographies of Tsongkhapa (Wölkha Cholung)',
    stem: 'According to Tibetan intellectual history, what breakthrough happened to Je Tsongkhapa during his intense 1398 retreat at Wölkha Cholung after wrestling for years with Candrakīrti and Buddhapālita?',
    options: [
      'Reading Buddhapālita’s commentary on MMK Ch. 18, he realized directly that emptiness of intrinsic existence entails—and is identical in import with—conventional dependent origination, dissolving his fear of annihilating conventional validity',
      'He abandoned Candrakīrti permanently and converted to Jonang Shentong',
      'He concluded that emptiness cannot be understood through any scripture and burned his books',
      'He decided that conventional pots exist intrinsically from their own side',
    ],
    correctIndex: 0,
    correctExplanation:
      'After years of ascetic retreat and visionary study, reading Buddhapālita’s commentary ignited Tsongkhapa’s decisive awakening to *rten ’byung = bden stong*—inspiring his ecstatic hymn *In Praise of Dependent Origination* (*Rten ’brel bstod pa*).',
    teachingTakeaway:
      '1398 Wölkha breakthrough = Buddhapālita triggers Tsongkhapa’s realization that emptiness *secures* dependent origination.',
    distractorAnalysis: {
      1: {
        trapName: 'Jonang Conversion Myth',
        whyTempting: 'Earlier in life Tsongkhapa met Jonang teachers too.',
        refutation: 'Tsongkhapa emerged from 1398 as the supreme champion of *Rangtong* Prāsaṅgika.',
      },
      2: {
        trapName: 'Anti-Textual Inversion',
        whyTempting: 'Chan has book-burning anecdotes.',
        refutation: 'Immediately after 1398, Tsongkhapa wrote his monumental *Lam rim chen mo* and *Ocean of Reasoning*.',
      },
      3: {
        trapName: 'Substantialist Reversal',
        whyTempting: 'Tsongkhapa defended conventional existence.',
        refutation: 'He realized conventional pots exist *solely* by dependent nominal imputation, never from their own side.',
      },
    },
  },
  {
    id: 'ts-q180',
    number: 180,
    tier: 'Basic',
    subfield: 'tsongkhapa-gelug-prasangika',
    topic: 'Four Great Deeds of Tsongkhapa',
    sourceAnchor: 'Gelug Historiography; Khedrup Je, Dad pa’i ’jug ngogs',
    stem: 'Which four monumental institutional and cultural achievements are celebrated in Gelug history as Tsongkhapa’s "Four Great Deeds" (mdzad chen bzhi)?',
    options: [
      'Restoring the Jowo statue/Jokhang in Lhasa, reviving strict Vinaya observance, founding the Great Prayer Festival (Mönlam Chenmo), and establishing Ganden Monastery (1409)',
      'Translating the Pāli Canon, invading Bhutan, sealing Sakya woodblocks, and building Samye',
      'Authoring the Seven Treasuries, discovering terma in Bhutan, teaching Trekchö, and fleeing to Nepal',
      'Founding Jonang Kumbum, authoring Ri chos nges don rgya mtsho, marrying, and banning Pramāṇa',
    ],
    correctIndex: 0,
    correctExplanation:
      'Tsongkhapa’s Four Great Deeds—restoring the Lhasa Jowo shrine, purifying Vinaya, inaugurating the 1409 Lhasa *Mönlam Chenmo*, and building Ganden Monastery—anchored Gelug’s rapid monastic and philosophical institutionalization.',
    teachingTakeaway:
      'Tsongkhapa paired subtle Madhyamaka philosophy with massive institutional reform centered on Vinaya and Ganden Monastery.',
    distractorAnalysis: {
      1: {
        trapName: 'Historical Hodgepodge',
        whyTempting: 'Contains real Tibetan landmarks.',
        refutation: 'Samye was built in the 8th century, and Tsongkhapa never translated Pāli or invaded Bhutan.',
      },
      2: {
        trapName: 'Longchenpa Biography Swap',
        whyTempting: 'Describes another giant’s life.',
        refutation: 'That summarizes Longchenpa’s exile in Bhutan and authorship of the Seven Treasuries.',
      },
      3: {
        trapName: 'Dolpopa Biography Mix',
        whyTempting: 'Jonang Kumbum and Ri chos are famous.',
        refutation: 'Dolpopa built Jonang Kumbum and wrote *Ri chos*; Tsongkhapa was a celibate Gelug monk who championed Pramāṇa.',
      },
    },
  },
  {
    id: 'ts-q181',
    number: 181,
    tier: 'Advanced',
    subfield: 'tsongkhapa-gelug-prasangika',
    topic: 'Three Stages of Identifying the Object of Negation in Meditation',
    sourceAnchor: 'Tsongkhapa, Lam rim chen mo (Vipaśyanā: Four Essential Points)',
    stem: 'In Gelug analytical meditation on selflessness (*bdag med*), why does Tsongkhapa prescribe "ascertaining the object of negation" as the *first* of the Four Essential Points (*gnad bzhi*) before ascertaining pervasion (*khyab pa*)?',
    options: [
      'Because unless the meditator vividly notices how the "I" feels intrinsically solid and independent (especially when falsely accused or startled), subsequent logic refutes an abstract slogan rather than uprooting felt ego-grasping',
      'Because once you notice the feeling of "I," you stop meditating and conclude the "I" is permanently real',
      'Because pervasion belongs exclusively to Jonang Shentong',
      'Because Tsongkhapa prohibited conceptual logic inside Vipaśyanā meditation',
    ],
    correctIndex: 0,
    correctExplanation:
      'In his famous *Four Essential Points* (*gnad bzhi*: identifying *dgag bya*, ascertaining pervasion of one/different, seeing absence of true identity, seeing absence of true difference), Tsongkhapa uses moments of shock or unjust accusation to catch innate "solid me-ness" red-handed before dismantling it logically.',
    teachingTakeaway:
      'Notice the phenomenology in Gelug meditation: catch the *gut feeling* of solid "ME!" when unjustly blamed, *then* apply the one-or-different test.',
    distractorAnalysis: {
      1: {
        trapName: 'Realist Affirmation Error',
        whyTempting: 'Focuses intensely on felt ego.',
        refutation: 'Observing the felt ego is solely to *expose* the phantom target for dismantling.',
      },
      2: {
        trapName: 'School Mix-Up',
        whyTempting: 'Pervasion is a logical term.',
        refutation: 'Pervasion (*khyab pa*) here is standard Madhyamaka exhaustive-dichotomy reasoning ("if an intrinsic I existed, it would be either identical with or utterly different from the aggregates").',
      },
      3: {
        trapName: 'Anti-Analytical Error',
        whyTempting: 'Calm abiding stops discursive thought.',
        refutation: 'Tsongkhapa explicitly defines Vipaśyanā as *analytical investigation* (*dpyad sgom*) unified with calm abiding.',
      },
    },
  },
  {
    id: 'ts-q182',
    number: 182,
    tier: 'Expert',
    subfield: 'tsongkhapa-gelug-prasangika',
    topic: 'Tsongkhapa on Prāsaṅgika "No Autonomous Thesis"',
    sourceAnchor: 'Tsongkhapa, Lam rim chen mo (on Candrakīrti’s Prasannapadā Ch. 1)',
    stem: 'How does Tsongkhapa reinterpret Candrakīrti’s famous rejection of Bhāviveka’s autonomous inference (*svatantrānumāna*) without turning Prāsaṅgika into anti-rational skepticism?',
    options: [
      'Candrakīrti rejects *only* inferences whose subject/reason rely on intrinsic characteristics (*rang mtshan*) shared as objectively established; Prāsaṅgikas still hold positive theses *conventionally* and generate valid inferential realization via other-acknowledged reasoning (*gzhan grags*)',
      'Candrakīrti actually agreed with Bhāviveka that every pot has intrinsic character conventionally',
      'Prāsaṅgikas reject all conditional "if-then" reasoning and rely solely on silent staring',
      'Candrakīrti meant that only Brahmins can use valid syllogisms',
    ],
    correctIndex: 0,
    correctExplanation:
      'Tsongkhapa threads a brilliant needle: Prāsaṅgikas do NOT reject logic, truth-claims, or valid inference; they reject *svatantra* (autonomous syllogisms presupposing an intrinsically characterized common subject) and generate genuine inferential certainty in the listener using *prasaṅga* consequences and *gzhan grags*.',
    teachingTakeaway:
      'Gelug distinction: *No autonomous syllogism* (due to no conventional *svabhāva*) ≠ *no valid inference or thesis*!',
    distractorAnalysis: {
      1: {
        trapName: 'Svātantrika Collapse',
        whyTempting: 'Confuses the two schools.',
        refutation: 'That is *Bhāviveka’s* Svātantrika view, which Candrakīrti and Tsongkhapa explicitly refute.',
      },
      2: {
        trapName: 'Quietist Reduction',
        whyTempting: 'Prāsaṅgika means "consequence-only."',
        refutation: 'Tsongkhapa insists a valid consequence directly produces *positive inferential knowledge* of emptiness in the opponent’s mind.',
      },
      3: {
        trapName: 'Caste Nonsense',
        whyTempting: 'None.',
        refutation: 'Completely unrelated to Indian Buddhist logic.',
      },
    },
  },
  {
    id: 'ts-q183',
    number: 183,
    tier: 'Intermediate',
    subfield: 'tsongkhapa-gelug-prasangika',
    topic: 'The Sevenfold Reasoning of the Chariot',
    sourceAnchor: 'Candrakīrti, Madhyamakāvatāra 6.150–161; Tsongkhapa, Dbu ma dgongs pa rab gsal',
    stem: 'In Tsongkhapa’s exposition of Candrakīrti’s Sevenfold Reasoning (rnam bdun gyi rigs pa) applied to the self/chariot, what do the sixth and seventh possibilities test beyond the standard five?',
    options: [
      'Whether the chariot/self is identical with the mere *shape* of the assembled parts (6) or identical with the mere *collection/heap* of the parts (7)',
      'Whether the chariot was built in India (6) or imported from China (7)',
      'Whether the chariot exists only on Tuesdays (6) or only in dreams (7)',
      'Whether the chariot possesses Buddha-nature (6) or ālayavijñāna (7)',
    ],
    correctIndex: 0,
    correctExplanation:
      'Candrakīrti expands Nāgārjuna’s fivefold search (same, different, basis, dependent, possessor) by adding two more subtle candidates common in Buddhist realism: (6) the mere *collection/composite* (*tshogs pa*) and (7) the *shape/configuration* (*dbyibs*)—refuting all seven to reveal nominal dependent designation.',
    teachingTakeaway:
      'Fivefold search + Collection (6) + Shape (7) = Candrakīrti and Tsongkhapa’s exhaustive Sevenfold Chariot Analysis.',
    distractorAnalysis: {
      1: {
        trapName: 'Historical Foil',
        whyTempting: 'None.',
        refutation: 'Sevenfold reasoning is strictly ontological mereology, not trade history.',
      },
      2: {
        trapName: 'Temporal Foil',
        whyTempting: 'None.',
        refutation: 'Unrelated to days of the week.',
      },
      3: {
        trapName: 'Cross-Doctrine Mix',
        whyTempting: 'Both are major Tibetan terms.',
        refutation: 'Neither Buddha-nature nor ālayavijñāna is part of the Sevenfold Chariot search.',
      },
    },
  },
  {
    id: 'ts-q184',
    number: 184,
    tier: 'Advanced',
    subfield: 'tsongkhapa-gelug-prasangika',
    topic: 'Two Ways of Negating "Self-Arising" & "Other-Arising"',
    sourceAnchor: 'Tsongkhapa, Rtsa she ṭīk chen (Ocean of Reasoning, Ch. 1 on MMK 1.1)',
    stem: 'In Ocean of Reasoning (commenting on Nāgārjuna’s MMK 1.1: "Not from itself, not from another..."), why does Tsongkhapa emphasize that Candrakīrti refutes *arising from an intrinsically distinct other* (gzhan skye) rather than ordinary conventional causation?',
    options: [
      'Because in everyday convention, a sprout arises from a seed (its conventional cause), whereas Candrakīrti refutes arising from an *intrinsically separate, self-established other* (which would entail absurdly that anything could arise from anything, like darkness from a flame)',
      'Because Tsongkhapa asserts that seeds have nothing to do with sprouts even conventionally',
      'Because Nāgārjuna intended to prove that sprouts arise from themselves (bdag skye) like Sāṃkhya',
      'Because Tsongkhapa argues that only invisible spirits produce sprouts',
    ],
    correctIndex: 0,
    correctExplanation:
      'Tsongkhapa carefully safeguards conventional causation: if seed and sprout were *intrinsically* other (*svabhāva*-distinct), they would have zero intrinsic dependency—making a sprout just as "other" from a flame as from a seed; negating *intrinsic* other-arising leaves *dependent* seed-to-sprout causality intact.',
    teachingTakeaway:
      'Refuting *gzhan skye* (intrinsic other-arising) is what rescues *conventional* seed-to-sprout dependence!',
    distractorAnalysis: {
      1: {
        trapName: 'Khyab ches (Over-Negation)',
        whyTempting: 'MMK 1.1 sounds like it rejects causation outright.',
        refutation: 'Tsongkhapa warns explicitly against thinking MMK 1.1 denies conventional seed-to-sprout causation.',
      },
      2: {
        trapName: 'Sāṃkhya Inversion',
        whyTempting: 'Sāṃkhya defends *satkāryavāda* (self-arising).',
        refutation: 'Nāgārjuna and Candrakīrti refute self-arising first of all in MMK 1.1.',
      },
      3: {
        trapName: 'Animistic Foil',
        whyTempting: 'None.',
        refutation: 'Unrelated to Madhyamaka causation analysis.',
      },
    },
  },
  {
    id: 'ts-q185',
    number: 185,
    tier: 'Expert',
    subfield: 'tsongkhapa-gelug-prasangika',
    topic: 'Space & Emptiness as Uncompounded Conventionalities',
    sourceAnchor: 'Tsongkhapa, Lam rim chen mo; Gelug Yig cha',
    stem: 'In Gelug Prāsaṅgika ontology, how can emptiness—which is an uncompounded, permanent phenomenon (*rtag pa* / mere absence of true existence)—avoid becoming an intrinsically established absolute?',
    options: [
      'Because emptiness depends entirely on its basis (the empty pot or mind) and nominal designation: without a pot, there is no "emptiness of the pot"; hence emptiness itself is empty of inherent existence (śūnyatāśūnyatā)',
      'Because emptiness is actually an impermanent physical flame that burns out in three seconds',
      'Because emptiness is the sole truly established reality exempt from dependent designation',
      'Because Tsongkhapa excludes emptiness from both Conventional and Ultimate Truth',
    ],
    correctIndex: 0,
    correctExplanation:
      'Tsongkhapa classifies emptiness as permanent (not momentarily arising/perishing from causes), yet strictly *dependent* on its basis of emptiness (*stong gzhi*) and conceptual imputation—meaning emptiness itself lacks true establishment and is wholly Rangtong.',
    teachingTakeaway:
      'Even ultimate emptiness is *dependently imputed* on the phenomena that are empty—never a free-floating absolute.',
    distractorAnalysis: {
      1: {
        trapName: 'Impermanence Confusion',
        whyTempting: 'Most real things in Buddhism are impermanent.',
        refutation: 'In Gelug ontology, emptiness as a non-affirming absence is *unconditioned/permanent* (*rtag pa*), though dependent.',
      },
      2: {
        trapName: 'Ultimate Reification Trap',
        whyTempting: 'Ultimate truth sounds self-established.',
        refutation: 'Making emptiness truly established is the exact *śūnyatādṛṣṭi* ("view of emptiness") Nāgārjuna called incurable.',
      },
      3: {
        trapName: 'Exclusion Error',
        whyTempting: 'None.',
        refutation: 'Emptiness is literally the *definition* of Ultimate Truth in Gelug.',
      },
    },
  },
  {
    id: 'ts-q186',
    number: 186,
    tier: 'Intermediate',
    subfield: 'tsongkhapa-gelug-prasangika',
    topic: 'Gyaltsab Je & Khedrup Je',
    sourceAnchor: 'Gelug Founding Lineage (Rgyal tshab rje & Mkhas grub rje)',
    stem: 'Which two chief disciples of Je Tsongkhapa—formally revered alongside him as "the Father and Two Spiritual Sons" (rje yab sras gsum)—codified Gelug Pramāṇa, Abhisamayālaṃkāra, and Prāsaṅgika polemics?',
    options: [
      'Gyaltsab Dharma Rinchen (1364–1432) and Khedrup Gelek Palzang (1385–1438)',
      'Gorampa Sönam Senge and Shākya Chokden',
      'Longchen Rabjam and Rigdzin Kumarādza',
      'Dolpopa Sherab Gyaltsen and Jetsun Tāranātha',
    ],
    correctIndex: 0,
    correctExplanation:
      'Gyaltsab Je (the first Ganden Tripa after Tsongkhapa) and Khedrup Je (author of *Opening the Eyes of the Fortunate* / *Stong thun chen mo*) together with Tsongkhapa form *rje yab sras gsum*, crystallizing Gelug’s classic commentarial canon.',
    teachingTakeaway:
      'Rje yab sras gsum = Tsongkhapa + Gyaltsab Je + Khedrup Je.',
    distractorAnalysis: {
      1: {
        trapName: 'Sakya Rivals Swap',
        whyTempting: 'Major 15th-century debaters.',
        refutation: 'Gorampa and Shākya Chokden were *Sakya* critics of Tsongkhapa.',
      },
      2: {
        trapName: 'Nyingma Dzogchen Swap',
        whyTempting: 'Famous teacher-disciple pair.',
        refutation: 'Longchenpa and Kumarādza belong to 14th-century Nyingma.',
      },
      3: {
        trapName: 'Jonang Swap',
        whyTempting: 'Major Tibetan masters.',
        refutation: 'Dolpopa and Tāranātha were the twin pillars of Jonang Shentong.',
      },
    },
  },
  {
    id: 'ts-q187',
    number: 187,
    tier: 'Basic',
    subfield: 'tsongkhapa-gelug-prasangika',
    topic: 'Direct vs. Inferential Realization of Emptiness',
    sourceAnchor: 'Tsongkhapa, Lam rim chen mo (Śamatha–Vipaśyanā Union)',
    stem: 'In Gelug soteriology, what marks the transition from the Path of Preparation (*sbyor lam*) to the Path of Seeing (*mthong lam* / first Bodhisattva bhūmi)?',
    options: [
      'The conceptual mental image (don spyi) of emptiness drops away, giving rise to direct, non-conceptual yogic perception (rnal ’byor mngon sum) of emptiness unified with calm abiding',
      'The meditator ceases practicing ethical compassion completely',
      'The meditator replaces emptiness with Phya pa’s realist universals',
      'The meditator proves the existence of an eternal self',
    ],
    correctIndex: 0,
    correctExplanation:
      'Throughout the Paths of Accumulation and Preparation, emptiness is cognized via an inferential conceptual image (*don spyi*). At the Path of Seeing, that conceptual veil vanishes in direct non-conceptual yogic perception (*rnal ’byor mngon sum*), inaugurating the first Noble bhūmi.',
    teachingTakeaway:
      'Gelug meditation trajectory: *Conceptual inference* of med dgag → *Union of śamatha & vipaśyanā* → *Non-conceptual direct perception* at Path of Seeing.',
    distractorAnalysis: {
      1: {
        trapName: 'Ethical Abandonment Error',
        whyTempting: 'Non-duality sounds beyond ethics.',
        refutation: 'Compassion and generosity actually *intensify* exponentially from the first bhūmi onward.',
      },
      2: {
        trapName: 'Sangphu Import',
        whyTempting: 'Both mention *don spyi*.',
        refutation: 'On the Path of Seeing, even the *don spyi* of emptiness drops away into direct non-conceptual vision.',
      },
      3: {
        trapName: 'Ātman Inversion',
        whyTempting: 'None.',
        refutation: 'The Path of Seeing directly realizes *anātman / śūnyatā*.',
      },
    },
  },
  {
    id: 'ts-q188',
    number: 188,
    tier: 'Expert',
    subfield: 'tsongkhapa-gelug-prasangika',
    topic: 'Apparent Inherence vs. True Existence',
    sourceAnchor: 'Tsongkhapa, Lam rim chen mo; Jamyang Zhepa, Grub mtha’ chen mo',
    stem: 'Why does Gelug Prāsaṅgika assert that for anyone short of Buddhahood, even after realizing emptiness directly, ordinary sensory objects continue to *appear* as though intrinsically established (*bden snang*) during post-meditation?',
    options: [
      'Because cognitive obscurations (shes sgrib)—the deep, involuntary perceptual imprints of beginningless ignorance—cause false appearances of intrinsic solidity even after intellectual assent and afflictive grasping have been severed',
      'Because objects actually *do* regain intrinsic existence whenever you open your eyes',
      'Because Buddhas secretly project solid illusions to trick Bodhisattvas',
      'Because eye consciousness is permanently immune to any meditative purification even at Buddhahood',
    ],
    correctIndex: 0,
    correctExplanation:
      'Tsongkhapa’s distinction between *grasping* (*bden ’dzin* = afflictive obscuration) and *false appearance* (*bden snang* = cognitive obscuration imprint) explains how an Arhat or 7th-bhūmi Bodhisattva sees illusory appearances *appearing* solid without believing or grasping them as solid—just like knowing a movie is flat pixels while seeing 3D depth.',
    teachingTakeaway:
      'Seeing a mirage (false appearance = *shes sgrib*) ≠ believing there is real water (afflictive grasping = *nyon sgrib*).',
    distractorAnalysis: {
      1: {
        trapName: 'Ontological Oscillation',
        whyTempting: 'Things look solid again after meditation.',
        refutation: 'Things *never* possess intrinsic existence; only the mistaken *appearance* persists until Buddhahood.',
      },
      2: {
        trapName: 'Divine Deception Foil',
        whyTempting: 'Cartesian demon parallels.',
        refutation: 'False appearances stem from one’s own beginningless karmic imprints, not a Buddha’s trick.',
      },
      3: {
        trapName: 'Permanent Dualism Error',
        whyTempting: 'Eye consciousness persists.',
        refutation: 'At Buddhahood, even *cognitive obscurations* (*bden snang*) are completely purified.',
      },
    },
  },
  {
    id: 'ts-q189',
    number: 189,
    tier: 'Intermediate',
    subfield: 'tsongkhapa-gelug-prasangika',
    topic: 'Tsongkhapa on Buddha-Nature (Tathāgatagarbha)',
    sourceAnchor: 'Tsongkhapa, Legs bshad snying po; Gyaltsab Je, Rgyud bla ma’i ṭīk',
    stem: 'How do Tsongkhapa and Gyaltsab Je interpret Tathāgatagarbha (Buddha-nature) in Maitreya’s Uttaratantra so that it aligns seamlessly with Gelug Rangtong Prāsaṅgika?',
    options: [
      'They identify Buddha-nature primarily with the mind’s *emptiness of true existence* (its natural purity, rang bzhin rnam dag) paired conventionally with the mind’s clear-light knowing capacity—both empty of intrinsic self-establishment',
      'They reject Uttaratantra completely as an unauthentic Chinese Chan scripture',
      'They affirm Dolpopa’s thesis that Buddha-nature is an unconditioned, permanent, self-established substance',
      'They claim only Gelug monks possess Buddha-nature while other beings do not',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Gyaltsab Je’s landmark Uttaratantra commentary (reflecting Tsongkhapa’s teaching), *tathāgatagarbha* is never a permanent entity: it is the *emptiness* of the mind’s own nature (allowing stains to be removed) together with the mind’s conventional luminous potential to mature into omniscient Buddhahood.',
    teachingTakeaway:
      'Gelug Buddha-nature = *mind’s emptiness of inherence* (making transformation possible) + *clear-light knowing continuum*, NOT an eternal unconditioned essence.',
    distractorAnalysis: {
      1: {
        trapName: 'Canon Rejection Myth',
        whyTempting: 'Gelug ranks Uttaratantra carefully.',
        refutation: 'Gelug reveres Uttaratantra as one of Maitreya’s Five Treatises studied across all Gelug monasteries.',
      },
      2: {
        trapName: 'Shentong Capitulation',
        whyTempting: 'Uttaratantra is Jonang’s favorite proof-text.',
        refutation: 'Gyaltsab Je’s commentary explicitly refutes Jonang substantialist readings of Uttaratantra.',
      },
      3: {
        trapName: 'Sectarian Absurdity',
        whyTempting: 'None.',
        refutation: 'All Mahāyāna schools affirm universal sentient potential for Buddhahood.',
      },
    },
  },
  {
    id: 'ts-q190',
    number: 190,
    tier: 'Advanced',
    subfield: 'tsongkhapa-gelug-prasangika',
    topic: 'Gyaltsab Je vs. Khedrup Je on Sūtra/Tantra Hermeneutics',
    sourceAnchor: 'Khedrup Je, Stong thun chen mo (Great Dose of Emptiness)',
    stem: 'What enduring function did Khedrup Je’s *Great Dose of Emptiness* (Stong thun chen mo) serve in establishing Gelug philosophical orthodoxy after Tsongkhapa’s passing?',
    options: [
      'It systematically defended Tsongkhapa’s Prāsaṅgika innovations—including med dgag emptiness, conventional valid cognition, and refutation of Shentong and svasaṃvedana—against early 15th-century Sakya, Kagyu, and Jonang objections',
      'It recanted Tsongkhapa’s Eight Uncommon Tenets in favor of Gorampa’s spros bral',
      'It banned Guhyasamāja Tantra from Ganden Monastery',
      'It merged Gelug with Bon ritualism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Khedrup Je’s *Stong thun chen mo* ("Great Treatise on Emptiness") became Gelug’s sharpest polemical-systematic defense of Tsongkhapa’s Prāsaṅgika, clarifying *khyab ches / khyab chungs*, refuting *gzhan stong*, and dismantling alternative Tibetan readings.',
    teachingTakeaway:
      '*Stong thun chen mo* = Khedrup Je’s razor-sharp systemic shield protecting Tsongkhapa’s legacy.',
    distractorAnalysis: {
      1: {
        trapName: 'Chronology & Loyalty Error',
        whyTempting: 'Debates occurred vigorously.',
        refutation: 'Khedrup Je died in 1438 (before Gorampa even wrote *Lta ba’i shan ’byed*) and fiercely defended Tsongkhapa’s tenets.',
      },
      2: {
        trapName: 'Anti-Tantra Inversion',
        whyTempting: 'None.',
        refutation: 'Khedrup Je was a master of Guhyasamāja and Kālacakra tantras.',
      },
      3: {
        trapName: 'Bon Mix-Up',
        whyTempting: 'None.',
        refutation: 'Completely unrelated.',
      },
    },
  },
  {
    id: 'ts-q191',
    number: 191,
    tier: 'Expert',
    subfield: 'tsongkhapa-gelug-prasangika',
    topic: 'Gelug Yig cha Textbook Diversity',
    sourceAnchor: 'Sera Jetsun Chökyi Gyaltsen; Panchen Sonam Drakpa; Jamyang Zhepa',
    stem: 'Why do the three great Gelug monastic universities (Sera, Drepung, Ganden) maintain distinct *yig cha* textbook lineages (such as Jetsunpa, Panchen, and Jamyang Zhepa) rather than one single monolithic manual?',
    options: [
      'Because Tsongkhapa’s own works left subtle interpretive puzzles—such as exact definitions of conventional valid cognition, Prāsaṅgika memory without rang rig, and Two-Truths nuances—yielding lively internal debate within shared loyalty to Tsongkhapa',
      'Because Sera follows Jonang Shentong, Drepung follows Dzogchen, and Ganden follows Sakya',
      'Because monks at different monasteries speak mutually unintelligible languages',
      'Because Tsongkhapa forbade any student from writing commentaries on his works',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just as medieval Thomists or Scotists debated fine points internally, Gelug colleges institutionalized healthy internal dialectic across *yig cha* authors (Sera Je/Ganden Jangtse’s Jetsunpa, Drepung Loseling’s Panchen Sonam Drakpa, Drepung Gomang’s Jamyang Zhepa).',
    teachingTakeaway:
      'Even inside "Gelug," Sera Je and Drepung Gomang debate each other vigorously over technical readings of Tsongkhapa!',
    distractorAnalysis: {
      1: {
        trapName: 'School Conflation',
        whyTempting: 'Colleges differ noticeably.',
        refutation: 'All three great Gelug seats adhere strictly to Tsongkhapa’s Gelug Prāsaṅgika framework.',
      },
      2: {
        trapName: 'Linguistic Myth',
        whyTempting: 'Monks came from Kham, Amdo, Ü-Tsang, Mongolia.',
        refutation: 'All monastic debate uses standardized classical scholastic Tibetan.',
      },
      3: {
        trapName: 'Authorship Prohibition Myth',
        whyTempting: 'None.',
        refutation: 'Tsongkhapa actively encouraged Gyaltsab, Khedrup, and his heirs to compose rigorous treatises.',
      },
    },
  },
  {
    id: 'ts-q192',
    number: 192,
    tier: 'Basic',
    subfield: 'tsongkhapa-gelug-prasangika',
    topic: 'Med dgag vs. Ma yin dgag Everyday Example',
    sourceAnchor: 'Gelug Collected Topics (Bsdus grwa); Tsongkhapa, Legs bshad snying po',
    stem: 'Which everyday pair of English sentences accurately illustrates the Gelug logical distinction between a *non-affirming negation* (med dgag) and an *affirming negation* (ma yin dgag)?',
    options: [
      '"There is no pot on this table" (med dgag: simply negates a pot) vs. "Devadatta is a non-Brahmin" (ma yin dgag: negates Brahmin while implying he belongs to another social class)',
      '"Fire is hot" (med dgag) vs. "Ice is cold" (ma yin dgag)',
      '"All things exist eternally" (med dgag) vs. "Nothing exists at all" (ma yin dgag)',
      '"Perception is direct" (med dgag) vs. "Inference uses smoke" (ma yin dgag)',
    ],
    correctIndex: 0,
    correctExplanation:
      'Classical Indian and Gelug logic define *med dgag* (*prasajya*) as a pure negation whose emphasis stops at negating the target ("a Brahmin does not drink beer" / "no pot on the table"), whereas *ma yin dgag* (*paryudāsa*) negates X while projecting an alternative positive Y ("he is a non-Brahmin" = another caste).',
    teachingTakeaway:
      'Test any negation: does it just say "no X" (*med dgag*), or does it smuggle in "not X, rather Y" (*ma yin dgag*)?',
    distractorAnalysis: {
      1: {
        trapName: 'Affirmative Pair',
        whyTempting: 'Standard Tibetan debate examples.',
        refutation: 'Both statements are positive affirmations, not negations.',
      },
      2: {
        trapName: 'Ontological Extremes Pair',
        whyTempting: 'Eternalism and nihilism.',
        refutation: 'Those are extreme philosophical views, not the two logical classes of negation.',
      },
      3: {
        trapName: 'Pramāṇa Pair',
        whyTempting: 'Standard epistemology examples.',
        refutation: 'Neither illustrates *prasajya* vs. *paryudāsa* negation syntax.',
      },
    },
  },
  {
    id: 'ts-q193',
    number: 193,
    tier: 'Advanced',
    subfield: 'tsongkhapa-gelug-prasangika',
    topic: 'Tsongkhapa’s Critique of Svātantrika Yogācāra',
    sourceAnchor: 'Tsongkhapa, Legs bshad snying po (on Śāntarakṣita & Kamalaśīla)',
    stem: 'In Essence of True Eloquence (Legs bshad snying po), how does Tsongkhapa evaluate Śāntarakṣita and Kamalaśīla’s Yogācāra–Svātantrika synthesis?',
    options: [
      'He deeply respects their brilliance and their defeat of Moheyan, yet classifies their retention of conventional intrinsic character (rang mtshan) and rejection of conventional external matter as provisional steps short of Candrakīrti’s complete Prāsaṅgika',
      'He rejects Kamalaśīla’s Bhāvanākrama and sides with Heshang Moheyan',
      'He ranks Śāntarakṣita higher than Nāgārjuna and Candrakīrti in Madhyamaka subtlety',
      'He accuses Śāntarakṣita of secretly authoring Dolpopa’s Mountain Doctrine',
    ],
    correctIndex: 0,
    correctExplanation:
      'Tsongkhapa honors Śāntarakṣita and Kamalaśīla thoroughly while marking *two* key gaps relative to Candrakīrti: (1) Svātantrikas accept intrinsic character conventionally (*rang mtshan*), and (2) Yogācāra–Svātantrikas deny external objects conventionally.',
    teachingTakeaway:
      'Remember this contrast: *Tsongkhapa* ranks Śāntarakṣita below Candrakīrti; *Ju Mipham* treats Śāntarakṣita and Candrakīrti as equal summits.',
    distractorAnalysis: {
      1: {
        trapName: 'Samye Reversal',
        whyTempting: 'Tsongkhapa critiqued Śāntarakṣita.',
        refutation: 'Tsongkhapa heavily cited Kamalaśīla’s *Bhāvanākrama* throughout *Lam rim chen mo*.',
      },
      2: {
        trapName: 'Mipham Attribution',
        whyTempting: 'Later Nyingmapas elevated Śāntarakṣita dramatically.',
        refutation: 'Tsongkhapa unequivocally placed Candrakīrti’s Prāsaṅgika above Svātantrika.',
      },
      3: {
        trapName: 'Six-Century Anachronism',
        whyTempting: 'None.',
        refutation: 'Śāntarakṣita lived 600 years before Dolpopa.',
      },
    },
  },

  // Subfield 4: gorampa-sakya-critique (194..207)
  {
    id: 'ts-q194',
    number: 194,
    tier: 'Intermediate',
    subfield: 'gorampa-sakya-critique',
    topic: 'Gorampa’s "Single Negation" vs. Tsongkhapa’s Qualified Negation',
    sourceAnchor: 'Gorampa, Lta ba’i shan ’byed; Nges don rab gsal',
    stem: 'Why does Gorampa reject Tsongkhapa’s claim that Madhyamaka reasoning negates *only* "true establishment" while leaving "pots" unnegated?',
    options: [
      'Because in direct ultimate investigation, searching for a pot reveals nothing whatsoever—meaning the pot itself fails ultimate scrutiny; saving the pot via a "[truly]" qualifier smuggles conventional realism past Madhyamaka’s razor',
      'Because Gorampa believes pots are permanent unconditioned substances that can never be broken',
      'Because Gorampa denies that pots hold water conventionally when nobody is analyzing them',
      'Because Gorampa rejects Nāgārjuna’s Mūlamadhyamakakārikā altogether',
    ],
    correctIndex: 0,
    correctExplanation:
      'Gorampa insists that under Candrakīrti’s ultimate analysis, *every* phenomenon—sprout, pot, self—is dismantled completely so that all four extremes collapse; adding "[truly]" makes Nāgārjuna leave ordinary pots standing inside ultimate inquiry.',
    teachingTakeaway:
      'Tsongkhapa: "Ultimate analysis only refutes *inherent* pot." Gorampa: "Ultimate analysis dissolves *pot* across all four corners so non-conceptual *spros bral* shines!"',
    distractorAnalysis: {
      1: {
        trapName: 'Realist Inversion',
        whyTempting: 'None.',
        refutation: 'Gorampa holds pots are wholly illusory and empty.',
      },
      2: {
        trapName: 'Behavioral Absurdity',
        whyTempting: 'Gorampa denies pots survive ultimate analysis.',
        refutation: 'Gorampa fully accepts that in *unanalyzed* worldly custom, pots hold water.',
      },
      3: {
        trapName: 'Anti-Nāgārjuna Error',
        whyTempting: 'None.',
        refutation: 'Gorampa’s entire critique invokes Nāgārjuna and Candrakīrti directly.',
      },
    },
  },
  {
    id: 'ts-q195',
    number: 195,
    tier: 'Advanced',
    subfield: 'gorampa-sakya-critique',
    topic: 'Taktsang Lotsawa’s Threefold Levels of Reality',
    sourceAnchor: 'Taktsang Lotsawa, Grub mtha’ kun shes (Autocommentary)',
    stem: 'How does Taktsang Lotsawa organize Buddhist viewpoints to explain why Candrakīrti’s Prāsaṅgika needs *no* formal Dharmakīrtian conventional *pramāṇa*?',
    options: [
      'Through three progressive levels: (1) No-analysis / Worldly custom (’jig rten grags sde), (2) Slight-analysis (rational causality/pramāṇa), and (3) Exhaustive ultimate analysis (freedom from all four extremes, where pramāṇa dissolves)',
      'Through one single level where Vaibhāṣika atoms equal Buddhahood',
      'Through two levels: astrology and Vinaya fasting',
      'Through rejecting all three levels in favor of pure skepticism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Taktsang’s famous three-tier hermeneutic—*unanalyzed worldly consensus* (*ma brtags nyams dga’*), *slight analytical reasoning* (*cung zad dpyad pa*), and *ultimate thorough investigation* (*legs par dpyad pa*)—argues Prāsaṅgika operates at levels 1 and 3, accusing Tsongkhapa of confusing level 2 (Dharmakīrtian *pramāṇa*) with Candrakīrti.',
    teachingTakeaway:
      'Taktsang’s 3 levels: (1) Worldly custom, (2) Slight-analysis *pramāṇa*, (3) Ultimate *spros bral*.',
    distractorAnalysis: {
      1: {
        trapName: 'Vaibhāṣika Collapse',
        whyTempting: 'None.',
        refutation: 'Taktsang refutes Vaibhāṣika atomism thoroughly in *Grub mtha’ kun shes*.',
      },
      2: {
        trapName: 'Trivialization Error',
        whyTempting: 'None.',
        refutation: 'Completely unrelated to Taktsang’s systematic doxography.',
      },
      3: {
        trapName: 'Skeptical Distortion',
        whyTempting: 'Taktsang critiques foundational *pramāṇa* in Prāsaṅgika.',
        refutation: 'Taktsang vigorously affirms level 1 worldly custom and level 3 non-dual realization.',
      },
    },
  },
  {
    id: 'ts-q196',
    number: 196,
    tier: 'Expert',
    subfield: 'gorampa-sakya-critique',
    topic: 'Gorampa on Candrakīrti’s "Two Conventional Truths"',
    sourceAnchor: 'Gorampa, Nges don rab gsal; Candrakīrti, Madhyamakāvatāra 6.23–28',
    stem: 'How does Gorampa interpret Candrakīrti’s distinction between *real conventionalities* (yang dag kun rdzob, e.g., water) and *unreal conventionalities* (log pa’i kun rdzob, e.g., mirages) without adopting Tsongkhapa’s *tha snyad tshad ma*?',
    options: [
      'Strictly relative to *ordinary worldly consensus* (unimpaired sense organs vs. jaundiced/mirage illusions)—not as epistemically certified objective truths established by Dharmakīrtian valid cognition',
      'By declaring that "real conventionalities" possess ultimate intrinsic existence while "unreal conventionalities" do not',
      'By arguing that mirages quench thirst just as well as real water conventionally',
      'By claiming Candrakīrti never distinguished real from unreal conventionalities',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Madhyamakāvatāra 6.25, Candrakīrti divides conventions *solely from the perspective of ordinary worldly perception* (*’jig rten ngor*). Gorampa insists this worldly distinction is pragmatic (unimpaired eye vs. cataract), never a Gelug-style Pramāṇa certification of conventional existence.',
    teachingTakeaway:
      'Both Gelug and Sakya distinguish real water from mirages—Gelug via *tha snyad tshad ma*, Gorampa purely via *ordinary worldly consensus*.',
    distractorAnalysis: {
      1: {
        trapName: 'Substantialist Misreading',
        whyTempting: '"Real conventional" (*yang dag kun rdzob*) sounds solid.',
        refutation: 'Both Gelug and Sakya agree *yang dag kun rdzob* lacks ultimate intrinsic reality.',
      },
      2: {
        trapName: 'Pragmatic Absurdity',
        whyTempting: 'Both water and mirages are empty.',
        refutation: 'Gorampa strictly preserves the practical worldly distinction between water and mirages.',
      },
      3: {
        trapName: 'Textual Denial Error',
        whyTempting: 'None.',
        refutation: 'Madhyamakāvatāra 6.25 explicitly states this distinction.',
      },
    },
  },
  {
    id: 'ts-q197',
    number: 197,
    tier: 'Intermediate',
    subfield: 'gorampa-sakya-critique',
    topic: 'Gorampa on Emptiness as "Not Even Non-Existent"',
    sourceAnchor: 'Gorampa, Lta ba’i shan ’byed; Nāgārjuna, MMK 13.7–8',
    stem: 'Why does Gorampa quote Nāgārjuna’s MMK 13.7 ("If there were anything non-empty, there would be something empty; since nothing is non-empty, how could there be emptiness?") against Tsongkhapa?',
    options: [
      'To prove that emptiness is not an objective property or determinable "absence" remaining after things are analyzed—rather, emptiness itself dissolves alongside the empty phenomenon into spros bral beyond existence and non-existence',
      'To prove that everything is actually non-empty and inherently real',
      'To prove that Nāgārjuna never taught emptiness at all',
      'To defend Dolpopa’s permanent unconditioned Dharmadhātu',
    ],
    correctIndex: 0,
    correctExplanation:
      'Gorampa reads MMK 13.7–8 as exploding any attempt to turn "emptiness" (even as a non-affirming negation *med dgag*) into a stable object apprehended by ultimate reasoning: once the thing dissolves, its negation dissolves with it into *spros bral*.',
    teachingTakeaway:
      'When the target vanishes, the negation of the target vanishes too—leaving *spros bral* beyond conceptual tracking.',
    distractorAnalysis: {
      1: {
        trapName: 'Realist Inversion',
        whyTempting: 'Line 1 says "since nothing is non-empty..."',
        refutation: '"Nothing is non-empty" affirms *universal* emptiness—just refusing to hypostatize emptiness into a separate object.',
      },
      2: {
        trapName: 'Absurd Inference',
        whyTempting: 'None.',
        refutation: 'Nāgārjuna is warning against *reifying* emptiness, never abandoning it.',
      },
      3: {
        trapName: 'Jonang Misattribution',
        whyTempting: 'Criticizing Gelug sounds Jonang-friendly.',
        refutation: 'Gorampa uses MMK 13.7–8 just as fiercely against Dolpopa’s permanent Dharmadhātu.',
      },
    },
  },
  {
    id: 'ts-q198',
    number: 198,
    tier: 'Basic',
    subfield: 'gorampa-sakya-critique',
    topic: 'Meaning of "Four Extremes" (Mtha’ bzhi)',
    sourceAnchor: 'Gorampa, Lta ba’i shan ’byed; Nāgārjuna, MMK 25.24',
    stem: 'In Gorampa’s Sakya Madhyamaka, what are the exact "Four Extremes" (mtha’ bzhi) transcended by *spros bral* (freedom from conceptual proliferation)?',
    options: [
      'Existence (yod), non-existence (med), both existence-and-non-existence (gnyis ka), and neither existence-nor-non-existence (gnyis min)',
      'North, south, east, and west',
      'Birth, aging, sickness, and death',
      'Small Scope, Middling Scope, Great Scope, and Vajrayāna',
    ],
    correctIndex: 0,
    correctExplanation:
      'Inherited directly from Nāgārjuna’s *catuṣkoṭi* (tetralemma), the Four Extremes (*mtha’ bzhi*) exhaust every conceptual predicate—affirmation, negation, conjunction, and double-negation—transcended in direct *spros bral*.',
    teachingTakeaway:
      'Mtha’ bzhi = existence, non-existence, both, neither. Spros bral = stepping cleanly out of all four.',
    distractorAnalysis: {
      1: {
        trapName: 'Spatial Literalism',
        whyTempting: 'Four directions appear in maṇḍalas.',
        refutation: 'In Madhyamaka, *mtha’ bzhi* always refers to the four logical-ontological extremes.',
      },
      2: {
        trapName: 'Four Sufferings Swap',
        whyTempting: 'Foundational Buddhist quartet.',
        refutation: 'Those are the four basic biological sufferings of saṃsāra.',
      },
      3: {
        trapName: 'Path Stages Swap',
        whyTempting: 'Tibetan path tiers.',
        refutation: 'Unrelated to the tetralemma.',
      },
    },
  },
  {
    id: 'ts-q199',
    number: 199,
    tier: 'Expert',
    subfield: 'gorampa-sakya-critique',
    topic: 'Taktsang’s Later Respect / Regret Accounts',
    sourceAnchor: 'Taktsang Lotsawa biographies; Gelug–Sakya historical notes',
    stem: 'How did Taktsang Lotsawa’s intense 15th-century polemical attack on Tsongkhapa (*Eighteen Great Contradictions*) influence Tibetan inter-school scholastic culture over subsequent centuries?',
    options: [
      'It forced Gelug scholars (such as Panchen Sonam Drakpa and Jamyang Zhepa) to refine and tighten every logical step of Prāsaṅgika–Pramāṇa compatibility, producing Tibet’s deepest epistemological literature—even as later Sakya/Gelug accounts report Taktsang coming to revere Tsongkhapa’s stature',
      'It caused the immediate total collapse of all Gelug monasteries in 1475',
      'It was ignored completely and never read by a single Gelug scholar',
      'It led Taktsang to abandon Buddhism for Bon philosophy',
    ],
    correctIndex: 0,
    correctExplanation:
      'Taktsang’s *Grub mtha’ kun shes* acted as a formidable whetstone sharpening Tibetan Madhyamaka for 400 years: major Gelug rejoinders answered his 18 contradictions point-by-point, while Sakya/Gelug traditions recount Taktsang composing a verse of praise acknowledging Tsongkhapa’s extraordinary genius.',
    teachingTakeaway:
      'Polemics in Tibet functioned as mutual sharpening—Taktsang’s 18 contradictions forced Gelug epistemology to reach peak analytical rigor.',
    distractorAnalysis: {
      1: {
        trapName: 'Institutional Collapse Myth',
        whyTempting: 'His critique was devastatingly sharp.',
        refutation: 'Gelug monasteries continued expanding rapidly throughout the 15th–17th centuries.',
      },
      2: {
        trapName: 'Obscurity Myth',
        whyTempting: 'Some texts were banned later.',
        refutation: 'Gelug scholars studied and explicitly refuted Taktsang’s 18 contradictions in detail.',
      },
      3: {
        trapName: 'Apostasy Foil',
        whyTempting: 'None.',
        refutation: 'Taktsang remained an orthodox Sakya abbot and master of Kālacakra/Madhyamaka.',
      },
    },
  },
  {
    id: 'ts-q200',
    number: 200,
    tier: 'Advanced',
    subfield: 'gorampa-sakya-critique',
    topic: 'Ngorchen Kunga Zangpo & Sakya Sub-Schools',
    sourceAnchor: 'Ngorchen Kunga Zangpo (1382–1456); Sakya Ngor/Tsar/Sakya Branches',
    stem: 'What institutional and philosophical role did Ngorchen Kunga Zangpo (founder of Ngor Ewam Chöden in 1429) play in shaping the Sakya scholastic world that nurtured Gorampa?',
    options: [
      'He revitalized strict Vinaya monasticism, Hevajra Lam ’bras transmission, and intensive scholastic study at Ngor Monastery—directly teaching and mentoring Gorampa Sönam Senge',
      'He converted Sakya into a Gelug dependency',
      'He banned all study of Lam ’bras and Dharmakīrti',
      'He authored the Mountain Doctrine of Jonang Shentong',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ngorchen Kunga Zangpo—one of Tibet’s great reformers of monastic discipline and Lam ’bras—founded Ngor Ewam Chöden (1429) and served as a central lineage master for Gorampa, anchoring the Sakya synthesis of Vinaya, Pramāṇa, and Lam ’bras.',
    teachingTakeaway:
      'Sakya isn’t just one town—Ngor Monastery under Ngorchen Kunga Zangpo became a towering scholarly engine behind Gorampa.',
    distractorAnalysis: {
      1: {
        trapName: 'Gelug Submission Error',
        whyTempting: 'Both lived in the same era of monastic reform.',
        refutation: 'Ngorchen maintained fierce Sakya lineage independence alongside strict Vinaya.',
      },
      2: {
        trapName: 'Anti-Lam ’bras Foil',
        whyTempting: 'None.',
        refutation: 'Ngor Monastery is famous precisely as the premier bastion of Sakya Lam ’bras.',
      },
      3: {
        trapName: 'Jonang Attribution Swap',
        whyTempting: 'Both criticized laxity.',
        refutation: 'Mountain Doctrine was authored by Dolpopa a century earlier.',
      },
    },
  },
  {
    id: 'ts-q201',
    number: 201,
    tier: 'Expert',
    subfield: 'gorampa-sakya-critique',
    topic: 'Gorampa vs. Tsongkhapa on "Mere Absence" & Yogic Perception',
    sourceAnchor: 'Gorampa, Lta ba’i shan ’byed; Nges don rab gsal',
    stem: 'What epistemological problem does Gorampa press against Tsongkhapa’s claim that an ordinary conceptual *med dgag* ("non-existence of true establishment") becomes directly perceived in non-conceptual yogic equipoise?',
    options: [
      'A non-affirming negation (med dgag) is inherently a conceptual construct formed by mentally excluding a counter-positive ("true establishment"); if meditative equipoise drops all concepts, it cannot perceive a conceptual exclusion—meaning actual ultimate realization must be non-dual spros bral rather than med dgag',
      'Because yogis have no eyes and cannot perceive anything in equipoise',
      'Because med dgag is a bright red physical object that blinds meditators',
      'Because Tsongkhapa denied that yogic perception exists in Buddhism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Here Gorampa turns *Dharmakīrtian–Sakya Paṇḍita nominalism* directly against Tsongkhapa: in Rigs gter, absences (*med pa*) are strictly *conceptual exclusions* (*apoha / anupalabdhi*) incapable of direct non-conceptual perception! Hence, non-conceptual *mnyam gzhag* cannot simply be seeing a *med dgag*.',
    teachingTakeaway:
      'Brilliant synergy inside Sakya: Sakya Paṇḍita’s nominalism (absences are conceptual!) fuels Gorampa’s critique of Tsongkhapa’s *med dgag* ultimate.',
    distractorAnalysis: {
      1: {
        trapName: 'Sensory Literalism',
        whyTempting: 'None.',
        refutation: 'Yogic perception is mental, not ocular.',
      },
      2: {
        trapName: 'Physicalist Foil',
        whyTempting: 'None.',
        refutation: 'A non-affirming negation is non-material.',
      },
      3: {
        trapName: 'Pramāṇa Denial Myth',
        whyTempting: 'None.',
        refutation: 'Tsongkhapa affirms direct yogic perception of emptiness as the Path of Seeing.',
      },
    },
  },
  {
    id: 'ts-q202',
    number: 202,
    tier: 'Intermediate',
    subfield: 'gorampa-sakya-critique',
    topic: 'Meaning of "Sakya" & Early Lam ’bras Philosophers',
    sourceAnchor: 'Sachen Kunga Nyingpo, Parting from the Four Attachments (Zhen pa bzhi bral)',
    stem: 'Which concise four-line Sakya contemplative teaching, received in a vision by Sachen Kunga Nyingpo (1092–1158), distills Sakya ethics and Madhyamaka freedom from extremes?',
    options: [
      'Parting from the Four Attachments (Zhen pa bzhi bral): no attachment to this life, saṃsāra, self-interest, or grasping at reality/characteristics (mtshan ma)',
      'The Eight Uncommon Tenets of Prāsaṅgika',
      'The Seven Treasuries of Atiyoga',
      'The Four Dharmas of Gampopa',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sachen’s *Zhen pa bzhi bral* ("If you are attached to this life, you are not a religious person; to saṃsāra, no renunciation; to self-interest, no bodhicitta; if grasping arises, you do not have the View") captures Sakya soteriology cleanly—culminating in the fourth line’s release of *all* grasping (*mtshan ’dzin*) into *spros bral*.',
    teachingTakeaway:
      'Notice the 4th attachment: *If grasping at conceptual characteristics arises, you have lost the View!*—directly anticipating Gorampa’s *spros bral*.',
    distractorAnalysis: {
      1: {
        trapName: 'Gelug Swap',
        whyTempting: 'Numbered Tibetan doctrines.',
        refutation: 'Those belong to Je Tsongkhapa.',
      },
      2: {
        trapName: 'Nyingma Swap',
        whyTempting: 'Major Tibetan classic.',
        refutation: 'Those belong to Longchenpa.',
      },
      3: {
        trapName: 'Kagyu Swap',
        whyTempting: 'Remarkably parallel four-line summary!',
        refutation: 'Four Dharmas belong to Gampopa; Parting from Four Attachments belongs to Sachen Kunga Nyingpo.',
      },
    },
  },
  {
    id: 'ts-q203',
    number: 203,
    tier: 'Advanced',
    subfield: 'gorampa-sakya-critique',
    topic: 'Shākya Chokden on Nāgārjuna & Asaṅga Parity',
    sourceAnchor: 'Shākya Chokden, Dbu ma’i byung tshul (Origin of Madhyamaka)',
    stem: 'In *Origin of Madhyamaka*, how does Shākya Chokden argue against treating Nāgārjuna and Asaṅga as doctrinal enemies?',
    options: [
      'He shows that both masters converge on non-dual primordial wisdom free of subject-object clinging: Nāgārjuna clears conceptual extremes from the *objective* side via spros bral, while Asaṅga’s Alīkākāra clears dualistic appearances from the *subjective* side into luminous non-dual gnosis',
      'He proves historically that Nāgārjuna and Asaṅga were twin brothers born in Lhasa',
      'He claims Asaṅga refuted Nāgārjuna as a nihilistic Cārvāka',
      'He argues that neither master taught Mahāyāna Buddhism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Shākya Chokden constructs Tibet’s boldest *two-pillar* history of Madhyamaka: Niḥsvabhāvavāda (Nāgārjuna) and Alīkākāra Yogācāra (Asaṅga/Maitreya) are two complementary pathways into Great Madhyamaka (*Dbu ma chen po*), rather than a ranked victor-and-loser hierarchy.',
    teachingTakeaway:
      'Shākya Chokden’s historical brilliance: Nāgārjuna + Asaṅga = two complementary lenses on non-dual Great Madhyamaka.',
    distractorAnalysis: {
      1: {
        trapName: 'Biographical Fiction',
        whyTempting: 'Asaṅga and Vasubandhu *were* brothers.',
        refutation: 'Nāgārjuna lived roughly two centuries before Asaṅga in India, never in Lhasa.',
      },
      2: {
        trapName: 'Hostility Inversion',
        whyTempting: 'Later Yogācāra–Madhyamaka debates grew sharp.',
        refutation: 'Asaṅga himself authored a commentary on Nāgārjuna’s *Madhyamaka* (in Chinese tradition) and Shākya Chokden explicitly harmonizes them.',
      },
      3: {
        trapName: 'Mahāyāna Denial Error',
        whyTempting: 'None.',
        refutation: 'Both are the twin Indian patriarchs of Mahāyāna philosophy.',
      },
    },
  },
  {
    id: 'ts-q204',
    number: 204,
    tier: 'Expert',
    subfield: 'gorampa-sakya-critique',
    topic: 'Gorampa on *Ma brtags nyams dga’* vs. *Rigs shes*',
    sourceAnchor: 'Gorampa, Lta ba’i shan ’byed',
    stem: 'According to Gorampa, what happens when Tsongkhapa insists that ultimate reasoning (*rigs shes*) establishes the emptiness of true existence without refuting the conventional pot?',
    options: [
      'Gorampa charges that ultimate reasoning then becomes a *partial* reason confirming conventional existence by implication—violating Nāgārjuna’s rule that ultimate investigation leaves nothing standing anywhere inside the four extremes',
      'Gorampa agrees completely and adopts Tsongkhapa’s *tha snyad tshad ma* verbatim',
      'Gorampa asserts that ultimate reasoning confirms pots exist from their own side',
      'Gorampa claims ultimate reasoning proves only Brahmins exist',
    ],
    correctIndex: 0,
    correctExplanation:
      'Gorampa insists *rigs shes* (ultimate analysis) and worldly convention (*’jig rten tha snyad*) do not share a courtroom: inside ultimate analysis, nothing—not even conventional pots—survives; leaving "conventional existence" standing inside ultimate analysis looks to Gorampa like subtle Svātantrika clinging.',
    teachingTakeaway:
      'Gorampa keeps the two courts strictly separate: inside ultimate analysis, *everything* dissolves into *spros bral*; outside analysis, worldly custom runs unexamined.',
    distractorAnalysis: {
      1: {
        trapName: 'Agreement Myth',
        whyTempting: 'None.',
        refutation: 'Gorampa’s *Lta ba’i shan ’byed* is specifically an adversarial refutation of Tsongkhapa here.',
      },
      2: {
        trapName: 'Realist Inversion',
        whyTempting: 'None.',
        refutation: 'Gorampa thoroughly denies pots exist from their own side.',
      },
      3: {
        trapName: 'Absurd Foil',
        whyTempting: 'None.',
        refutation: 'Completely unrelated.',
      },
    },
  },
  {
    id: 'ts-q205',
    number: 205,
    tier: 'Intermediate',
    subfield: 'gorampa-sakya-critique',
    topic: 'Sakya Triple-Appearance Doctrine (Snang gsum)',
    sourceAnchor: 'Sakya Lam ’bras (Snang gsum); Ngorchen & Gorampa',
    stem: 'Within Sakya Lam ’bras philosophy, how do the "Three Appearances" (impure vision of ordinary beings, visionary meditative experience of yogis, and pure vision of Buddhas) demonstrate non-dual emptiness?',
    options: [
      'Because the *same* underlying empty-luminous mind appears differently depending on karmic purification—showing appearances are mind-dependent displays devoid of fixed intrinsic solidity',
      'Because ordinary beings see external matter, yogis see nothing at all, and Buddhas see physical gold statues',
      'Because three completely different universes exist side by side with zero connection',
      'Because impure appearances are eternal while pure appearances are temporary illusions',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sakya Lam ’bras uses *Three Appearances* (*snang gsum*—alongside *Three Continua* *rgyud gsum*) to show that impure, yogic, and pure appearances are all appearances of the single mind’s empty-luminous coalescence (*gsal stong zung ’jug*), shifting as obscurations dissolve.',
    teachingTakeaway:
      'Water appears as pus to hungry ghosts, H₂O/water to humans, and nectar to gods—one empty display, three karmic readings (*snang gsum*).',
    distractorAnalysis: {
      1: {
        trapName: 'Materialist Misreading',
        whyTempting: 'Pure Lands involve jewels.',
        refutation: 'Pure vision is non-dual wisdom appearance, not physical metal.',
      },
      2: {
        trapName: 'Separate Realms Error',
        whyTempting: 'Three worlds sound distinct.',
        refutation: 'The point of *snang gsum* is that *one* interdependent continuum shifts across purification.',
      },
      3: {
        trapName: 'Exact Inversion',
        whyTempting: 'Reverses saṃsāra and Buddhahood.',
        refutation: 'Impure delusions are adventitious and impermanent; pure wisdom is the unobstructed fruition.',
      },
    },
  },
  {
    id: 'ts-q206',
    number: 206,
    tier: 'Basic',
    subfield: 'gorampa-sakya-critique',
    topic: 'Historical Titles: "Kun mkhyen" Gorampa',
    sourceAnchor: 'Sakya Biographical Literature',
    stem: 'Why do Sakya monastic colleges bestow the honorific *Kun mkhyen* ("All-Knowing") especially upon Gorampa Sönam Senge alongside Dolpopa and Longchenpa in their respective lineages?',
    options: [
      'Because of his encyclopedic mastery across Sakya Pramāṇa, Abhisamayālaṃkāra, Three Vows, Lam ’bras, and his definitive defense of Sakya Madhyamaka in Lta ba’i shan ’byed',
      'Because he was the only Tibetan monk who ever visited Europe',
      'Because he memorized the telephone directory of Lhasa',
      'Because he unified Gelug and Jonang into one sect',
    ],
    correctIndex: 0,
    correctExplanation:
      'Within Sakya, *Kun mkhyen* Gorampa stands as the supreme philosophical systematizer after Sakya Paṇḍita—commenting authoritatively on *Rigs gter*, *Sdom gsum*, *Madhyamakāvatāra*, and *Abhisamayālaṃkāra*.',
    teachingTakeaway:
      'Notice Tibet’s great "Kun mkhyen" (All-Knowing) honorifics: Longchenpa (Nyingma), Dolpopa (Jonang), Gorampa (Sakya), Padma Karpo (Drukpa Kagyu), Jamyang Zhepa (Gelug).',
    distractorAnalysis: {
      1: {
        trapName: 'Anachronistic Travel Foil',
        whyTempting: 'None.',
        refutation: 'Gorampa lived in 15th-century Tibet.',
      },
      2: {
        trapName: 'Anachronistic Absurdity',
        whyTempting: 'None.',
        refutation: 'Self-evidently anachronistic.',
      },
      3: {
        trapName: 'Inverted Doctrine',
        whyTempting: 'Gorampa wrote on both Gelug and Jonang.',
        refutation: 'Gorampa *critiqued* both Gelug and Jonang relentlessly in *Lta ba’i shan ’byed*.',
      },
    },
  },
  {
    id: 'ts-q207',
    number: 207,
    tier: 'Expert',
    subfield: 'gorampa-sakya-critique',
    topic: 'Mangthö Ludrup Gyatso & Sakya Synthesis',
    sourceAnchor: 'Mangthö Ludrup Gyatso, Bstan rtsis gsal ba’i nyin byed & Three-Vow Texts',
    stem: 'How did 16th-century Sakya master Mangthö Ludrup Gyatso (1523–1596) navigate the bitter 15th-century split inside Sakya between Gorampa’s strict Rangtong and Shākya Chokden’s Yogācāra–Madhyamaka sympathy?',
    options: [
      'He mediated the Sakya internal tension by upholding Gorampa’s strict Prāsaṅgika *spros bral* in exoteric Madhyamaka while honoring tantric luminous mind-nature inside Lam ’bras without collapsing into Dolpopa’s substantialism',
      'He banned both Gorampa and Shākya Chokden from Sakya monasteries',
      'He declared Sakya Paṇḍita was wrong about universals and restored Phya pa’s realism',
      'He converted Sakya monasteries to Gelug Prāsaṅgika',
    ],
    correctIndex: 0,
    correctExplanation:
      'Known widely for his *Clarifying the Chronology of the Doctrine* and Lam ’bras expositions, Mangthö Ludrup Gyatso helped consolidate Sakya institutional harmony after the Gorampa–Shākya Chokden polemical rift by honoring *spros bral* exoterically and *gsal stong* tantrically.',
    teachingTakeaway:
      'Sakya’s mature equilibrium leaned predominantly toward Gorampa’s *spros bral* in Madhyamaka while preserving deep respect for Shākya Chokden’s erudition.',
    distractorAnalysis: {
      1: {
        trapName: 'Internal Purge Myth',
        whyTempting: 'Censorship occurred later in Lhasa.',
        refutation: 'Mangthö Ludrup Gyatso transmitted and preserved Sakya’s scholarly corpus broadly.',
      },
      2: {
        trapName: 'Sangphu Reversal',
        whyTempting: 'None.',
        refutation: 'Sakya remained staunchly loyal to Sakya Paṇḍita’s Rigs gter.',
      },
      3: {
        trapName: 'Apostasy Foil',
        whyTempting: 'None.',
        refutation: 'He remained a proud pillar of Sakya Lam ’bras.',
      },
    },
  },

  // Subfield 5: dolpopa-jonang-shentong (208..221)
  {
    id: 'ts-q208',
    number: 208,
    tier: 'Intermediate',
    subfield: 'dolpopa-jonang-shentong',
    topic: 'Jonang Lineage Origins: Yumo Mikyo Dorje',
    sourceAnchor: 'Jonang Kālacakra Chronicles; Yumo Mikyo Dorje (11th–12th c.)',
    stem: 'Long before Dolpopa systematized the term *gzhan stong* in the 14th century, which 11th–12th century Tibetan Kālacakra yogi planted the doctrinal seeds of Shentong through his "Four Illuminations"?',
    options: [
      'Yumo Mikyö Dorje (disciple of Kashmiri master Somanātha in the Dro Kālacakra lineage)',
      'Tsongkhapa Lobzang Drakpa',
      'Sakya Paṇḍita Kunga Gyaltsen',
      'Gampopa Sonam Rinchen',
    ],
    correctIndex: 0,
    correctExplanation:
      'In his *Four Illuminations* (*Gsal sgron bzhi*), Yumo Mikyö Dorje (11th–12th c.) linked Kālacakra’s *empty-form* (*stong gzugs*) with non-dual luminous reality empty of adventitious thoughts—forming the direct Jonang precursor to Kunpang Thukje Tsöndru and Dolpopa.',
    teachingTakeaway:
      'Jonang Shentong didn’t appear out of nowhere in 1330: it grew over two centuries from Yumo Mikyö Dorje’s Dro Kālacakra lineage!',
    distractorAnalysis: {
      1: {
        trapName: 'Three-Century Anachronism',
        whyTempting: 'Tsongkhapa wrote on Kālacakra too.',
        refutation: 'Tsongkhapa lived in the 14th–15th century and fiercely opposed Shentong.',
      },
      2: {
        trapName: 'Sakya Swap',
        whyTempting: 'Sakya studied Kālacakra as well.',
        refutation: 'Sakya Paṇḍita lived later (1182–1251) and opposed non-canonical innovations.',
      },
      3: {
        trapName: 'Kagyu Founder Swap',
        whyTempting: 'Contemporary of Yumo.',
        refutation: 'Gampopa founded Dakpo Kagyu Mahāmudrā, not the Dro Kālacakra Jonang line.',
      },
    },
  },
  {
    id: 'ts-q209',
    number: 209,
    tier: 'Basic',
    subfield: 'dolpopa-jonang-shentong',
    topic: 'Etymology of "Jonang"',
    sourceAnchor: 'Jonang Monastery History (Jomonang, Tsang)',
    stem: 'Where did the Jonang school derive its name?',
    options: [
      'From Jomonang Valley in Tsang province, where Kunpang Thukje Tsöndru and later Dolpopa established their main monastic seat and Great Kumbum Stupa',
      'From a Sanskrit verb meaning "to refute all scriptures"',
      'From the personal family name of Jetsun Tāranātha',
      'From a valley in northern Mongolia',
    ],
    correctIndex: 0,
    correctExplanation:
      'Like Sakya ("Pale Earth") and Kadampa, Jonang takes its name from its founding valley seat—*Jomonang* ("Valley of the Noble Lady") in western Tsang—where Kunpang Thukje Tsöndru settled around 1294 and Dolpopa later presided.',
    teachingTakeaway:
      'Jomonang (place) → Jonangpa (tradition).',
    distractorAnalysis: {
      1: {
        trapName: 'Fake Etymology',
        whyTempting: 'None.',
        refutation: 'Jonang is purely Tibetan toponymy, not a Sanskrit verb.',
      },
      2: {
        trapName: 'Personal Name Error',
        whyTempting: 'Tāranātha is Jonang’s second greatest master.',
        refutation: 'Jonang existed 300 years before Tāranātha was born.',
      },
      3: {
        trapName: 'Geographic Error',
        whyTempting: 'Tāranātha’s reincarnation line (Jebtsundamba) later moved to Mongolia!',
        refutation: 'Jomonang itself lies in Tsang, southwestern Tibet.',
      },
    },
  },
  {
    id: 'ts-q210',
    number: 210,
    tier: 'Advanced',
    subfield: 'dolpopa-jonang-shentong',
    topic: 'Dolpopa’s Critique of "Universal Emptiness" as Nihilism',
    sourceAnchor: 'Dolpopa, Ri chos nges don rgya mtsho',
    stem: 'Why did Dolpopa argue that applying self-emptiness (*rang stong*) indiscriminately to *both* relative and ultimate truth collapses into nihilism (*chad lta*)?',
    options: [
      'Because if the ultimate Dharmadhātu itself lacks all intrinsic luminous reality and Buddha-qualities, then clearing away relative illusions leaves behind sheer blank non-existence with no awakened ground of liberation',
      'Because Dolpopa denied that relative illusions are empty of self-nature',
      'Because Dolpopa wanted to protect material houses and gold coins as ultimate truths',
      'Because Nāgārjuna explicitly condemned all forms of emptiness in MMK Ch. 24',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dolpopa’s counter-offensive flips the table on Rangtongpas: *you* are the nihilists! If even Dharmakāya is "empty of itself" and devoid of real wisdom-qualities, then enlightenment becomes total nothingness—contradicting Third-Turning descriptions of an eternal, indestructible Buddha-matrix.',
    teachingTakeaway:
      'Notice the symmetry of Tibetan polemics: Rangtong calls Shentong *eternalism*; Shentong calls universal Rangtong *nihilism*!',
    distractorAnalysis: {
      1: {
        trapName: 'Inverted Scope Error',
        whyTempting: 'Confuses what Dolpopa calls rang stong.',
        refutation: 'Dolpopa enthusiastically affirms relative illusions are 100% self-empty.',
      },
      2: {
        trapName: 'Crude Materialist Foil',
        whyTempting: 'None.',
        refutation: 'Dolpopa classifies all material things as empty relative illusions.',
      },
      3: {
        trapName: 'Nāgārjuna Misreading',
        whyTempting: 'MMK Ch. 24 warns against misinterpreting emptiness.',
        refutation: 'Nāgārjuna celebrated emptiness in MMK 24 while warning against confusing it with nothingness.',
      },
    },
  },
  {
    id: 'ts-q211',
    number: 211,
    tier: 'Expert',
    subfield: 'dolpopa-jonang-shentong',
    topic: 'Dolpopa’s "Great Madhyamaka" vs. "Provisional Rangtong"',
    sourceAnchor: 'Dolpopa, Ri chos nges don rgya mtsho; Bka’ bsdu bzhi pa',
    stem: 'How does Dolpopa handle canonical verses from Nāgārjuna’s *Mūlamadhyamakakārikā* that appear to deny *any* intrinsic existence (*svabhāva*) anywhere—even in nirvāṇa?',
    options: [
      'He interprets Nāgārjuna’s negations of *svabhāva* in MMK as targeting conditioned, relative phenomena and conceptual constructs (the provisional/outer cleansing of Rangtong), while pointing to Nāgārjuna’s *Dharmadhātustava* to show Nāgārjuna himself affirmed the luminous ultimate',
      'He rejects Nāgārjuna as a non-Buddhist heretic excluded from the Jonang lineage',
      'He claims MMK was mistranslated from Chinese and actually affirms conditioned atoms',
      'He argues that nirvāṇa is conditioned and impermanent just like a clay pot',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dolpopa never discards Nāgārjuna; he subordinates MMK’s apophatic deconstruction to *conditioned relative phenomena* and conceptual reification, reading Nāgārjuna’s *Dharmadhātustava* (In Praise of the Dharmadhātu) as Nāgārjuna’s positive Third-Turning revelation of *gzhan stong*.',
    teachingTakeaway:
      'For Dolpopa and Tāranātha, *Dharmadhātustava* is the Rosetta Stone proving Nāgārjuna taught Shentong too.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Nāgārjuna Myth',
        whyTempting: 'Rangtongpas treated Nāgārjuna as exclusively theirs.',
        refutation: 'Jonang reveres Nāgārjuna deeply as a Third-Turning/Dharmadhātustava master.',
      },
      2: {
        trapName: 'Philological Invention',
        whyTempting: 'None.',
        refutation: 'Dolpopa worked from standard Sanskrit-derived Tibetan translations.',
      },
      3: {
        trapName: 'Conditioned Nirvana Inversion',
        whyTempting: 'None.',
        refutation: 'Dolpopa insists nirvāṇa/Dharmadhātu is *unconditioned* and eternal.',
      },
    },
  },
  {
    id: 'ts-q212',
    number: 212,
    tier: 'Intermediate',
    subfield: 'dolpopa-jonang-shentong',
    topic: 'Is Dharmadhātu "Momentary" in Jonang?',
    sourceAnchor: 'Dolpopa, Ri chos nges don rgya mtsho',
    stem: 'Why does Dolpopa break sharply with standard Sautrāntika–Yogācāra epistemology by insisting that ultimate primordial wisdom (*ye shes*) is *non-momentary* and *eternal* (*rtag pa*)?',
    options: [
      'Because anything momentary is conditioned, arises from prior causes, and perishes—whereas Dharmakāya/Buddha-nature is uncompounded (*’dus ma byas*), unproduced, and therefore cannot flicker in momentary births and deaths',
      'Because Dolpopa forgot Dharmakīrti’s doctrine of momentariness',
      'Because Dolpopa believed ordinary visual thoughts about apples are eternal and unproduced',
      'Because he followed Sarvāstivāda pan-temporal realism for all conditioned dharmas',
    ],
    correctIndex: 0,
    correctExplanation:
      'In a bold departure from Dharmakīrti (who defines *all* real consciousness as momentary *kṣaṇika*), Dolpopa restricts momentariness to conditioned *rnam shes* (ordinary dualistic consciousness) while defining ultimate *ye shes* (primordial gnosis) as unconditioned, timeless, and non-momentary.',
    teachingTakeaway:
      'Dharmakīrti: all real cognition is momentary (*kṣaṇika*). Dolpopa: conditioned *rnam shes* is momentary, but ultimate *ye shes* is eternal and unproduced!',
    distractorAnalysis: {
      1: {
        trapName: 'Ignorance Myth',
        whyTempting: 'He broke with Dharmakīrti.',
        refutation: 'Dolpopa taught Dharmakīrti at Sakya; his break was *deliberate* Third-Turning ontology.',
      },
      2: {
        trapName: 'Relative Misapplication',
        whyTempting: 'Confuses ordinary mind with wisdom.',
        refutation: 'Ordinary dualistic perceptions are strictly momentary and self-empty in Jonang.',
      },
      3: {
        trapName: 'Sarvāstivāda Swap',
        whyTempting: 'Both talk of permanence.',
        refutation: 'Sarvāstivāda asserts conditioned dharmas persist across three times; Dolpopa restricts permanence strictly to the *unconditioned* ultimate.',
      },
    },
  },
  {
    id: 'ts-q213',
    number: 213,
    tier: 'Expert',
    subfield: 'dolpopa-jonang-shentong',
    topic: 'Aṅgulimālīya & Śrīmālādevī Proof Texts',
    sourceAnchor: 'Dolpopa, Ri chos nges don rgya mtsho (citing Śrīmālādevīsiṃhanāda & Aṅgulimālīya)',
    stem: 'Which exact passage from the *Śrīmālādevīsiṃhanāda Sūtra* serves as Dolpopa’s premier scriptural definition of Other-Emptiness (*gzhan stong*)?',
    options: [
      '"The Tathāgatagarbha is empty of all the sheaths of defilement that are separable and distinct from it, yet it is *not* empty of the inconceivable Buddha-dharmas that are inseparable from it"',
      '"Form is emptiness, emptiness is form; there is no eye, ear, nose, tongue, body, or mind"',
      '"All conditioned things are impermanent; all phenomena are without self"',
      '"Do not rely on conceptual syllogisms; only sitting silently in Chan solves birth and death"',
    ],
    correctIndex: 0,
    correctExplanation:
      'The *Śrīmālādevī Sūtra* explicitly contrasts *śūnya* (empty of separable, adventitious kleśa-sheaths) with *aśūnya* (not empty of inseparable, inconceivable Buddha-qualities)—providing Dolpopa’s literal canonical blueprint for *gzhan stong*.',
    teachingTakeaway:
      'Śrīmālādevī Sūtra’s "empty of separable stains, *not empty* of inseparable Buddha-qualities" = Shentong’s biblical verse.',
    distractorAnalysis: {
      1: {
        trapName: 'Heart Sūtra Swap',
        whyTempting: 'Most famous emptiness quote in Mahāyāna.',
        refutation: 'That is from the Second-Turning *Heart Sūtra*, routinely cited by *Rangtongpas*.',
      },
      2: {
        trapName: 'Dharma Seals Swap',
        whyTempting: 'Foundational Buddhist truths.',
        refutation: 'Those are the general Three Marks/Dharma Seals, not Śrīmālādevī’s Shentong formula.',
      },
      3: {
        trapName: 'Chan Slogan Foil',
        whyTempting: 'None.',
        refutation: 'Unrelated to the Indian Śrīmālādevī Sūtra.',
      },
    },
  },
  {
    id: 'ts-q214',
    number: 214,
    tier: 'Basic',
    subfield: 'dolpopa-jonang-shentong',
    topic: 'Tāranātha’s Life & Scholarship',
    sourceAnchor: 'Jetsun Tāranātha (1575–1634), History of Buddhism in India & Gzhan stong snying po',
    stem: 'Besides reviving Jonang Shentong philosophy in *Gzhan stong snying po*, what major historical classic did Jetsun Tāranātha author in 1608 that remains indispensable to Indologists today?',
    options: [
      'A History of Buddhism in India (Rgya gar chos ’byung), tracing Indian Buddhist schools, lineages, and siddhas up to the late Pāla era',
      'The Tibetan Book of the Dead (Bardo Thödol)',
      'The Blue Annals (Deb ther sngon po)',
      'The Lam rim chen mo',
    ],
    correctIndex: 0,
    correctExplanation:
      'Working closely with visiting Indian paṇḍitas like Buddhaguptanātha, Tāranātha authored *Rgya gar chos ’byung* (1608), preserving priceless Indian Buddhist history alongside his Jonang Shentong and Kālacakra masterpieces.',
    teachingTakeaway:
      'Tāranātha = Jonang Shentong’s supreme diplomat-philosopher *and* Tibet’s greatest historian of Indian Buddhism.',
    distractorAnalysis: {
      1: {
        trapName: 'Nyingma Terma Swap',
        whyTempting: 'Famous Tibetan text.',
        refutation: 'Revealed by Karma Lingpa in the 14th century, not authored by Tāranātha.',
      },
      2: {
        trapName: 'Gö Lotsawa Swap',
        whyTempting: 'Tibet’s other premier Dharma history.',
        refutation: 'The *Blue Annals* was authored by Gö Lotsawa Zhönnu Pal in 1476–1478.',
      },
      3: {
        trapName: 'Tsongkhapa Swap',
        whyTempting: 'Classic treatise.',
        refutation: '*Lam rim chen mo* was authored by Tsongkhapa in 1402.',
      },
    },
  },
  {
    id: 'ts-q215',
    number: 215,
    tier: 'Advanced',
    subfield: 'dolpopa-jonang-shentong',
    topic: 'Tsongkhapa’s Specific Critique of Shentong',
    sourceAnchor: 'Tsongkhapa, Legs bshad snying po; Khedrup Je, Stong thun chen mo',
    stem: 'On what scriptural and logical grounds did Tsongkhapa and Khedrup Je refute Dolpopa’s Shentong in *Legs bshad snying po* and *Stong thun chen mo*?',
    options: [
      'They argued (1) via the Akṣayamatinirdeśa Sūtra that Second-Turning śūnyatā is definitive while literal permanent-Buddha-nature passages are provisional (neyārtha) metaphors for emptiness of mind, and (2) that any truly established unconditioned reality violates Nāgārjuna’s universal dependent origination',
      'They argued that Third-Turning sūtras were forged in Tibet by Dolpopa himself',
      'They denied that sentient beings possess any potential for Buddhahood whatsoever',
      'They claimed Kālacakra Tantra is a non-Buddhist Śaiva text',
    ],
    correctIndex: 0,
    correctExplanation:
      'Gelugpas never doubted the Indian authenticity of the Uttaratantra or Kālacakra; instead, they argued hermeneutically (citing Akṣayamatinirdeśa and Ratnagotravibhāga’s own non-self verses) that permanent Buddha-nature is *neyārtha* encouragement, and logically that exempting anything from self-emptiness violates Nāgārjuna.',
    teachingTakeaway:
      'Gelug vs. Jonang is a battle of *hermeneutical lenses*, not over whether Uttaratantra or Kālacakra are genuine Indian texts.',
    distractorAnalysis: {
      1: {
        trapName: 'Forgery Charge Myth',
        whyTempting: 'Tibetans sometimes questioned authenticity of texts.',
        refutation: 'Gelug fully accepted Mahāparinirvāṇa, Śrīmālādevī, and Uttaratantra as canonical Indian works.',
      },
      2: {
        trapName: 'Icchantika Error',
        whyTempting: 'Rejecting permanent Buddha-nature sounds like denying awakening potential.',
        refutation: 'Gelug affirms *every* sentient being can become a Buddha through emptiness of mind and clear-light potential.',
      },
      3: {
        trapName: 'Kālacakra Rejection Error',
        whyTempting: 'Dolpopa loved Kālacakra.',
        refutation: 'Tsongkhapa and Khedrup Je themselves wrote monumental commentaries revering Kālacakra as supreme tantra.',
      },
    },
  },
  {
    id: 'ts-q216',
    number: 216,
    tier: 'Expert',
    subfield: 'dolpopa-jonang-shentong',
    topic: 'The "Sky and Clouds" Asymmetry Problem',
    sourceAnchor: 'Dolpopa, Ri chos nges don rgya mtsho vs. Gorampa, Lta ba’i shan ’byed',
    stem: 'What sharp logical dilemma did Rangtong critics (both Gelug and Sakya) press against Dolpopa’s metaphor of "the permanent sky being empty of passing clouds"?',
    options: [
      'Either the unconditioned Dharmadhātu has some relational dependence on the minds/beings it liberates (in which case it cannot be an intrinsically isolated permanent absolute), or it is utterly unrelated and unchanging (in which case purifying saṃsāric obscurations makes no difference to it and awakening is impossible)',
      'Because clouds are physically made of solid stone rather than water vapor',
      'Because the sky does not exist above Tibet at night',
      'Because Dolpopa refused to use metaphors in any of his books',
    ],
    correctIndex: 0,
    correctExplanation:
      'Echoing Nāgārjuna’s classic critique of *svabhāva* in MMK 24, Rangtongpas pressed a dilemma: if ultimate Dharmadhātu exists intrinsically and unchangeably (*rang bzhin gyis grub pa*), how can it enter into any relation of "being veiled" by stains or "being revealed" by paths?',
    teachingTakeaway:
      'The eternalism dilemma: if Dharmadhātu is *truly intrinsically fixed*, how can stains ever veil it or paths ever reveal it?',
    distractorAnalysis: {
      1: {
        trapName: 'Meteorological Foil',
        whyTempting: 'None.',
        refutation: 'Unrelated to philosophical dialectics.',
      },
      2: {
        trapName: 'Absurd Foil',
        whyTempting: 'None.',
        refutation: 'Self-evidently nonsensical.',
      },
      3: {
        trapName: 'Stylistic Falsehood',
        whyTempting: 'None.',
        refutation: 'Dolpopa’s *Mountain Doctrine* overflows with scriptural similes.',
      },
    },
  },
  {
    id: 'ts-q217',
    number: 217,
    tier: 'Intermediate',
    subfield: 'dolpopa-jonang-shentong',
    topic: 'Why Dolpopa Rejected "All Dharmas Are Self-Empty" Even as a Slogan',
    sourceAnchor: 'Dolpopa, Ri chos nges don rgya mtsho',
    stem: 'How does Dolpopa handle the Prajñāpāramitā slogan "All dharmas are empty of self-nature" (*chos thams cad rang bzhin gyis stong pa*)?',
    options: [
      'He reads "all dharmas" contextually as referring to *all conditioned, relative, saṃsāric phenomena* (the 18 elements, 5 aggregates, 12 sense-bases)—excluding the unconditioned ultimate Dharmadhātu (*chos dbyings*), which is *aśūnya* of its own Buddha-qualities',
      'He erases the sentence from Tibetan translations of the Heart Sūtra',
      'He interprets "all dharmas" as meaning strictly tables and chairs in Lhasa',
      'He agrees that Dharmadhātu lacks all Buddha-qualities and wisdom',
    ],
    correctIndex: 0,
    correctExplanation:
      'To protect his Third-Turning architecture without contradicting the Heart Sūtra, Dolpopa narrows the quantifier "all dharmas" (*dharmāḥ*) to conditioned, compounded phenomena of conventional illusion—arguing that unconditioned *dharmatā* is *empty of* those dharmas, not empty of itself.',
    teachingTakeaway:
      'Everything hinges on quantifier scope: Rangtong reads "all dharmas" *universally* (including *dharmatā*); Dolpopa restricts it to *conditioned phenomena*.',
    distractorAnalysis: {
      1: {
        trapName: 'Text-Tampering Myth',
        whyTempting: 'None.',
        refutation: 'Dolpopa respected the canonical Heart Sūtra text.',
      },
      2: {
        trapName: 'Trivialization',
        whyTempting: 'None.',
        refutation: 'He applied it to all conditioned aggregates, elements, and consciousnesses.',
      },
      3: {
        trapName: 'Rangtong Concession',
        whyTempting: 'None.',
        refutation: 'Affirming Dharmadhātu’s inseparable Buddha-qualities is the defining core of Shentong.',
      },
    },
  },
  {
    id: 'ts-q218',
    number: 218,
    tier: 'Basic',
    subfield: 'dolpopa-jonang-shentong',
    topic: 'Kālacakra "Empty-Form" (Stong gzugs)',
    sourceAnchor: 'Dolpopa, Ri chos nges don rgya mtsho; Kālacakra Six-Branch Yoga',
    stem: 'In Jonang Kālacakra practice, what is the "empty-form" (śūnyatābimba / stong gzugs) beheld by the yogi during subtle-body withdrawal?',
    options: [
      'Non-material, luminous visionary appearances arising directly from one’s own Dharmadhātu wisdom—not made of physical atoms or conceptual imagination—manifesting the non-duality of emptiness and form',
      'Ordinary sensory objects seen through open physical eyes',
      'Blank dreamless sleep devoid of any light or awareness',
      'Clay statues sculpted inside Jomonang Monastery',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Kālacakra’s Six-Branch Yoga, *stong gzugs* ("empty-form") is neither physical matter nor ordinary conceptuality, but self-luminous, non-atomic radiant form emerging from central-channel bliss—providing Dolpopa’s experiential prototype for positive *gzhan stong* gnosis.',
    teachingTakeaway:
      'Kālacakra’s *stong gzugs* ("empty-form") = radiant form made of emptiness rather than atoms, inspiring Dolpopa’s Shentong.',
    distractorAnalysis: {
      1: {
        trapName: 'Ordinary Perception Error',
        whyTempting: 'Includes "form."',
        refutation: 'Kālacakra arises during *pratyāhāra* withdrawal of outer senses.',
      },
      2: {
        trapName: 'Blank Void Error',
        whyTempting: 'Includes "empty."',
        refutation: 'Empty-form is brilliantly luminous and full of maṇḍala radiance, the opposite of blank sleep.',
      },
      3: {
        trapName: 'Literal Sculpture Foil',
        whyTempting: '*Bimba* can mean image/statue.',
        refutation: 'Here *śūnyatābimba* is an interior yogic light-reflection.',
      },
    },
  },
  {
    id: 'ts-q219',
    number: 219,
    tier: 'Expert',
    subfield: 'dolpopa-jonang-shentong',
    topic: 'Modern Critical Buddhism Parallel to Rangtong Critique',
    sourceAnchor: 'Comparative Tibetan–East Asian Philosophy; Hakamaya vs. Dolpopa Critique',
    stem: 'How do traditional Gelug and Sakya critiques of Dolpopa’s Shentong anticipate the 20th-century Japanese "Critical Buddhism" (*Hihan Bukkyō*) critique of *Hongaku* ("original enlightenment")?',
    options: [
      'Both charge that positing an unconditioned, luminous, permanent substrate underlying changing appearances violates dependent origination (*pratītyasamutpāda*) and risks sliding into non-Buddhist *dhātu-vāda* (monistic substance theory)',
      'Both agree that Nāgārjuna was an Advaita Vedānta monist',
      'Both argue that meditation should be outlawed across Asia',
      'Both celebrate Jonang Shentong as the sole authentic form of Buddhism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Remarkably, 20th-century Critical Buddhists (Hakamaya Noriaki and Matsumoto Shirō) raised the exact structural objection against East Asian Buddha-nature/Hongaku that Tsongkhapa and Gorampa leveled against Dolpopa five centuries earlier: *substantialist locus theory* (*dhātu-vāda*) versus *radical dependent origination*.',
    teachingTakeaway:
      'Comparing Tibet’s 15th-century *Rangtong vs. Shentong* debate with Japan’s 20th-century *Critical Buddhism* reveals one recurring pan-Buddhist structural tension.',
    distractorAnalysis: {
      1: {
        trapName: 'Advaita Misattribution',
        whyTempting: 'Advaita is a frequent polemical foil.',
        refutation: 'Both Critical Buddhism and Gelug/Sakya insist Nāgārjuna strictly *refuted* monistic substance.',
      },
      2: {
        trapName: 'Anti-Meditation Caricature',
        whyTempting: 'Critical Buddhism emphasized rational critique.',
        refutation: 'Gelug/Sakya deeply practice meditation alongside analytical Rangtong.',
      },
      3: {
        trapName: 'Inverted Stance',
        whyTempting: 'None.',
        refutation: 'Both *critique* substantialist Shentong/Hongaku rather than celebrating it.',
      },
    },
  },
  {
    id: 'ts-q220',
    number: 220,
    tier: 'Advanced',
    subfield: 'dolpopa-jonang-shentong',
    topic: 'Jonang Fivefold Ornament of Empty-Form',
    sourceAnchor: 'Tāranātha, Gzhan stong snying po & Kālacakra Commentaries',
    stem: 'How does Tāranātha counter the Gelug objection that calling ultimate reality "permanent" (*rtag pa*) makes it inert and incapable of compassionate Buddha-activity?',
    options: [
      'He distinguishes *rigid dead permanence* (like insentient space) from *unconditioned, effortless non-dual gnosis* (which transcends temporal birth-and-decay while spontaneously radiating compassionate manifestations to beings via Sambhogakāya and Nirmāṇakāya)',
      'He concedes that Dharmakāya can never help sentient beings once awakened',
      'He reclassifies Buddha-nature as an impermanent conditioned physical flame',
      'He claims Buddhas use ordinary afflicted greed to save beings',
    ],
    correctIndex: 0,
    correctExplanation:
      'Echoing Uttaratantra Ch. 4 (effortless Buddha-activity like a wish-fulfilling jewel or sky-drum), Tāranātha separates static spatial permanence from dynamic, timeless gnosis (*ye shes*) whose non-arising nature radiates boundless responsive compassion without effort.',
    teachingTakeaway:
      'Unconditioned permanence in Jonang ≠ frozen rock; it is *timeless, effortless luminous responsiveness*.',
    distractorAnalysis: {
      1: {
        trapName: 'Quietist Capitulation',
        whyTempting: 'Static absolutes can’t act.',
        refutation: 'Tāranātha vigorously defends effortless Buddha-activity.',
      },
      2: {
        trapName: 'Sautrāntika Reversal',
        whyTempting: 'Momentariness grounds causal action in Dharmakīrti.',
        refutation: 'Admitting Buddha-nature is conditioned and perishable would dismantle Shentong.',
      },
      3: {
        trapName: 'Afflictive Absurdity',
        whyTempting: 'None.',
        refutation: 'Buddhahood is wholly free of afflicted greed.',
      },
    },
  },
  {
    id: 'ts-q221',
    number: 221,
    tier: 'Intermediate',
    subfield: 'dolpopa-jonang-shentong',
    topic: 'Sakya & Jonang Historical Intersection',
    sourceAnchor: 'Jonang–Sakya Debates (14th c.: Dolpopa vs. Lama Dampa Sonam Gyaltsen)',
    stem: 'Why was the Sakya school—even before Tsongkhapa was born—already deeply engaged in debating Dolpopa’s Shentong?',
    options: [
      'Because Dolpopa studied and taught at Sakya before moving to Jomonang, and 14th-century Sakya masters like Lama Dampa Sonam Gyaltsen and Rendawa mounted early Rangtong critiques of his Mountain Doctrine',
      'Because Sakya Monastery was physically inside Jonang’s Kumbum Stupa',
      'Because Dolpopa founded Sakya Monastery in 1073',
      'Because Sakya masters initially invented the word gzhan stong for Dolpopa',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sakya and Jonang sat side by side in Tsang province! Dolpopa’s brilliant Sakya background made his break into Shentong an intimate family crisis—drawing immediate critiques from Lama Dampa Sonam Gyaltsen, Bu ston, and Rendawa throughout the 14th century.',
    teachingTakeaway:
      'Rangtong vs. Shentong began in 14th-century Tsang between Dolpopa and Sakya/Shalu masters (*Lama Dampa*, *Bu ston*, *Rendawa*)—long before Gelug existed!',
    distractorAnalysis: {
      1: {
        trapName: 'Geographic Conflation',
        whyTempting: 'Both sit in Tsang.',
        refutation: 'Sakya Monastery and Jomonang are distinct monastic complexes in Tsang.',
      },
      2: {
        trapName: 'Two-Century Swap',
        whyTempting: 'Sakya was founded in 1073.',
        refutation: 'Khön Könchok Gyalpo founded Sakya in 1073, two centuries before Dolpopa.',
      },
      3: {
        trapName: 'Authorship Swap',
        whyTempting: 'None.',
        refutation: 'Dolpopa himself popularized the systematic *rang stong / gzhan stong* contrast.',
      },
    },
  },

  // Subfield 6: kagyu-mahamudra-synthesis (222..235)
  {
    id: 'ts-q222',
    number: 222,
    tier: 'Intermediate',
    subfield: 'kagyu-mahamudra-synthesis',
    topic: 'Tilopa’s Six Words of Advice',
    sourceAnchor: 'Tilopa, Ganges Mahāmudrā & Six Words of Advice (Gnad kyi gdams pa drug)',
    stem: 'What philosophical posture toward mental activity is encapsulated in Tilopa’s famous "Six Words of Advice" (*mi bsam, mi rnyog, mi sgom...*—let go of past, future, present elaboration, without fabricating or altering)?',
    options: [
      'Resting in uncontrived, luminous present awareness without chasing past memories, projecting future plans, or artificially manipulating current thoughts—allowing dualistic grasping to relax naturally',
      'Straining intensely to hold one’s breath until unconsciousness occurs',
      'Debating Dharmakīrti’s nine-cell Wheel of Reasons continuously without pause',
      'Suppressing all sensory awareness by staring strictly at stone walls for forty years without instruction',
    ],
    correctIndex: 0,
    correctExplanation:
      'Tilopa’s Six Words (*don’t recall, don’t imagine, don’t think/analyze, don’t meditate/contrive, don’t control, leave at ease*) summarize non-fabricated Mahāmudrā resting: freeing awareness from ego-driven interference so co-emergent clarity shines effortlessly.',
    teachingTakeaway:
      'Tilopa’s Six Words (*let go, don’t fabricate, rest naturally*) = the contemplative DNA of all Kagyu Mahāmudrā.',
    distractorAnalysis: {
      1: {
        trapName: 'Haṭha Confusion',
        whyTempting: 'Six Dharmas include vase-breathing.',
        refutation: 'Tilopa’s Six Words belong to the effortless *Path of Liberation*, not forced breath retention.',
      },
      2: {
        trapName: 'Scholastic Substitution',
        whyTempting: 'Logic is vital in shedras.',
        refutation: 'Tilopa’s Six Words suspend conceptual manipulation during direct resting.',
      },
      3: {
        trapName: 'Caricatured Quietism',
        whyTempting: 'Chan has wall-gazing legends (Bodhidharma).',
        refutation: 'Tilopa prescribes natural uncontrived openness amid all experience, not forced sensory suppression.',
      },
    },
  },
  {
    id: 'ts-q223',
    number: 223,
    tier: 'Basic',
    subfield: 'kagyu-mahamudra-synthesis',
    topic: 'Four Major & Eight Minor Kagyu Lineages',
    sourceAnchor: 'Blue Annals (Dakpo Kagyu History)',
    stem: 'Which disciple of Gampopa (alongside Dusum Khyenpa, the 1st Karmapa) became the main trunk through whom the "Eight Minor Kagyu" schools (including Drukpa, Drikung, and Taklung) branched out?',
    options: [
      'Phagmo Drupa Dorje Gyalpo (1110–1170)',
      'Sakya Paṇḍita',
      'Rongzom Chökyi Zangpo',
      'Je Tsongkhapa',
    ],
    correctIndex: 0,
    correctExplanation:
      'Gampopa’s disciples founded the Four Major Kagyu (Karma/Kamtsang, Tshalpa, Barom, Phagdru); from Phagmo Drupa’s eight star students sprang the Eight Minor Kagyu schools—most durably Drikung, Drukpa, and Taklung.',
    teachingTakeaway:
      'Phagmo Drupa = the great trunk linking Gampopa to Drikung, Drukpa, and Taklung Kagyu.',
    distractorAnalysis: {
      1: {
        trapName: 'Sakya Swap',
        whyTempting: 'Sakya Paṇḍita interacted with Kagyu.',
        refutation: 'Belongs to Sakya lineage.',
      },
      2: {
        trapName: 'Nyingma Swap',
        whyTempting: 'Roughly contemporary.',
        refutation: 'Rongzompa is a Nyingma patriarch.',
      },
      3: {
        trapName: 'Gelug Swap',
        whyTempting: 'Tsongkhapa studied Kagyu Six Dharmas too.',
        refutation: 'Tsongkhapa lived two centuries later and founded Gelug.',
      },
    },
  },
  {
    id: 'ts-q224',
    number: 224,
    tier: 'Expert',
    subfield: 'kagyu-mahamudra-synthesis',
    topic: '8th Karmapa’s Rejection of Two Extremes in Shentong',
    sourceAnchor: '8th Karmapa Mikyö Dorje, Dbu ma gzhan stong smra ba’i srol & Dwags brgyud grub pa’i shing rta',
    stem: 'How does contemporary scholarship explain the apparent tension between Mikyö Dorje’s *Dwags brgyud grub pa’i shing rta* (which criticizes Jonang substantialist Shentong) and his *Dbu ma gzhan stong smra ba’i srol* (which defends a Kagyu Shentong tradition)?',
    options: [
      'Mikyö Dorje rejects Dolpopa-style Shentong that treats ultimate wisdom as an intrinsically established, static substance apart from Madhyamaka emptiness, while affirming an apophatic "Kagyu Shentong" of non-dual mind-nature empty of dualistic stains yet inseparable from Rangtong emptiness',
      'Mikyö Dorje actually wrote *Dwags brgyud grub pa’i shing rta* to convert Karma Kagyu into Gelug',
      'He suffered complete doctrinal amnesia between writing the two books',
      'He proved that Jonang and Gelug hold the exact same philosophy',
    ],
    correctIndex: 0,
    correctExplanation:
      'Careful philological work (e.g., Karl Brunnhölzl) shows Mikyö Dorje consistently walks a refined Kagyu middle line: refuting *reified* Shentong (treating Buddha-nature as truly established *bden grub*) using Candrakīrti, while defending *contemplative* Shentong (luminous Mahāmudrā empty of adventitious dualism) against dry Gelug *med dgag*.',
    teachingTakeaway:
      'Mikyö Dorje’s brilliance: *anti-substantialist* like Candrakīrti, yet *luminous-coalescent* like Rangjung Dorje’s Mahāmudrā!',
    distractorAnalysis: {
      1: {
        trapName: 'Gelug Conversion Myth',
        whyTempting: 'He used Candrakīrti against Dolpopa.',
        refutation: '*Chariot of the Dakpo Siddhas* contains relentless critiques of Tsongkhapa’s Gelug tenets too!',
      },
      2: {
        trapName: 'Psychologizing Dismissal',
        whyTempting: 'None.',
        refutation: 'Both texts display supreme philosophical continuity.',
      },
      3: {
        trapName: 'Absurd Equating',
        whyTempting: 'None.',
        refutation: 'Jonang and Gelug sit at opposite poles on Shentong.',
      },
    },
  },
  {
    id: 'ts-q225',
    number: 225,
    tier: 'Advanced',
    subfield: 'kagyu-mahamudra-synthesis',
    topic: '9th Karmapa Wangchuk Dorje’s Mahāmudrā Trilogy',
    sourceAnchor: '9th Karmapa Wangchuk Dorje, Ocean of Definitive Meaning (Nges don rgya mtsho) & Dispelling the Darkness of Ignorance',
    stem: 'What pedagogical contribution did the 9th Karmapa Wangchuk Dorje (1556–1603)—student of Mikyö Dorje’s lineage—make to Kagyu Mahāmudrā manuals?',
    options: [
      'He composed Tibet’s three gold-standard graduated Mahāmudrā handbooks (*Ocean of Definitive Meaning*, *Dispelling Darkness of Ignorance*, and *Pointing Out the Dharmakāya*), weaving śamatha, vipaśyanā, and co-emergent pointing-out into crystal-clear step-by-step manuals',
      'He outlawed all written meditation manuals in favor of wordless whistling',
      'He replaced Mahāmudrā with Pāli Theravāda kasina meditation',
      'He abandoned Kagyu to become abbot of Sera Monastery',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just as Padma Karpo codified Drukpa Mahāmudrā, the 9th Karmapa authored the three definitive Karma Kagyu Mahāmudrā manuals—guiding meditators progressively from prelims and śamatha through analytical vipaśyanā directly into *lhan cig skyes sbyor* recognition.',
    teachingTakeaway:
      '9th Karmapa’s trilogy (*Ocean*, *Dispelling Darkness*, *Pointing Out Dharmakāya*) = the supreme practical manuals of Kagyu Mahāmudrā.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Textual Myth',
        whyTempting: 'Zen/Mahāmudrā warns against clinging to words.',
        refutation: 'Wangchuk Dorje produced three of the clearest practical texts in Tibetan history.',
      },
      2: {
        trapName: 'Theravāda Swap',
        whyTempting: 'Both teach śamatha–vipaśyanā.',
        refutation: 'His texts synthesize Indian Mahāmudrā and Kagyu pointing-out instructions.',
      },
      3: {
        trapName: 'Order Swap',
        whyTempting: 'None.',
        refutation: 'He remained the 9th Gyalwang Karmapa at Tsurphu.',
      },
    },
  },
  {
    id: 'ts-q226',
    number: 226,
    tier: 'Intermediate',
    subfield: 'kagyu-mahamudra-synthesis',
    topic: 'Maitrīpa’s "Non-Abiding" & Kagyu Madhyamaka',
    sourceAnchor: 'Maitrīpa (Advayavajra), Tattvadaśaka; Padma Karpo, Phyag rgya chen po’i man ngag',
    stem: 'Which Indian master—author of the *Tattvadaśaka* and *Amanasikārādhāra*—did Gampopa, Mikyö Dorje, and Padma Karpo cite as the direct Indian bridge uniting Candrakīrti’s Prāsaṅgika (*Apratiṣṭhānavāda*) with Mahāmudrā?',
    options: [
      'Maitrīpa (Advayavajra, 11th c.)',
      'Kumārila Bhaṭṭa',
      'Buddhaghosa',
      'Dōgen Kigen',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Tibetan Kagyu historiography, Maitrīpa (*Advayavajra*)—guru to Marpa Lotsāwa alongside Nāropa—explicitly forged *Apratiṣṭhāna* ("non-abiding") Madhyamaka together with *Amanasikāra* Mahāmudrā, becoming Kagyu’s chief Indian defense against Gelug and Sakya critics.',
    teachingTakeaway:
      'Maitrīpa = the Indian link between Prāsaṅgika *non-abiding* Madhyamaka and Tibetan Kagyu *Mahāmudrā*.',
    distractorAnalysis: {
      1: {
        trapName: 'Hindu Mīmāṃsā Opponent',
        whyTempting: 'Major Indian philosopher.',
        refutation: 'Kumārila Bhaṭṭa was a Vedic Mīmāṃsā realist opposed by Buddhists.',
      },
      2: {
        trapName: 'Theravāda Commentator',
        whyTempting: 'Towering 5th-century Buddhist author.',
        refutation: 'Buddhaghosa authored Pāli Theravāda treatises (*Visuddhimagga*), unrelated to Mahāmudrā.',
      },
      3: {
        trapName: 'Japanese Zen Swap',
        whyTempting: '13th-century non-dual master.',
        refutation: 'Dōgen belongs to Japanese Sōtō Zen, not Marpa’s Indian lineage.',
      },
    },
  },
  {
    id: 'ts-q227',
    number: 227,
    tier: 'Expert',
    subfield: 'kagyu-mahamudra-synthesis',
    topic: 'Padma Karpo on Three Types of Mahāmudrā',
    sourceAnchor: 'Padma Karpo, Phyag rgya chen po’i man ngag gi bshad sbyar',
    stem: 'In Padma Karpo’s Drukpa Kagyu synthesis, how do Sūtra-Mahāmudrā, Tantra-Mahāmudrā, and Essence-Mahāmudrā differ?',
    options: [
      'They differ in *gateway/method* (Prajñāpāramitā analytical/sūtra approach vs. subtle-body bliss-emptiness completion stage vs. direct guru pointing-out), while converging on the *exact same* non-dual recognition of ordinary awareness',
      'Sūtra-Mahāmudrā realizes only impermanence, while Tantra-Mahāmudrā realizes a permanent creator deity',
      'Only Essence-Mahāmudrā is authentic Buddhism; Sūtra and Tantra are non-Buddhist',
      'They correspond to three different grades of monastery administration',
    ],
    correctIndex: 0,
    correctExplanation:
      'Padma Karpo clarifies that Sūtra, Tantra, and Essence Mahāmudrā are not three different ultimate truths—rather, three distinct methodological doors into the single co-emergent *tha mal gyi shes pa*.',
    teachingTakeaway:
      'Three doors (Sūtra wisdom, Tantra bliss-winds, Essence pointing-out), one non-dual Mahāmudrā room.',
    distractorAnalysis: {
      1: {
        trapName: 'Theistic/Asymmetric Error',
        whyTempting: 'None.',
        refutation: 'All three realize empty-luminous co-emergence.',
      },
      2: {
        trapName: 'Exclusionist Inversion',
        whyTempting: 'Essence sounds highest.',
        refutation: 'Padma Karpo revered and practiced both Sūtra and Anuttarayoga Tantra (Six Dharmas).',
      },
      3: {
        trapName: 'Institutional Foil',
        whyTempting: 'None.',
        refutation: 'Strictly contemplative/philosophical categories.',
      },
    },
  },
  {
    id: 'ts-q228',
    number: 228,
    tier: 'Basic',
    subfield: 'kagyu-mahamudra-synthesis',
    topic: 'Milarepa’s Songs (Mgur) & Philosophy in Verse',
    sourceAnchor: 'Milarepa, Mgur ’bum (Hundred Thousand Songs); Tsangnyön Heruka compilation',
    stem: 'What philosophical function do Jetsun Milarepa’s spontaneous spiritual songs (*mgur*) serve in Kagyu scholasticism alongside technical treatises?',
    options: [
      'They express Madhyamaka emptiness, dependent origination, and co-emergent Mahāmudrā directly in vernacular Himalayan poetry—showing that non-dual view is lived inside mountain solitude, impermanence, and compassion rather than dry verbal victory',
      'They mock and reject all ethical restraint and compassion',
      'They are word-for-word Tibetan translations of Aristotle’s Poetics',
      'They forbid meditators from ever studying Madhyamaka philosophy',
    ],
    correctIndex: 0,
    correctExplanation:
      'Far from anti-Dharma sentimentality, Milarepa’s *Mgur ’bum* contains razor-sharp poetic dialogues refuting proud logicians who separate intellectual *emptiness* from karmic ethics and non-dual direct realization.',
    teachingTakeaway:
      'Milarepa’s songs constantly puncture *intellectual pride* while upholding *flawless karma and empty-luminous awareness*.',
    distractorAnalysis: {
      1: {
        trapName: 'Antinomian Myth',
        whyTempting: 'Siddhas break social conventions.',
        refutation: 'Milarepa is celebrated precisely for fierce ethical repentance, renunciation, and tender compassion.',
      },
      2: {
        trapName: 'Western Anachronism',
        whyTempting: 'None.',
        refutation: 'Rooted in Indian Dohā traditions (Saraha, Tilopa) and Tibetan folk meter.',
      },
      3: {
        trapName: 'Anti-Study Caricature',
        whyTempting: 'Milarepa teased proud book-pandits.',
        refutation: 'Milarepa sent his own students—especially Gampopa—to synthesize study and realization.',
      },
    },
  },
  {
    id: 'ts-q229',
    number: 229,
    tier: 'Intermediate',
    subfield: 'kagyu-mahamudra-synthesis',
    topic: 'Gampopa’s Jewel Ornament: Buddha-Nature as "Primary Cause"',
    sourceAnchor: 'Gampopa, Dwags po’i thar rgyan Ch. 1',
    stem: 'How does Chapter 1 of Gampopa’s *Jewel Ornament of Liberation* immediately signal its philosophical alignment regarding the potential for enlightenment?',
    options: [
      'By placing Tathāgatagarbha (Buddha-nature) first as the *primary cause* (rgyu) of Buddhahood—arguing that just as butter exists in milk and gold in ore, awakening is possible for all beings because Buddha-nature pervades them',
      'By declaring that only five percent of humans possess the potential to awaken',
      'By opening with Phya pa’s refutation of universals',
      'By opening with a denial of all rebirth and karma',
    ],
    correctIndex: 0,
    correctExplanation:
      'Gampopa’s very first chapter establishes universal Tathāgatagarbha as the indispensable *cause* (*rgyu*), followed by Precious Human Rebirth (*support*), Spiritual Friend (*condition*), Impermanence/Karma (*method*), and Buddhahood (*result*)—blending Kadampa structure with Uttaratantra optimism.',
    teachingTakeaway:
      'Chapter 1 of *Jewel Ornament* = Buddha-nature (*rgyu*) as the positive bedrock of Kagyu gradual-and-direct path.',
    distractorAnalysis: {
      1: {
        trapName: 'Yogācāra Gotra Exclusivism',
        whyTempting: 'Early Yogācāra sometimes discussed *icchantikas* lacking Buddha-gotra.',
        refutation: 'Gampopa follows *Ekayāna* Uttaratantra affirming universal Buddha-nature.',
      },
      2: {
        trapName: 'Sangphu Swap',
        whyTempting: 'None.',
        refutation: 'Chapter 1 is purely soteriological Buddha-nature, not Sangphu logic.',
      },
      3: {
        trapName: 'Secular Inversion',
        whyTempting: 'None.',
        refutation: 'Chapters 4–5 extensively teach karma and six-realm rebirth.',
      },
    },
  },
  {
    id: 'ts-q230',
    number: 230,
    tier: 'Advanced',
    subfield: 'kagyu-mahamudra-synthesis',
    topic: 'Rimé Preservation: Five Great Treasuries',
    sourceAnchor: 'Jamgön Kongtrul Lodrö Tayé, Mdzod lnga (Five Great Treasuries)',
    stem: 'Which encyclopedic five-part editorial achievement by Jamgön Kongtrul Lodrö Tayé (1813–1899) rescued vast philosophical and contemplative canons across Kagyu, Nyingma, Sakya, Jonang, and Kadampa/Gelug?',
    options: [
      'The Five Great Treasuries (*Mdzod lnga*: including *Treasury of Knowledge*, *Treasury of Precious Instructions*, *Treasury of Kagyu Mantras*, *Treasury of Precious Termas*, and *Uncommon Treasury*)',
      'The Seven Treasuries of Longchenpa',
      'The Eighteen Great Contradictions of Taktsang',
      'The Eight Uncommon Tenets of Tsongkhapa',
    ],
    correctIndex: 0,
    correctExplanation:
      'Along with Jamyang Khyentse Wangpo and Chokgyur Lingpa, Kongtrul compiled the *Five Great Treasuries* (*Mdzod lnga*)—preserving *Gdams ngag mdzod* (instructions of all Eight Practice Lineages) and *Shes bya kun khyab* (systematic survey of all Buddhist philosophy).',
    teachingTakeaway:
      'Longchenpa wrote the *Seven Treasuries* (14th c. Dzogchen); Kongtrul compiled the *Five Treasuries* (19th c. Rimé).',
    distractorAnalysis: {
      1: {
        trapName: 'Seven vs. Five Treasury Swap',
        whyTempting: 'Both are monumental *mdzod* collections.',
        refutation: 'The *Seven Treasuries* (*Mdzod bdun*) were authored by Longchenpa in the 14th century.',
      },
      2: {
        trapName: 'Taktsang Swap',
        whyTempting: 'Polemical work.',
        refutation: 'Authored by Taktsang Lotsawa in the 15th century.',
      },
      3: {
        trapName: 'Gelug Tenets Swap',
        whyTempting: 'Famous numbered list.',
        refutation: 'Formulated by Tsongkhapa’s lineage in the 15th century.',
      },
    },
  },
  {
    id: 'ts-q231',
    number: 231,
    tier: 'Expert',
    subfield: 'kagyu-mahamudra-synthesis',
    topic: 'Jamyang Khyentse Wangpo & "Seven Transmissions"',
    sourceAnchor: 'Jamyang Khyentse Wangpo (1820–1892), Bka’ babs bdun ldan & Rimé Synthesis',
    stem: 'Why was Sakya-trained polymath Jamyang Khyentse Wangpo (1820–1892) pivotal to the 19th-century Rimé movement alongside Kagyu master Jamgön Kongtrul?',
    options: [
      'Holding lineages across Sakya, Kagyu, Nyingma, Jonang, and Gelug via oral transmissions, rediscovered terma, and visionary pure-perception, he collaborated with Kongtrul and Mipham to rescue endangered philosophical and tantric lineages across Eastern Tibet',
      'He opposed Jamgön Kongtrul and closed Derge Printing House',
      'He restricted himself strictly to Gelug *yig cha* and refused all Nyingma or Kagyu empowerments',
      'He moved permanently to Sri Lanka to join Theravāda reform',
    ],
    correctIndex: 0,
    correctExplanation:
      'A Sakya master who became the universal lineage-holder (*bka’ babs bdun*) of all Tibetan schools, Jamyang Khyentse Wangpo inspired *both* Kongtrul’s Five Treasuries and Ju Mipham’s Nyingma scholastic renaissance.',
    teachingTakeaway:
      'The Rimé Triad in Kham: *Jamyang Khyentse Wangpo* (visionary Sakya/pan-lineage catalyst) + *Jamgön Kongtrul* (Kagyu compiler) + *Ju Mipham* (Nyingma philosopher).',
    distractorAnalysis: {
      1: {
        trapName: 'Rivalry Myth',
        whyTempting: 'None.',
        refutation: 'Khyentse Wangpo and Kongtrul were lifelong inseparable spiritual partners.',
      },
      2: {
        trapName: 'Sectarian Inversion',
        whyTempting: 'He *was* initially Sakya-ordained.',
        refutation: 'He is uniquely celebrated for mastering and preserving *every* Tibetan tradition.',
      },
      3: {
        trapName: 'Theravāda Swap',
        whyTempting: 'None.',
        refutation: 'He remained in Eastern Tibet (Dzongsar / Kham).',
      },
    },
  },
  {
    id: 'ts-q232',
    number: 232,
    tier: 'Intermediate',
    subfield: 'kagyu-mahamudra-synthesis',
    topic: 'Padma Karpo’s "Natural Co-Emergence" Metaphors',
    sourceAnchor: 'Padma Karpo, Phyag rgya chen po’i man ngag gi bshad sbyar',
    stem: 'In Drukpa Padma Karpo’s exposition of Mahāmudrā, what do the classical similes of "ocean and waves," "sun and sunlight," and "ice melting back into water" illustrate?',
    options: [
      'That discursive thoughts and phenomenal appearances (waves, ice) are neither separate from awareness nor obstacles to be annihilated—once recognized, they dissolve effortlessly into co-emergent Dharmakāya (ocean, water)',
      'That physical meteorology causes awakening without any ethical or contemplative effort',
      'That ordinary awareness is destroyed just like melted ice disappears into nothingness',
      'That only people living near oceans can realize Mahāmudrā',
    ],
    correctIndex: 0,
    correctExplanation:
      'Padma Karpo deploys co-emergence metaphors to defeat dualistic meditation traps: you don’t destroy ice to get H₂O, and you don’t flatten waves to find water—mind’s empty-luminous essence (*chu*) is co-emergent with every movement (*rba rlabs*).',
    teachingTakeaway:
      'Ice (solidified ego-thought) → melts back into Water (ordinary co-emergent awareness): same substance, no destruction needed.',
    distractorAnalysis: {
      1: {
        trapName: 'Naturalism/Effortless-Laziness Error',
        whyTempting: 'Water melts naturally.',
        refutation: 'Padma Karpo insists recognition requires guru pointing-out, devotion, and sustained yogic resting.',
      },
      2: {
        trapName: 'Annihilationist Misreading',
        whyTempting: 'Ice disappears.',
        refutation: 'Ice *does not* turn into zero—it reveals its true fluid water-nature.',
      },
      3: {
        trapName: 'Geographic Absurdity',
        whyTempting: 'Tibet is landlocked!',
        refutation: 'All Indian-Tibetan poetry uses ocean similes metaphorically.',
      },
    },
  },
  {
    id: 'ts-q233',
    number: 233,
    tier: 'Advanced',
    subfield: 'kagyu-mahamudra-synthesis',
    topic: 'The Eight Practice Lineages (Sgrub brgyud shing rta brgyad)',
    sourceAnchor: 'Jamgön Kongtrul, Gdams ngag mdzod (Treasury of Precious Instructions)',
    stem: 'In Kongtrul’s *Treasury of Precious Instructions*, which eight contemplative lineages constitute Tibet’s "Eight Chariots of the Practice Lineage" (*sgrub brgyud shing rta brgyad*)?',
    options: [
      'Nyingma (Ngagyur), Kadampa, Sakya Lam ’bras, Marpa Kagyu, Shangpa Kagyu, Zhi byed/Chöd, Jonang (Jordruk / Six-Branch Kālacakra), and Orgyen Nyendrup',
      'Theravāda, Sarvāstivāda, Sautrāntika, Vaibhāṣika, Pudgalavāda, Mahāsāṃghika, Tiantai, and Huayan',
      'Nyāya, Vaiśeṣika, Sāṃkhya, Yoga, Mīmāṃsā, Vedānta, Jainism, and Cārvāka',
      'Semde, Longde, Menngagde, Kriyā, Ubhaya, Yoga, Mahāyoga, and Anuyoga',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kongtrul’s *Gdams ngag mdzod* preserved all Eight Practice Lineages (*sgrub brgyud shing rta brgyad*): Nyingma, Kadam, Sakya Lam ’bras, Marpa Kagyu, Shangpa Kagyu (Niguma/Sukhasiddhi), Pacification/Chöd, Jonang Six-Branch Kālacakra, and Orgyenpa’s Approach-and-Accomplishment.',
    teachingTakeaway:
      'Tibetan philosophy wasn’t just four schools—Kongtrul’s *Eight Practice Lineages* map Tibet’s full contemplative ecosystem.',
    distractorAnalysis: {
      1: {
        trapName: 'Indian/Chinese Schools Mix',
        whyTempting: 'Major Buddhist schools.',
        refutation: 'Those are early Indian Nikāya and Chinese Sinitic schools, not Tibet’s Eight Practice Lineages.',
      },
      2: {
        trapName: 'Classical Indian Darśanas',
        whyTempting: 'Famous Indian philosophical lists.',
        refutation: 'Those are non-Buddhist Hindu/heterodox systems.',
      },
      3: {
        trapName: 'Tantra/Dzogchen Categories',
        whyTempting: 'Eight genuine Tibetan categories!',
        refutation: 'Those are vehicle/tantra classes, not the Eight historical Practice Lineages.',
      },
    },
  },
  {
    id: 'ts-q234',
    number: 234,
    tier: 'Expert',
    subfield: 'kagyu-mahamudra-synthesis',
    topic: 'Shangpa Kagyu: Niguma’s Illusory Body & Mahāmudrā',
    sourceAnchor: 'Khyungpo Naljor; Niguma’s Six Dharmas & Amulet Mahāmudrā',
    stem: 'How does the distinct *Shangpa Kagyu* lineage—transmitted by Tibetan yogi Khyungpo Naljor (11th c.) from Indian ḍākinīs Niguma and Sukhasiddhi—complement Dakpo Kagyu Mahāmudrā?',
    options: [
      'It transmits an independent, non-Marpa lineage centered on Niguma’s Six Dharmas, the *Reliquary/Amulet Mahāmudrā* (Phyag chen ga’u ma), and non-dual "dream-illusion" transformation—later preserved across Jonang (Tāranātha), Gelug, and Kongtrul’s Rimé',
      'It rejects Mahāmudrā completely in favor of Sarvāstivāda Abhidharma',
      'It was founded by Je Tsongkhapa in the 15th century',
      'It teaches that women cannot attain Buddhahood without male rebirth',
    ],
    correctIndex: 0,
    correctExplanation:
      'Shangpa Kagyu stands parallel to Marpa/Dakpo Kagyu: brought directly from India by Khyungpo Naljor from female awakened masters Niguma and Sukhasiddhi, featuring *Amulet Mahāmudrā* (*ga’u ma*) and Niguma’s Six Dharmas, and later transmitted through Tāranātha and Jamgön Kongtrul.',
    teachingTakeaway:
      'Two Kagyu streams from India: *Dakpo Kagyu* (Tilopa/Nāropa → Marpa → Gampopa) and *Shangpa Kagyu* (Niguma/Sukhasiddhi → Khyungpo Naljor).',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Mahāmudrā Error',
        whyTempting: 'None.',
        refutation: 'Shangpa’s core contemplative crown is literally *Phyag chen ga’u ma* ("Amulet Mahāmudrā").',
      },
      2: {
        trapName: 'Century & Founder Error',
        whyTempting: 'Tsongkhapa actually received Shangpa transmissions too!',
        refutation: 'Shangpa dates back to 11th-century Khyungpo Naljor.',
      },
      3: {
        trapName: 'Gender Inversion',
        whyTempting: 'Some conservative Sūtra passages restrict female Buddhahood.',
        refutation: 'Shangpa Kagyu’s founding lineage gurus are literally two fully awakened *female* ḍākinīs—Niguma and Sukhasiddhi.',
      },
    },
  },
  {
    id: 'ts-q235',
    number: 235,
    tier: 'Intermediate',
    subfield: 'kagyu-mahamudra-synthesis',
    topic: 'Shentong & Kagyu Essence-Mahāmudrā Alignment',
    sourceAnchor: '3rd Karmapa; 8th Karmapa; Jamgön Kongtrul, Shes bya kun khyab',
    stem: 'Why did many Kagyu masters—especially from the 3rd Karmapa onward and inside 19th-century Rimé—find Shentong ("Other-Emptiness") far more congenial to Mahāmudrā than Gelug’s strict *med dgag* Rangtong?',
    options: [
      'Because Mahāmudrā’s direct pointing-out reveals awareness as *simultaneously empty and luminous-clear* (self-knowing Buddha-nature), which aligns naturally with Shentong’s affirmation of luminous gnosis empty of dualistic stains—whereas strict med dgag sounds purely negative',
      'Because Kagyu rejected Nāgārjuna’s emptiness completely',
      'Because Gelug banned all meditation in favor of chanting',
      'Because Dolpopa founded the Karma Kagyu lineage',
    ],
    correctIndex: 0,
    correctExplanation:
      'Direct experiential Mahāmudrā encounters mind-nature not as a bare logical absence (*med dgag*), but as vivid, warm, unobstructed clear-light luminosity (*’od gsal*) free of dualistic obscurations—making Third-Turning Buddha-nature and moderated Shentong its natural philosophical idiom.',
    teachingTakeaway:
      'Experiential clear-light Mahāmudrā resonates deeply with Shentong’s *positive luminosity*, even when Kagyu masters like Mikyö Dorje reject substantialist extremes.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Nāgārjuna Myth',
        whyTempting: 'Rangtong vs. Shentong rivalry.',
        refutation: 'Every Kagyu master honors Nāgārjuna and emptiness as non-negotiable.',
      },
      2: {
        trapName: 'Anti-Gelug Caricature',
        whyTempting: 'Gelug is famous for debate.',
        refutation: 'Gelug maintains rigorous meditation lineages including Gelug–Kagyu Mahāmudrā.',
      },
      3: {
        trapName: 'Lineage Founder Error',
        whyTempting: '3rd Karmapa and Dolpopa were contemporaries.',
        refutation: 'Dusum Khyenpa (1st Karmapa, 1110–1193) founded Karma Kagyu long before Dolpopa.',
      },
    },
  },

  // Subfield 7: nyingma-dzogchen-mipham (236..250)
  {
    id: 'ts-q236',
    number: 236,
    tier: 'Basic',
    subfield: 'nyingma-dzogchen-mipham',
    topic: 'Garab Dorje’s Three Striking Statements',
    sourceAnchor: 'Garab Dorje, Tshig gsum gnad brdegs (Hitting the Essence in Three Words)',
    stem: 'What are the celebrated "Three Words That Strike the Vital Point" (*tshig gsum gnad brdegs*) attributed to the primordial human Dzogchen lineage master Garab Dorje?',
    options: [
      '(1) Direct introduction to one’s own nature, (2) remaining without doubt in that one certainty, and (3) continuing with confidence in liberation upon arising',
      '(1) Refute universals, (2) uphold Vinaya, (3) reject svasaṃvedana',
      '(1) Small Scope, (2) Middling Scope, (3) Great Scope',
      '(1) Thesis, (2) Reason, (3) Example',
    ],
    correctIndex: 0,
    correctExplanation:
      'Garab Dorje’s *Three Words*—(1) *ngo rang thog tu sprad* (direct introduction to rigpa), (2) *thag gcig thog tu bcad* (decisive certainty beyond vacillation), and (3) *gdeng grol thog tu bca’* (confidence in self-liberation)—form the master blueprint of Menngagde Dzogchen.',
    teachingTakeaway:
      'Garab Dorje’s 3-word blueprint: *Direct Introduction* → *Decisive Certainty* → *Self-Liberation Confidence*.',
    distractorAnalysis: {
      1: {
        trapName: 'Sakya/Gelug Mix',
        whyTempting: 'Important Tibetan tenets.',
        refutation: 'Those belong to Sakya Paṇḍita and Tsongkhapa.',
      },
      2: {
        trapName: 'Atiśa Swap',
        whyTempting: 'Famous triad.',
        refutation: 'Atiśa’s Three Scopes in *Bodhipathapradīpa*.',
      },
      3: {
        trapName: 'Indian Syllogism Swap',
        whyTempting: 'Famous logic triad.',
        refutation: 'Those are the three members of a formal logical inference (*parārthānumāna*).',
      },
    },
  },
  {
    id: 'ts-q237',
    number: 237,
    tier: 'Intermediate',
    subfield: 'nyingma-dzogchen-mipham',
    topic: 'Four Ways of Self-Liberation (Rang grol)',
    sourceAnchor: 'Longchenpa, Tshig don mdzod; Ngal so skor gsum',
    stem: 'In Longchenpa’s Trekchö teaching, what does the simile of "a snake uncoiling its own knots" or "a thief entering an empty house" illustrate about *rang grol* (self-liberation of thoughts)?',
    options: [
      'When arising thoughts are recognized immediately within open rigpa without clinging or suppression, they dissolve on the spot by themselves—gaining zero karmic traction',
      'That meditators should actively plan and indulge every harmful impulse without mindfulness',
      'That thoughts physically exit through the nostrils like snakes',
      'That a practitioner must suppress all mental activity using intense physical force',
    ],
    correctIndex: 0,
    correctExplanation:
      'Unlike gradual antidotes (fighting anger with patience-reflection), *rang grol* lets an arising thought untie itself the instant rigpa recognizes its empty radiance—leaving neither fuel for obsession nor need for violent suppression.',
    teachingTakeaway:
      'Thief in an empty house: nothing inside to steal! When ego-grasping isn’t home, a passing thought leaves empty-handed.',
    distractorAnalysis: {
      1: {
        trapName: 'Antinomian Permissiveness',
        whyTempting: '"Self-liberation" sounds like indulging impulses.',
        refutation: 'Self-liberation occurs *only* upon non-dual *rigpa recognition*; unmindful indulgence simply fuels saṃsāra.',
      },
      2: {
        trapName: 'Literalist Absurdity',
        whyTempting: 'None.',
        refutation: 'Purely meditative metaphor.',
      },
      3: {
        trapName: 'Violent Suppression Error',
        whyTempting: 'Forced concentration tries to block thoughts.',
        refutation: 'Longchenpa teaches that fighting thoughts only adds a second conceptual knot.',
      },
    },
  },
  {
    id: 'ts-q238',
    number: 238,
    tier: 'Advanced',
    subfield: 'nyingma-dzogchen-mipham',
    topic: 'Jigme Lingpa & Longchen Nyingthig Synthesis',
    sourceAnchor: 'Jigme Lingpa (1730–1798), Yon tan mdzod (Treasury of Precious Qualities)',
    stem: 'How did the 18th-century Nyingma master Rigdzin Jigme Lingpa (1730–1798)—revealer of the *Longchen Nyingthig*—systematize Nyingma philosophy in his *Treasury of Precious Qualities* (*Yon tan mdzod*)?',
    options: [
      'Integrating Longchenpa’s Seven Treasuries across all Nine Vehicles, *Yon tan mdzod* maps the complete exoteric and esoteric path from refuge and Madhyamaka emptiness to Menngagde Trekchö and Tögal—directly paving the way for Patrul Rinpoche and Ju Mipham',
      'He rejected Longchenpa’s Seven Treasuries and abolished Menngagde',
      'He converted Samye Monastery to Jonang Shentong exclusively',
      'He wrote solely on Western European Enlightenment philosophy',
    ],
    correctIndex: 0,
    correctExplanation:
      'Jigme Lingpa’s *Yon tan mdzod* (and its autocommentary *Shing rta rnam gnyis*) condensed Longchenpa’s vast oeuvre into a crystal-clear nine-vehicle scholastic-contemplative summit, inspiring 19th-century giants Patrul Rinpoche (*Words of My Perfect Teacher*), Khyentse Wangpo, and Ju Mipham.',
    teachingTakeaway:
      'Line of Nyingma synthesis: *Longchenpa* (14th c.) → *Jigme Lingpa* (18th c.) → *Patrul Rinpoche & Ju Mipham* (19th c.).',
    distractorAnalysis: {
      1: {
        trapName: 'Lineage Rejection Myth',
        whyTempting: 'None.',
        refutation: 'Jigme Lingpa literally received pure visions of Longchenpa (*Longchen Nyingthig* = Heart Essence of Longchenpa).',
      },
      2: {
        trapName: 'Jonang Misplacement',
        whyTempting: 'None.',
        refutation: 'Jigme Lingpa stayed strictly within Nyingma Atiyoga.',
      },
      3: {
        trapName: 'Anachronistic Error',
        whyTempting: '18th-century dates overlap.',
        refutation: 'Jigme Lingpa worked entirely within classical Indo-Tibetan sources.',
      },
    },
  },
  {
    id: 'ts-q239',
    number: 239,
    tier: 'Expert',
    subfield: 'nyingma-dzogchen-mipham',
    topic: 'Mipham’s "Four Great Reasonings" & Prāsaṅgika Logic',
    sourceAnchor: 'Ju Mipham, Nges shes sgron me; Dbu ma rgyan ’grel',
    stem: 'Why does Ju Mipham argue in *Beacon of Certainty* (Question 3) that genuine *nges shes* (deep experiential certainty) in Dzogchen cannot bypass analytical Madhyamaka reasoning for most scholarly minds?',
    options: [
      'Because without shattering subtle conceptual realism via Madhyamaka’s great reasonings (diamond slivers, neither-one-nor-many, dependent arising), meditators easily mistake tranquil calm or pleasant subtle light for unconditioned rigpa',
      'Because analytical reasoning itself *is* the Rainbow Body',
      'Because Mipham thought Longchenpa lacked meditative realization',
      'Because Mipham wanted to abolish Trekchö in Nyingma monasteries',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Question 3 ("Should meditation begin with analytical investigation or direct resting?"), Mipham steers a razor-sharp middle course: while supreme karmically ripened disciples receive direct pointing-out immediately, for most practitioners sharp Madhyamaka analysis is the essential chisel carving certainty (*nges shes*) free of counterfeit calm states.',
    teachingTakeaway:
      'Mipham: analytical Madhyamaka doesn’t fight Dzogchen—it prevents meditating on *counterfeit* peaceful dullness.',
    distractorAnalysis: {
      1: {
        trapName: 'Conceptual Reduction',
        whyTempting: 'Mipham values analysis highly.',
        refutation: 'Rainbow Body belongs to Menngagde Tögal fruition, not syllogistic reasoning.',
      },
      2: {
        trapName: 'Reverence Inversion',
        whyTempting: 'None.',
        refutation: 'Mipham revered Longchenpa as Mañjuśrī incarnate.',
      },
      3: {
        trapName: 'Anti-Practice Myth',
        whyTempting: 'Mipham built Nyingma *shedras*.',
        refutation: 'Mipham himself practiced multi-year Dzogchen retreats and defended Trekchö/Tögal passionately.',
      },
    },
  },
  {
    id: 'ts-q240',
    number: 240,
    tier: 'Intermediate',
    subfield: 'nyingma-dzogchen-mipham',
    topic: 'Terma (Hidden Treasures) & Canon Epistemology',
    sourceAnchor: 'Nyingma Bka’ ma vs. Gter ma Tradition; Jamgön Kongtrul, Rin chen gter mdzod',
    stem: 'How do Nyingma philosophers distinguish *Kama* (*bka’ ma*) from *Terma* (*gter ma*) transmissions, and how do they defend Terma’s canonical validity against Sarma skeptics?',
    options: [
      'Kama is continuous human-to-human oral/textual transmission from the Nga-dar, whereas Terma are teachings concealed by Padmasambhava/Yeshe Tsogyal (in earth or mind-stream) and revealed at ripe historical moments—authenticated by lineage signs, canonical consonance with emptiness/compassion, and realized fruition',
      'Kama consists of secular poetry while Terma consists of Pāli Vinaya rules',
      'Terma texts are rejected by Longchenpa and Ju Mipham as non-Buddhist forgeries',
      'Kama was invented in the 19th century while Terma came from Mongolia',
    ],
    correctIndex: 0,
    correctExplanation:
      'Nyingma rests on twin pillars: *Kama* (uninterrupted *Long Lineage* from Samye) and *Terma* (*Short Lineage* concealed for future degeneration by Padmasambhava and Yeshe Tsogyal). Thinkers like Ratna Lingpa, Longchenpa, and Kongtrul vetted authentic tertöns using strict scriptural, prophetic, and ethical criteria.',
    teachingTakeaway:
      'Nyingma’s two wheels: *Kama* (continuous Samye transmission) + *Terma* (timely concealed revelations).',
    distractorAnalysis: {
      1: {
        trapName: 'Genre/Canon Swap',
        whyTempting: 'None.',
        refutation: 'Both Kama and Terma transmit Nyingma tantric and Dzogchen texts.',
      },
      2: {
        trapName: 'Nyingma Self-Rejection Error',
        whyTempting: 'Sarma critics doubted terma.',
        refutation: 'Longchenpa systematized the *Nyingthig* terma cycles and Mipham defended authentic terma vigorously.',
      },
      3: {
        trapName: 'Chronology & Geography Swap',
        whyTempting: 'None.',
        refutation: 'Kama dates back to 8th-century Samye, and Terma revelations began in Tibet in the 11th century.',
      },
    },
  },
  {
    id: 'ts-q241',
    number: 241,
    tier: 'Expert',
    subfield: 'nyingma-dzogchen-mipham',
    topic: 'Ju Mipham vs. Pari Lobzang Rabsal Debate',
    sourceAnchor: 'Ju Mipham, Brgal lan nyin byed snang ba (Sunlight of Rejoinder) vs. Pari Rabsal',
    stem: 'What sparked the famous late-19th/early-20th century written debate between Ju Mipham and Gelug scholar Pari Lobzang Rabsal (*Brgal lan nyin byed snang ba*)?',
    options: [
      'Mipham’s commentary on Chapter 9 (Wisdom) of Śāntideva’s *Bodhicaryāvatāra* (*Sher ’grel ketaka*), in which Mipham challenged several Gelug Prāsaṅgika interpretations—including over-narrow readings of conventional *svasaṃvedana*, *ālayavijñāna*, and *med dgag*',
      'A political dispute over monastery tax boundaries in Lhasa',
      'Whether Atiśa had actually visited Tibet in the 11th century',
      'Whether Tsongkhapa ever wrote Lam rim chen mo',
    ],
    correctIndex: 0,
    correctExplanation:
      'When Mipham’s sparkling *Ketaka* commentary on *Bodhicaryāvatāra* Ch. 9 circulated, Gelug masters—especially Amdo scholar Pari Lobzang Rabsal and Drakpa Shedrup—mounted fierce rebuttals, prompting Mipham’s brilliant philosophical rejoinders demonstrating profound mutual respect alongside sharp doctrinal precision.',
    teachingTakeaway:
      'Mipham’s *Ketaka* commentary on *Bodhicaryāvatāra* Ch. 9 triggered the finest cross-school Madhyamaka debate of modern Tibet!',
    distractorAnalysis: {
      1: {
        trapName: 'Political Trivialization',
        whyTempting: 'Tax/monastic disputes happened.',
        refutation: 'The Mipham–Pari Rabsal exchange is celebrated strictly for its dazzling philosophical subtlety.',
      },
      2: {
        trapName: 'Historical Doubt Foil',
        whyTempting: 'None.',
        refutation: 'Both schools universally revered Atiśa.',
      },
      3: {
        trapName: 'Authorship Doubt Foil',
        whyTempting: 'None.',
        refutation: 'Tsongkhapa’s authorship of Lam rim chen mo was never questioned.',
      },
    },
  },
  {
    id: 'ts-q242',
    number: 242,
    tier: 'Advanced',
    subfield: 'nyingma-dzogchen-mipham',
    topic: 'Eight Modes of Spontaneous Presence (Lhun grub sgo brgyad)',
    sourceAnchor: 'Longchenpa, Tshig don mdzod Ch. 2–3',
    stem: 'In Longchenpa’s *Tshig don mdzod*, what do the "Eight Gateways of Spontaneous Presence" (*lhun grub sgo brgyad*) explain about the moment of primordial Ground-awakening (*gzhi snang*)?',
    options: [
      'The eight luminous modalities (compassion, lights, kāyas, wisdoms, non-duality, freedom from extremes, impure saṃsāric gates, and pure nirvāṇic gates) by which the Ground manifests *either* pure maṇḍala-liberation (through recognition) *or* deluded saṃsāra (through non-recognition)',
      'Eight monastic rules governing dining halls in Samye',
      'Eight grammatical declensions of Sanskrit nouns',
      'Tsongkhapa’s Eight Uncommon Tenets of Prāsaṅgika',
    ],
    correctIndex: 0,
    correctExplanation:
      'Longchenpa maps how the Ground’s spontaneous presence (*lhun grub*) opens eight luminous potentials (*sgo brgyad*): Samantabhadra recognizes them as self-display (*rang snang*) and awakens instantly; sentient beings fail to recognize them (*ma rig pa*) and wander through the lower two gates into cyclic existence.',
    teachingTakeaway:
      'Notice the number "Eight": Tsongkhapa’s *Eight Uncommon Tenets* (Gelug Prāsaṅgika logic) vs. Longchenpa’s *Eight Gateways of Spontaneous Presence* (Dzogchen Ground cosmology).',
    distractorAnalysis: {
      1: {
        trapName: 'Vinaya Foil',
        whyTempting: 'None.',
        refutation: 'Unrelated to monastic dining rules.',
      },
      2: {
        trapName: 'Grammar Foil',
        whyTempting: 'Sanskrit has 8 cases.',
        refutation: 'Longchenpa’s eight gateways belong strictly to Dzogchen *gzhi snang* ontology.',
      },
      3: {
        trapName: 'Gelug Number Confusion',
        whyTempting: 'Also a famous Tibetan "Eight."',
        refutation: 'Tsongkhapa’s Eight Uncommon Tenets are completely unrelated to Longchenpa’s *lhun grub sgo brgyad*.',
      },
    },
  },
  {
    id: 'ts-q243',
    number: 243,
    tier: 'Intermediate',
    subfield: 'nyingma-dzogchen-mipham',
    topic: 'Three Types of Unawareness (Ma rig pa gsum)',
    sourceAnchor: 'Longchenpa, Tshig don mdzod Ch. 2; Vima Nyingthig',
    stem: 'In Longchenpa’s Dzogchen psychology of delusion, what are the three interlocking modes of fundamental unawareness (*ma rig pa gsum*) that obscure the Ground?',
    options: [
      'Unawareness of single identity (*rgyu bdag nyid gcig pa’i ma rig pa*: sheer non-recognition), co-emergent unawareness (*lhan cig skyes pa’i ma rig pa*: simultaneous subject-object bifurcation), and conceptual-imputing unawareness (*kun tu brtags pa’i ma rig pa*: labeling external things as solid)',
      'Greed, hatred, and jealousy toward monastery neighbors',
      'Hearing, thinking, and meditating',
      'Body, speech, and physical wealth',
    ],
    correctIndex: 0,
    correctExplanation:
      'Longchenpa traces saṃsāra’s emergence from the Ground across three razor-fine stages of *ma rig pa*: (1) simple non-recognition of the Ground’s display, (2) *co-emergent* splitting of seer and seen, and (3) *conceptually imputed* reification of solid "I" and "other."',
    teachingTakeaway:
      'Three *ma rig pa* = (1) non-recognition → (2) co-emergent subject/object split → (3) conceptual reification.',
    distractorAnalysis: {
      1: {
        trapName: 'Three Poisons Swap',
        whyTempting: 'Standard Buddhist triad.',
        refutation: 'Greed, hatred, and delusion are the *Three Poisons*, downstream of fundamental *ma rig pa*.',
      },
      2: {
        trapName: 'Three Wisdoms Swap',
        whyTempting: 'Classic study triad.',
        refutation: 'Those are learning stages (*thos bsam sgom*), not unawareness.',
      },
      3: {
        trapName: 'Three Doors Mismatch',
        whyTempting: 'Body, speech, mind is standard.',
        refutation: 'Not Longchenpa’s three modes of *ma rig pa*.',
      },
    },
  },
  {
    id: 'ts-q244',
    number: 244,
    tier: 'Expert',
    subfield: 'nyingma-dzogchen-mipham',
    topic: 'Mipham’s "Four Valid Cognitions" (Tshad ma bzhi)',
    sourceAnchor: 'Ju Mipham, Mkhas ’jug; Nges shes sgron me',
    stem: 'How does Ju Mipham expand traditional Dharmakīrtian Pramāṇa’s two truths/two instruments into "Four Valid Cognitions" (*tshad ma bzhi*: two conventional and two ultimate) in *Mkhas ’jug*?',
    options: [
      'Impure ordinary worldly valid cognition + pure yogic visionary valid cognition (two conventional), alongside approximate conceptual ultimate valid cognition + actual non-dual ultimate valid cognition (two ultimate)',
      'Sight, hearing, smell, and taste only',
      'Four Vedic Vedas accepted uncritically',
      'Perception, inference, rumor, and astrological guesswork',
    ],
    correctIndex: 0,
    correctExplanation:
      'Mipham’s brilliant *tshad ma bzhi* harmonizes Pramāṇa, Madhyamaka, and Tantra: (1) ordinary worldly perception/inference (*tshur mthong*), (2) pure-perception yogic vision (*dag gzigs*, justifying Vajrayāna pure-view!), (3) approximate *med dgag* ultimate reasoning (*rnam grangs pa*), and (4) non-dual actual ultimate (*rnam grangs ma yin pa*).',
    teachingTakeaway:
      'Mipham’s Four Valid Cognitions give tantric pure vision (*dag snang*) and Dzogchen non-duality an explicit place inside Tibetan epistemology!',
    distractorAnalysis: {
      1: {
        trapName: 'Sense-Organ Narrowing',
        whyTempting: 'Sensory perception is a pramāṇa.',
        refutation: 'Leaves out touch, mind, inference, and ultimate wisdom.',
      },
      2: {
        trapName: 'Hindu Canon Swap',
        whyTempting: 'Four Vedas.',
        refutation: 'Buddhist Pramāṇa thoroughly rejects Vedic scriptural authority.',
      },
      3: {
        trapName: 'Pseudo-Pramāṇa Mix',
        whyTempting: 'Caricatures non-Buddhist lists.',
        refutation: 'Rumor and guesswork are *pramāṇābhāsa* (pseudo-cognition), never valid *tshad ma*.',
      },
    },
  },
  {
    id: 'ts-q245',
    number: 245,
    tier: 'Basic',
    subfield: 'nyingma-dzogchen-mipham',
    topic: 'Samantabhadra as Primordial Buddha (Ādibuddha)',
    sourceAnchor: 'Longchenpa, Tshig don mdzod Ch. 1; Guhyagarbha Tantra',
    stem: 'In Nyingma philosophy, what does the primordial Buddha *Samantabhadra* (Kun tu bzang po)—depicted naked, sky-blue, without ornaments—philosophically signify?',
    options: [
      'Not a historical creator god, but the unconditioned primordial Ground itself (or the first instant of *recognizing* the Ground’s empty-luminous rigpa before ever falling into saṃsāric confusion)',
      'A tribal king of eastern Tibet who lived in 1200 CE',
      'An angry Hindu deity who created suffering to test humans',
      'The Yogācāra storehouse consciousness filled with impure karmic seeds',
    ],
    correctIndex: 0,
    correctExplanation:
      'Samantabhadra (*Kun tu bzang po*, "All-Good") symbolizes Dharmakāya rigpa unadorned by conceptual ornaments or dualistic stains—the primordial recognition of the Ground (*ye nas sangs rgyas*) rather than an external creator deity.',
    teachingTakeaway:
      'Samantabhadra = *primordial awareness recognizing itself* (naked = free of conceptual ornaments; blue = unchanging sky-like space).',
    distractorAnalysis: {
      1: {
        trapName: 'Euhemeristic Myth',
        whyTempting: 'None.',
        refutation: 'Samantabhadra is Dharmakāya symbol, never a medieval king.',
      },
      2: {
        trapName: 'Theistic Projection',
        whyTempting: '"Primordial Buddha" sounds like Creator God.',
        refutation: 'Longchenpa explicitly refutes creator-theism; Samantabhadra never "created" sentient beings.',
      },
      3: {
        trapName: 'Kun gzhi Confusion',
        whyTempting: 'Sounds similar to Ground.',
        refutation: 'Samantabhadra is pure *rigpa* Dharmakāya, the polar opposite of stained *kun gzhi rnam shes*.',
      },
    },
  },
  {
    id: 'ts-q246',
    number: 246,
    tier: 'Intermediate',
    subfield: 'nyingma-dzogchen-mipham',
    topic: 'Patrul Rinpoche & Words of My Perfect Teacher',
    sourceAnchor: 'Patrul Rinpoche (1808–1887), Kun bzang bla ma’i zhal lung',
    stem: 'How did 19th-century wandering Nyingma master Dza Patrul Rinpoche complement Ju Mipham’s dense scholasticism in *Words of My Perfect Teacher* (*Kun bzang bla ma’i zhal lung*)?',
    options: [
      'He presented the preliminary practices (*ngöndro*)—precious human rebirth, impermanence, karma, refuge, bodhicitta, Vajrasattva, and guru yoga—in vivid, earthy Tibetan stories grounding Longchen Nyingthig Dzogchen in humble moral transformation',
      'He urged Nyingma practitioners to abandon ngöndro preliminaries and skip ethics altogether',
      'He attacked Śāntideva’s Bodhicaryāvatāra as useless',
      'He moved permanently to Lhasa to become Ganden Tripa',
    ],
    correctIndex: 0,
    correctExplanation:
      'Famous for living as an anonymous mendicant while teaching Śāntideva’s *Bodhicaryāvatāra* and Jigme Lingpa’s *Longchen Nyingthig*, Patrul Rinpoche’s *Words of My Perfect Teacher* ensures Dzogchen’s lofty view rests on piercing ethical honesty and heartfelt bodhicitta.',
    teachingTakeaway:
      'Patrul Rinpoche (humble *ngöndro* & *Bodhicaryāvatāra* stories) + Ju Mipham (towering *shedra* dialectics) = 19th-century Nyingma’s twin wings.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Ngöndro Inversion',
        whyTempting: 'Dzogchen stresses sudden natural perfection.',
        refutation: 'Patrul Rinpoche insisted preliminary purification and bodhicitta are indispensable.',
      },
      2: {
        trapName: 'Anti-Śāntideva Error',
        whyTempting: 'None.',
        refutation: 'Patrul Rinpoche’s lifelong signature teaching was Śāntideva’s *Bodhicaryāvatāra*!',
      },
      3: {
        trapName: 'Gelug Office Error',
        whyTempting: 'None.',
        refutation: 'Patrul Rinpoche wandered eastern Tibet avoiding all institutional titles.',
      },
    },
  },
  {
    id: 'ts-q247',
    number: 247,
    tier: 'Expert',
    subfield: 'nyingma-dzogchen-mipham',
    topic: 'Mipham’s "Four Seals" Defense of Dzogchen',
    sourceAnchor: 'Ju Mipham, Nges shes sgron me; Gzhan stong khas len seng ge’i nga ro',
    stem: 'When Gelug or Sakya critics ask whether Nyingma Dzogchen—with its positive language of primordial Ground (*gzhi*) and spontaneous presence (*lhun grub*)—contradicts the Four Dharma Seals (*bka’ rtags kyi phyag rgya bzhi*), how does Ju Mipham respond?',
    options: [
      'He demonstrates that Dzogchen upholds all Four Seals strictly: conditioned *sems* and relative appearances are impermanent and suffering, all phenomena lack intrinsic self-nature (*ka dag*), and nirvāṇa/rigpa alone is unconditioned peace beyond conceptual extremes',
      'He declares the Four Dharma Seals belong only to Hīnayāna and are false in Dzogchen',
      'He admits Dzogchen violates the third seal by positing a permanent ego-ātman',
      'He argues the Buddha taught only one seal, not four',
    ],
    correctIndex: 0,
    correctExplanation:
      'Mipham ensures Dzogchen passes Tibet’s ultimate orthodoxy litmus test—the Four Seals (*all compounded things impermanent, all contaminated phenomena suffering, all phenomena empty and selfless, nirvāṇa peace*)—by keeping *ka dag* emptiness uncompromisingly absolute.',
    teachingTakeaway:
      'Even at the pinnacle of Atiyoga, Mipham insists *ka dag* satisfies all Four Seals of authentic Buddhavacana.',
    distractorAnalysis: {
      1: {
        trapName: 'Four-Seals Rejection Error',
        whyTempting: 'Some radical claims sound above the seals.',
        refutation: 'No orthodox Mahāyāna/Tibetan master rejects the Four Seals (*bka’ rtags kyi phyag rgya bzhi*).',
      },
      2: {
        trapName: 'Ātman Concession Myth',
        whyTempting: 'Critics alleged this.',
        refutation: 'Mipham forcefully refutes any ego-*ātman* reading of *gzhi* or *rigpa*.',
      },
      3: {
        trapName: 'Number Error',
        whyTempting: 'Early Pāli texts often list Three Marks.',
        refutation: 'Tibetan scholasticism universally uses the *Four* Dharma Seals.',
      },
    },
  },
  {
    id: 'ts-q248',
    number: 248,
    tier: 'Advanced',
    subfield: 'nyingma-dzogchen-mipham',
    topic: 'Semde vs. Menngagde Difference',
    sourceAnchor: 'Longchenpa, Theg mchog mdzod; Vairotsana Semde Texts',
    stem: 'Within Dzogchen’s three classes, what philosophically distinguishes Mind Class (*Semde*) from Pith-Instruction Class (*Menngagde*)?',
    options: [
      'Semde approaches Dzogchen via mind’s empty-luminous nature (*rig pa byang chub kyi sems*) using conceptual signs of emptiness-clarity, whereas Menngagde bypasses subtle fixation on "mind" altogether to directly introduce naked non-dual rigpa via Trekchö and visionary Tögal',
      'Semde belongs to Śrāvaka Vinaya while Menngagde belongs to Gelug debate',
      'Semde forbids meditation completely while Menngagde requires memorizing 100 logic textbooks',
      'Semde and Menngagde are two names for Sakya Paṇḍita’s Three Vows',
    ],
    correctIndex: 0,
    correctExplanation:
      'Longchenpa explains in *Theg mchog mdzod* that *Semde* (*sems sde*) can subtly linger on affirming "all appearances are the play of mind" (*sems*), whereas *Menngagde* (*man ngag sde*) cuts straight past *sems* into unconditioned *rigpa* (*ka dag* + *lhun grub*) through Trekchö and Tögal.',
    teachingTakeaway:
      'Semde still uses "mind" (*sems*) as its contemplative doorway; Menngagde cuts cleanly past *sems* into naked *rigpa*!',
    distractorAnalysis: {
      1: {
        trapName: 'Vehicle/School Mismatch',
        whyTempting: 'None.',
        refutation: 'Both are subdivisions of Nyingma Atiyoga (the 9th vehicle).',
      },
      2: {
        trapName: 'Inverted Practice',
        whyTempting: 'None.',
        refutation: 'Semde includes rich contemplative meditations (*rdo rje’i zampa*, four yogas), and Menngagde is pure direct pith instruction.',
      },
      3: {
        trapName: 'Sakya Swap',
        whyTempting: 'None.',
        refutation: 'Strictly Nyingma Dzogchen classifications.',
      },
    },
  },
  {
    id: 'ts-q249',
    number: 249,
    tier: 'Intermediate',
    subfield: 'nyingma-dzogchen-mipham',
    topic: 'Longchenpa’s Sgyu ma ngal gso (Illusion-Like Rest)',
    sourceAnchor: 'Longchenpa, Ngal so skor gsum (Sgyu ma ngal gso)',
    stem: 'In *Finding Comfort and Ease in Enchantment/Illusion* (*Sgyu ma ngal gso*—the third volume of Longchenpa’s Trilogy of Rest), what pedagogical role do the classical Eight Similes of Illusion (dream, mirage, echo, optical illusion, rainbow, reflection, phantom city, magical apparition) play?',
    options: [
      'They train the practitioner’s post-meditation perception to experience everyday sights, sounds, and emotions as vivid yet ungraspable magical displays of the Ground—preventing reification without turning life cold or nihilistic',
      'They prove that compassionate bodhisattvas should ignore starving beggars because suffering is unreal',
      'They demonstrate that physical rocks are permanently solid',
      'They are stage-magician tricks taught for monastery fundraising',
    ],
    correctIndex: 0,
    correctExplanation:
      'Longchenpa’s *Sgyu ma ngal gso* uses the Eight Similes of Illusion to bridge deep Dzogchen equipoise with daily waking life: appearances keep all their vivid colors (avoiding nihilism) while losing all heavy ontological solidity (avoiding attachment).',
    teachingTakeaway:
      'Trilogy of Rest: (1) *Sems nyid* (Mind-nature foundation), (2) *Bsam gtan* (Meditation calm/insight), (3) *Sgyu ma* (Illusion-like post-meditation integration).',
    distractorAnalysis: {
      1: {
        trapName: 'Moral Callousness Fallacy',
        whyTempting: '"Illusion" sounds dismissive of pain.',
        refutation: 'Longchenpa repeatedly teaches that seeing beings’ dreamlike suffering inspires *greater* effortless compassion.',
      },
      2: {
        trapName: 'Realist Opposite',
        whyTempting: 'None.',
        refutation: 'Illusion similes directly refute solidity.',
      },
      3: {
        trapName: 'Literal Magic Foil',
        whyTempting: '"Magical apparition" appears in the list.',
        refutation: 'Classical Mahāyāna epistemological similes, not entertainment.',
      },
    },
  },
  {
    id: 'ts-q250',
    number: 250,
    tier: 'Expert',
    subfield: 'nyingma-dzogchen-mipham',
    topic: 'Grand Tibetan Synthesis: Comparing All Four Models of Ultimate Truth',
    sourceAnchor: 'Tsongkhapa, Legs bshad snying po; Gorampa, Lta ba’i shan ’byed; Dolpopa, Ri chos; Ju Mipham, Nges shes sgron me',
    stem: 'Which comparative summary most accurately maps the four major Tibetan philosophical positions on ultimate truth (*paramārthasatya*) across Gelug, Sakya (Gorampa), Jonang (Dolpopa), and Nyingma (Longchenpa/Mipham)?',
    options: [
      'Gelug: strict non-affirming negation (med dgag) of true establishment; Sakya (Gorampa): non-conceptual spros bral beyond all four extremes including med dgag; Jonang (Dolpopa): unconditioned permanent Dharmadhātu empty only of relative stains (gzhan stong); Nyingma (Longchenpa/Mipham): med dgag as provisional ladder into non-dual ka dag + lhun grub rigpa',
      'Gelug: permanent Dharmadhātu; Sakya: med dgag only; Jonang: universal nihilism; Nyingma: Phya pa’s realist universals',
      'All four schools hold identical doctrines and disagree only over monastic hat colors (yellow vs. red)',
      'Gelug, Sakya, and Nyingma reject Madhyamaka completely, leaving Jonang as Tibet’s sole Madhyamaka school',
    ],
    correctIndex: 0,
    correctExplanation:
      'This four-way synthesis crystallizes a millennium of Tibetan scholasticism: Gelug’s analytical *med dgag*, Gorampa’s Rangtong *spros bral*, Dolpopa’s affirmative *gzhan stong*, and Longchenpa–Mipham’s coalescent *ka dag / lhun grub rigpa* (honoring *med dgag* provisionally on the path).',
    teachingTakeaway:
      'Hold this four-column map in mind as the master key to all of Suite 17: *Med dgag* (Gelug) vs. *Spros bral* (Sakya) vs. *Gzhan stong* (Jonang) vs. *Ka dag–Lhun grub Rigpa* (Nyingma/Mipham).',
    distractorAnalysis: {
      1: {
        trapName: 'Four-Way Permutation Error',
        whyTempting: 'Uses all the right technical terms in scrambled pairs.',
        refutation: 'Completely scrambles Gelug, Sakya, Jonang, and Nyingma positions.',
      },
      2: {
        trapName: 'Hat-Color Trivialization',
        whyTempting: 'Popular travel books reduce Tibetan sects to Yellow Hats vs. Red Hats.',
        refutation: 'Behind institutional robes lie centuries of world-class philosophical disagreement on negation, epistemology, and ultimate truth.',
      },
      3: {
        trapName: 'Madhyamaka Inversion',
        whyTempting: 'Jonang calls itself "Great Madhyamaka."',
        refutation: 'Gelug, Sakya, Kagyu, and Nyingma all fiercely identify with Nāgārjunian Madhyamaka.',
      },
    },
  },
];
