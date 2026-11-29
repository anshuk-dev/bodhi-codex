import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Academic Coexistence Before Sectarian Exclusivity',
    subfield: 'nara-heian-scholasticism',
    mechanics:
      'In Nara Japan, doctrinal schools (Hossō, Sanron, Kegon, Kusha, Jōjitsu, Ritsu) operated as overlapping intellectual disciplines inside shared monasteries rather than rival parish churches.',
    canonicalExamples: ['Kengaku multi-school training at Tōdai-ji and Daian-ji', 'Gyōnen’s Hasshū kōyō'],
    recognitionCue: 'Look for monks holding expertise across Abhidharma, Madhyamaka, and Yogācāra simultaneously.',
    teachingHook: 'Ask students how modern universities separate Philosophy, Classics, and Physics without forcing citizens to pick one church.',
    linkedConceptIds: ['nara-six-schools-taxonomy', 'kegon-kusha-jojitsu-ritsu-lineage'],
  },
  {
    name: 'Metaphysics Driving Institutional Rebellion',
    subfield: 'nara-heian-scholasticism',
    mechanics:
      'In Japan, abstract soteriological disputes regularly triggered concrete institutional ruptures over ordination platforms, temple autonomy, and state patronage.',
    canonicalExamples: ['Saichō’s Ekayāna universalism → Daijō Kaidan on Mt. Hiei', 'Hōnen/Shinran’s tariki → lay marriage and hisō hizoku'],
    recognitionCue: 'Whenever a Japanese thinker redefines Buddha-nature or precepts, watch how ordination and monastic hierarchy immediately reorganize.',
    teachingHook: 'Show that Kenkairon is both a philosophy paper and an institutional Declaration of Independence.',
    linkedConceptIds: ['saicho-ekayana-precepts', 'saicho-bonmo-mahayana-precepts'],
  },
  {
    name: 'Defensive Absorption of Rival Technologies (Taimitsu)',
    subfield: 'nara-heian-scholasticism',
    mechanics:
      'Tendai preserved institutional primacy by absorbing Kūkai’s esoteric ritual arsenal while insisting Lotus Ekayāna principle remained equal or supreme.',
    canonicalExamples: ['Ennin & Enchin importing Tang mikkyō', 'Annen’s enmitsu itchi formula'],
    recognitionCue: 'Watch for the formula "identical in ultimate principle (ri), distinct or superior in ritual praxis (ji)."',
    teachingHook: 'Compare Taimitsu to an established platform adopting a disruptive startup’s core engine.',
    linkedConceptIds: ['taimitsu-ennin-enchin-annen', 'benkenmitsu-exoteric-esoteric'],
  },
  {
    name: 'Cosmic Semiotics Replacing Linguistic Skepticism',
    subfield: 'kukai-shingon',
    mechanics:
      'Instead of treating words and sensory signs as inherently delusive obstacles to silent suchness, Shingon treats vibration, script, and form as Dharmakāya’s direct self-expression.',
    canonicalExamples: ['Kūkai’s Hosshin Seppō', 'Shōji jissōgi (Sound–Word–Reality)', 'Unjigi & Ajikan'],
    recognitionCue: 'Contrast "beyond all words and letters" (exoteric/Zen rhetoric) with "every element and syllable preaches reality."',
    teachingHook: 'Ask: "Does reality only whisper in silence, or can matter and music themselves be ultimate truth?"',
    linkedConceptIds: ['kukai-hosshin-seppo', 'ryokai-mandala-shoji-jisso'],
  },
  {
    name: 'Embodied Resonance Over Multi-Kalpa Gradualism',
    subfield: 'kukai-shingon',
    mechanics:
      'By collapsing the ontological gulf between Buddha’s elements and practitioner’s body, ritual alignment produces immediate awakening rather than linear aeons of merit accumulation.',
    canonicalExamples: ['Kūkai’s Sokushin jōbutsugi', 'Three Mysteries kaji ("sunlight + clear water")'],
    recognitionCue: 'Look for elemental non-duality (rokudai) paired with synchronous body-speech-mind technology (sanmitsu).',
    teachingHook: 'Contrast linear stair-climbing (three kalpas) with harmonic resonance (two tuning forks).',
    linkedConceptIds: ['kukai-sokushin-jobutsu', 'rokudai-six-great-elements', 'sanmitsu-kaji-empowerment'],
  },
  {
    name: 'Extension of Buddha-Nature to Insentient Nature',
    subfield: 'hongaku-paradigm',
    mechanics:
      'Japanese thinkers pushed Ekayāna and non-duality past sentient psychology into ecology: mountains, rivers, grasses, and trees participate directly in Buddhahood.',
    canonicalExamples: ['Annen’s sōmoku jōbutsu', 'Medieval Tendai hongaku treatises', 'Dōgen’s Mountains and Waters Sūtra'],
    recognitionCue: 'Watch for eshō funi (non-duality of subject and environment) justifying plant or stone Buddhahood.',
    teachingHook: 'Trace how this doctrinal move shaped Noh drama, rock gardens, and waka poetry.',
    linkedConceptIds: ['somoku-jobutsu-plants-buddhahood', 'shiso-jisso-phenomena-as-reality'],
  },
  {
    name: 'Primacy of Concrete Particulars (Ji) Over Abstract Principle (Ri)',
    subfield: 'hongaku-paradigm',
    mechanics:
      'Medieval Japanese Buddhism systematically elevated empirical sensory particularity above disembodied metaphysical essences.',
    canonicalExamples: ['Medieval Tendai shihō jissō ("phenomena ARE reality")', 'Kūkai’s Four Mandalas', 'Nishitani’s fire-is-fire on Śūnyatā'],
    recognitionCue: 'Look for affirmations that "ordinary colors, sounds, and seasonal blossoms are themselves ultimate truth."',
    teachingHook: 'Show the deep continuity from medieval ji-primacy to Zen aesthetics and Kyoto phenomenology.',
    linkedConceptIds: ['shiso-jisso-phenomena-as-reality', 'nishitani-circuminsessional-egoteki-sonyu'],
  },
  {
    name: 'Secrecy as Hermeneutic Shield and Political Capital',
    subfield: 'hongaku-paradigm',
    mechanics:
      'Radical non-dual claims ("delusions are already enlightenment") were transmitted in esotericized oral kuden chains to prevent antinomian abuse while cementing lineage prestige.',
    canonicalExamples: ['Eshin-ryū and Danna-ryū kirigami', 'Retro-attributions to Saichō and Genshin'],
    recognitionCue: 'Watch for anonymous medieval compilations citing archaic patriarchs to authorize startlingly immanent slogans.',
    teachingHook: 'Distinguish genuine philosophical caution ("don’t weaponize non-duality") from institutional gatekeeping.',
    linkedConceptIds: ['kuden-oral-transmission-tendai', 'hongaku-antinomian-crisis'],
  },
  {
    name: 'Soteriological Inversion: Powerless Bonbu Closest to Grace',
    subfield: 'kamakura-reformation',
    mechanics:
      'Once Mappō shatters trust in human moral heroism, admitting total spiritual bankruptcy becomes the exact posture that opens the door to Amida’s Vow.',
    canonicalExamples: ['Shinran’s Gutoku ("stubble-haired fool")', 'Tannishō §3 Akunin Shōki', 'Nishida’s Gyaku Taiō'],
    recognitionCue: 'Any reversal where moral self-confidence blocks liberation while confessed helplessness receives it.',
    teachingHook: 'Connect Tannishō §3 directly to Nishida’s 1945 "inverse correspondence" and Tanabe’s postwar Metanoetics.',
    linkedConceptIds: ['shinran-akunin-shoki', 'gyaku-taio-inverse-correspondence', 'tanabe-shinran-tariki-philosophy'],
  },
  {
    name: 'Deconstruction of Subtle Self-Power (Hakarai)',
    subfield: 'kamakura-reformation',
    mechanics:
      'Even after abandoning monastic austerities, ego-calculation tries to sneak back in—through counting prayers, engineering deathbed clarity, or weaponizing sin.',
    canonicalExamples: ['Shinran’s critique of recited-nenbutsu tallying', 'Rejection of raikō deathbed anxiety', 'Refutation of zōaku muge'],
    recognitionCue: 'Watch for Shinran diagnosing "religious effort" as disguised egoic bargaining (hakarai).',
    teachingHook: 'Ask students: "How can saying thank-you turn back into trying to buy a ticket?"',
    linkedConceptIds: ['shinran-shinjin-tariki', 'shinran-jinen-honi-eko'],
  },
  {
    name: 'Public Prophecy & Sūtra-Embodied Martyrdom',
    subfield: 'kamakura-reformation',
    mechanics:
      'Nichiren welded cosmological Tiantai theory directly to geopolitical critique, reading persecution as bodily verification (shikidoku) of the Lotus Sūtra’s truth.',
    canonicalExamples: ['Risshō Ankokuron (1260)', 'Tatsunokuchi & Sado exiles as shikidoku'],
    recognitionCue: 'Look for political disasters interpreted through national Dharma-slander (hōbō) and prophetic courage.',
    teachingHook: 'Show how Nichiren reads the Lotus Sūtra not with quiet ink, but "with his own scarred body."',
    linkedConceptIds: ['nichiren-rissho-ankoku-shakubuku', 'nichiren-ichinen-sanzen-honzon'],
  },
  {
    name: 'Inverting Subject–Object Epistemology via Enveloping Horizons',
    subfield: 'nishida-basho',
    mechanics:
      'Instead of starting with an isolated Cartesian mind confronting external objects, Nishida grounds both poles in an initially undivided field (Pure Experience → Basho).',
    canonicalExamples: ['Zen no kenkyū (1911)', 'Basho (1926)', 'Predicative logic vs. Aristotle'],
    recognitionCue: 'Whenever a philosopher shifts from "What entity underlies properties?" to "What open horizon lets subjects and objects appear?"',
    teachingHook: 'Use the visual field analogy: you see objects inside vision, never vision as an object.',
    linkedConceptIds: ['nishida-pure-experience-basho', 'nishida-predicate-logic-hypokeimenon', 'three-basho-hierarchy'],
  },
  {
    name: 'Soku-Hi Logic ("Is and Is-Not") in Modern Ontology',
    subfield: 'nishida-basho',
    mechanics:
      'Inspired by D.T. Suzuki and the Diamond Sūtra, Nishida formalizes living identity not as static A = A, but as dynamic mutual negation (A is A precisely because A is not-A).',
    canonicalExamples: ['Zettai mujunteki jiko dōitsu', 'One and Many in historical world', 'Immanent transcendence'],
    recognitionCue: 'Look for paradoxical pairings ("immanent yet transcendent," "individual yet universal") mediated by self-negation.',
    teachingHook: 'Contrast static formal logic (A = A) with living relational identity where things become themselves by giving way.',
    linkedConceptIds: ['nishida-zettai-mu-contradictory-identity', 'gyaku-taio-inverse-correspondence'],
  },
  {
    name: 'Dialectical Crisis: Philosophy Reborn at Reason’s Limit',
    subfield: 'tanabe-metanoetics',
    mechanics:
      'Tanabe turns Kantian antinomies and historical guilt into an engine of transformation: philosophy achieves authenticity only when autonomous reason confesses impotence.',
    canonicalExamples: ['Tanabe’s Zangedō toshite no tetsugaku (1946)', 'Critique of Hegelian rationalist closure'],
    recognitionCue: 'Watch for the triad: autonomous reason (jiriki) → self-shattering crisis → Other-Power mediation (tariki).',
    teachingHook: 'Contrast Kant (reason stops politely at antinomies) with Tanabe (reason breaks through antinomies via repentance).',
    linkedConceptIds: ['tanabe-zangedo-metanoetics', 'tanabe-zettai-baikai-mediation'],
  },
  {
    name: 'Passing Through Nihilism Rather Than Retreating Around It',
    subfield: 'nishitani-kyoto-dialogue',
    mechanics:
      'Nishitani refuses nostalgic pre-modern dogma; he affirms scientific and existential nihilism as a necessary Great Doubt dismantling naive illusions before breaking into Śūnyatā.',
    canonicalExamples: ['Nihirizumu (1949)', 'Consciousness → Nihility → Śūnyatā in Religion and Nothingness'],
    recognitionCue: 'Look for Nietzsche/Sartre praised as partial allies against shallow optimism, yet surpassed on the field of Śūnyatā.',
    teachingHook: 'The only way out of modern nihilism is *forward* through the Great Doubt, not backward to medieval certainty.',
    linkedConceptIds: ['nishitani-nihility-vs-sunyata', 'nishitani-great-doubt-ego-breakdown', 'nishitani-nietzsche-heidegger-dialogue'],
  },
  {
    name: 'The Recurring Anti-Substantialist Audit (Critical Buddhism)',
    subfield: 'nishitani-kyoto-dialogue',
    mechanics:
      'Every non-dual Buddhist synthesis—whether medieval hongaku or modern Kyoto basho—faces periodic diagnostic audits asking whether "ground/field" language smuggles in static dhātu-vāda and pacifies social critique.',
    canonicalExamples: ['Hakamaya’s Hihan Bukkyō', 'Matsumoto’s Engi to kū', 'Debates over wartime Kyoto rhetoric'],
    recognitionCue: 'Look for the twin accusations: metaphysical essentialism (dhātu-vāda) + ethical/political quietism.',
    teachingHook: 'Teach Critical Buddhism as an indispensable internal immune system keeping Mahāyāna non-duality honest.',
    linkedConceptIds: ['critical-buddhism-dhatuvada-critique', 'kyoto-school-political-controversy', 'hongaku-antinomian-crisis'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'yogacara-cittamatra',
    targetSuiteTitle: 'Yogācāra, Vijñaptimātra & Eight Consciousnesses',
    bridgeConcept: 'Five Gotras, Bīja Seeds & Ālayavijñāna',
    structuralParallel:
      'Nara’s Hossō school (transmitted via Xuanzang/Kuiji through Dōshō) preserved classical Dharmapāla Yogācāra seed theory and Five Gotra distinctions in Japan.',
    keyContrast:
      'Whereas Indian/Chinese Xuanzang Yogācāra largely defended permanent icchantikas lacking pure seeds, Saichō’s Ekayāna victory marginalized Five-Gotra exclusivity in Japanese Buddhism.',
    teachingBridge:
      'Trace Dharmapāla → Xuanzang → Dōshō → Tokuitsu vs. Saichō to see Indian Yogācāra debating Lotus universalism on Japanese soil.',
  },
  {
    targetSuiteId: 'nagarjuna-madhyamaka',
    targetSuiteTitle: 'Nāgārjuna & The Madhyamaka Dialectic',
    bridgeConcept: 'Śūnyatā vs. Substantial Locus & Nihilism',
    structuralParallel:
      'Sanron carried Nāgārjuna’s Eightfold Negation into Nara; centuries later, Nishida, Tanabe, and Nishitani explicitly invoked Nāgārjuna to distinguish Absolute Nothingness from nihilism and substantialism.',
    keyContrast:
      'Critical Buddhists (Matsumoto/Hakamaya) invoke Nāgārjuna’s pratītyasamutpāda *against* Kyoto basho, turning Madhyamaka into a litmus test dividing authentic emptiness from topical monism.',
    teachingBridge:
      'Ask whether Nāgārjuna’s Mūlamadhyamakakārikā 24.18 supports Nishitani’s "field of Śūnyatā" or Matsumoto’s anti-dhātu-vāda critique.',
  },
  {
    targetSuiteId: 'tathagatagarbha-synthesis',
    targetSuiteTitle: 'Tathāgatagarbha & Yogācāra–Madhyamaka Synthesis',
    bridgeConcept: 'Awakening of Faith (Hongaku) & Buddha-Nature',
    structuralParallel:
      'Medieval Japanese hongaku, Kūkai’s innate awakening, and Shinran’s Dharmakāya-as-compassion all draw directly on Tathāgatagarbha and the Awakening of Faith’s hongaku/shikaku polarity.',
    keyContrast:
      'Japan pushed Tathāgatagarbha’s non-duality all the way to insentient grasses/trees (sōmoku jōbutsu) and raw phenomenal affirmation—triggering Critical Buddhism’s fierce counter-reformation.',
    teachingBridge:
      'Map the unbroken line from Ratnagotravibhāga → Awakening of Faith → Tendai Hongaku → Critical Buddhism.',
  },
  {
    targetSuiteId: 'chan-and-zen-philosophy',
    targetSuiteTitle: 'Chan, Seon & Zen Philosophy',
    bridgeConcept: 'Dōgen’s Hongaku Dilemma & Kyoto Zen Roots',
    structuralParallel:
      'Dōgen’s foundational Mount Hiei doubt ("if originally Buddha, why practice?") arose directly out of medieval Tendai hongaku, while Nishida’s Pure Experience and Nishitani’s Great Doubt draw deeply on Rinzai Zen practice.',
    keyContrast:
      'Whereas Dōgen resolved hongaku via seated shushō-ittō and Kyoto thinkers translated Zen into German Idealist phenomenology, Shinran turned away from Zen self-cultivation toward Pure Land tariki.',
    teachingBridge:
      'Put Dōgen, Shinran, Nishida, and Tanabe around one seminar table—all four wrestling with how to live non-duality without egoic pride.',
  },
  {
    targetSuiteId: 'prajnaparamita-mahayana',
    targetSuiteTitle: 'Prajñāpāramitā & Early Mahāyāna Sūtras',
    bridgeConcept: 'Diamond Sūtra Soku-Hi & Lotus Ekayāna',
    structuralParallel:
      'Saichō and Nichiren anchored Japanese Buddhism in the Lotus Sūtra’s Ekayāna and Eternal Śākyamuni, while Nishida built his mature contradictory self-identity explicitly on the Diamond Sūtra’s "A is not-A, therefore A" (soku-hi).',
    keyContrast:
      'Saichō and Nichiren prioritize the Lotus’s universal soteriology and historical cosmos, whereas Nishida and D.T. Suzuki extract formal paradoxical dialectics from Prajñāpāramitā.',
    teachingBridge:
      'Show how two early Mahāyāna sūtras—Lotus and Diamond—governed respectively medieval Japanese institutional reform and modern Kyoto logic.',
  },
  {
    targetSuiteId: 'pramana-epistemology',
    targetSuiteTitle: 'Buddhist Logic & Epistemology (Dignāga–Dharmakīrti)',
    bridgeConcept: 'Inmyō Debate & Language/Reality (Apoha vs. Shōji Jissō)',
    structuralParallel:
      'Nara’s Hossō tradition preserved East Asian Buddhist logic (inmyō, hetuvidyā via Xuanzang/Kuiji), while both Kūkai and Nishida confronted how concepts and words relate to pre-conceptual reality.',
    keyContrast:
      'Dignāga treats language as conventional conceptual exclusion (apoha) cut off from unique particulars, whereas Kūkai’s Shōji jissōgi sees primal sound and phoneme as non-dual with Dharmakāya.',
    teachingBridge:
      'Stage a dialogue between Dignāga’s apoha nominalism and Kūkai’s esoteric semiotic realism.',
  },
  {
    targetSuiteId: 'buddhist-modernism-reform',
    targetSuiteTitle: 'Buddhist Modernism, Colonialism & Revival',
    bridgeConcept: 'Meiji "New Buddhism," Zen Globalization & Postwar Critique',
    structuralParallel:
      'The Kyoto School arose inside Meiji–Taishō Japan’s confrontation with Western science, Kantian philosophy, and Christian hegemony—parallel to Dharmapala and Taixu’s modernizing syntheses.',
    keyContrast:
      'Unlike Theravāda rationalist modernism stripping out ritual and Pure Land faith, Kyoto thinkers (especially Tanabe and Nishida) preserved radical religious paradox and Shinran’s tariki alongside modern philosophy.',
    teachingBridge:
      'Examine how Meiji state persecution (haibutsu kishaku) paradoxically forced Japanese Buddhists to reinvent Buddhism as world philosophy.',
  },
  {
    targetSuiteId: 'engaged-buddhism-ecophilosophy',
    targetSuiteTitle: 'Engaged Buddhism, Political Liberation & Ecophilosophy',
    bridgeConcept: 'Sōmoku Jōbutsu Ecology & Prophetic Political Critique',
    structuralParallel:
      'Japanese Buddhism offers deep ecological resources (sōmoku jōbutsu, Nishitani’s non-anthropocentric Śūnyatā) alongside Nichiren’s Risshō Ankokuron linkage of Dharma and social justice.',
    keyContrast:
      'Critical Buddhism and postwar historians warn that uncritical cosmic harmony ("everything is already Buddha") historically pacified resistance to burakumin caste discrimination and wartime empire.',
    teachingBridge:
      'Compare Risshō Ankokuron’s prophetic engagement with Critical Buddhism’s demand for anti-discriminatory praxis.',
  },
  {
    targetSuiteId: 'neuroscience-secular-ai-now',
    targetSuiteTitle: 'Buddhism, Neuroscience, Secularism & AI',
    bridgeConcept: 'Pre-Reflective Pure Experience & Critique of Mechanistic Science',
    structuralParallel:
      'Nishida’s Pure Experience and acting intuition (kōiteki chokkan) anticipate contemporary 4E (embodied, embedded, enacted, extended) cognitive science rejecting Cartesian representationalism.',
    keyContrast:
      'Nishitani’s Religion and Nothingness directly warns that mechanistic scientific reductionism—when detached from Śūnyatā—reduces human subjectivity itself to manipulable objects and deepens existential nihility.',
    teachingBridge:
      'Bring Nishida’s acting intuition and Nishitani’s critique of scientistic nihility into modern AI and consciousness-studies debates.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-saicho-anti-precept',
    trapName: 'Confusing Saichō’s Anti-Vinaya Stance with Anti-Discipline',
    subfield: 'nara-heian-scholasticism',
    severity: 'Subtle',
    confusedPair: 'Rejecting 250 Hīnayāna Vinaya Rules vs. Rejecting Monastic Asceticism',
    whySmartLearnersFallForIt:
      'Because Saichō refused Tōdai-ji’s 250-precept Prātimokṣa, students assume he wanted relaxed monastic standards.',
    exactDistinction:
      'Saichō sought *stricter* twelve-year mountain monastic seclusion (Sange gakushōshiki) anchored exclusively in the Mahāyāna Brahmajāla Bodhisattva Precepts.',
    primarySourceDisproof: 'Saichō, Kenkairon (T2376) & Sange gakushōshiki.',
    quickDiagnosticTest: 'Did Saichō abolish monastic celibacy or twelve-year training? Quite the opposite—he mandated twelve unbroken years on Mt. Hiei.',
    argueToExposeIt:
      'Point out that Saichō accused Nara monks of relying on a lesser Vinaya while neglecting bodhisattva seriousness.',
  },
  {
    id: 'dist-taimitsu-pure-lotus',
    trapName: 'Assuming Heian Tendai Remained Purely Exoteric Lotus Study',
    subfield: 'nara-heian-scholasticism',
    severity: 'Classic',
    confusedPair: 'Tiantai Exoteric Theory vs. Esotericized Heian Tendai (Taimitsu)',
    whySmartLearnersFallForIt:
      'Textbooks label Tendai "the Lotus school" and Shingon "the Esoteric school," creating a false tidy binary.',
    exactDistinction:
      'From Ennin, Enchin, and Annen onward, Tendai developed a massive esoteric wing (Taimitsu) teaching enmitsu itchi (Lotus and Esotericism share one ultimate truth).',
    primarySourceDisproof: 'Annen, Shingonshū kyōjigi (T2396).',
    quickDiagnosticTest: 'Did Tendai monks perform fire rituals (goma), mudrās, and esoteric initiations? Yes, extensively.',
    argueToExposeIt:
      'Explain why medieval Mt. Hiei rituals often looked nearly indistinguishable from Tō-ji Shingon rituals to court patrons.',
  },
  {
    id: 'dist-kukai-shingon-tibetan',
    trapName: 'Projecting Later Indo-Tibetan Sexual Yogas onto Orthodox Shingon',
    subfield: 'kukai-shingon',
    severity: 'Subtle',
    confusedPair: 'Tang Yoga/Caryā Tantra (Shingon) vs. Anuttarayogatantra Completion Stage',
    whySmartLearnersFallForIt:
      'Lumping all "Vajrayāna" together makes students expect Hevajra/Guhyasamāja sexual tantra inside Kūkai’s Shingon.',
    exactDistinction:
      'Kūkai transmitted mid-Tang esotericism centered on Mahāvairocana and Vajraśekhara sūtras without later Indian yoginī sexual-channel yogas; deviant medieval Tachikawa-ryū was condemned by orthodox Shingon.',
    primarySourceDisproof: 'Kūkai, Shōrai mokuroku & Sokushin jōbutsugi; orthodox Shingon rejections of Tachikawa-ryū.',
    quickDiagnosticTest: 'Does Kūkai teach consort sexual yoga for Sokushin Jōbutsu? Never—he teaches celibate monastic sanmitsu.',
    argueToExposeIt:
      'Date Kūkai’s Chang’an visit (804–806) prior to the full institutional dominance of late-Indian yoginī tantras.',
  },
  {
    id: 'dist-kukai-silent-dharmakaya',
    trapName: 'Forgetting Hosshin Seppō in Shingon Metaphysics',
    subfield: 'kukai-shingon',
    severity: 'Classic',
    confusedPair: 'Exoteric Silent Dharmakāya vs. Shingon Preaching Dharmakāya',
    whySmartLearnersFallForIt:
      'General Mahāyāna philosophy repeatedly defines Dharmakāya as beyond speech and form.',
    exactDistinction:
      'Kūkai’s entire polemic in Benkenmitsu nikyōron hinges on asserting that the self-enjoyment Dharmakāya (Mahāvairocana) actively preaches the esoteric Dharma.',
    primarySourceDisproof: 'Kūkai, Benkenmitsu nikyōron (T2427).',
    quickDiagnosticTest: 'In Shingon, who preaches the Mahāvairocana Sūtra? Dharmakāya Mahāvairocana, not historical Śākyamuni.',
    argueToExposeIt:
      'Without hosshin seppō, Kūkai’s sharp barrier between exoteric and esoteric Buddhism collapses.',
  },
  {
    id: 'dist-kukai-linguistic-apoha',
    trapName: 'Conflating Kūkai’s Shōji Jissōgi with Dignāga’s Nominalism',
    subfield: 'kukai-shingon',
    severity: 'Lethal',
    confusedPair: 'Esoteric Non-Dual Semiotics vs. Pramāṇa Apoha Conventionalism',
    whySmartLearnersFallForIt:
      'Both Kūkai and Dignāga are sophisticated Buddhist philosophers of language.',
    exactDistinction:
      'Dignāga treats words as mental constructs operating by negative exclusion (apoha) disconnected from real particulars; Kūkai treats primal sound and pattern (shō/ji) as direct ontological articulations of Dharmakāya (jissō).',
    primarySourceDisproof: 'Kūkai, Shōji jissōgi (T2429).',
    quickDiagnosticTest: 'Can mantra directly embody ultimate reality for Dignāga? No. For Kūkai? Yes.',
    argueToExposeIt:
      'Cite Kūkai’s thesis that breath and Six-Element vibration produce signs inseparable from reality itself.',
  },
  {
    id: 'dist-somoku-shinto',
    trapName: 'Reducing Sōmoku Jōbutsu to Shinto Animism',
    subfield: 'hongaku-paradigm',
    severity: 'Subtle',
    confusedPair: 'Mahāyāna Dharmakāya Non-Duality vs. Kami Spirit Indwelling',
    whySmartLearnersFallForIt:
      'Japanese reverence for sacred trees and rocks evokes Shinto kami lore.',
    exactDistinction:
      'Sōmoku jōbutsu was argued via rigorous Tiantai/Huayan/Taimitsu metaphysics (Zhanran’s Jin’gangpi, eshō funi, Lotus Chapter 2, and Six Elements), not by placing invisible Shinto spirits inside trees.',
    primarySourceDisproof: 'Annen, Shingonshū kyōjigi; Zhanran, Jin’gangpi (T1932).',
    quickDiagnosticTest: 'Did Chinese Tiantai master Zhanran formulate insentient Buddha-nature arguments before Japanese medieval syncretism? Yes.',
    argueToExposeIt:
      'Show the Chinese Tiantai textual genealogy (Zhanran) behind Saichō and Annen’s plant-Buddhahood arguments.',
  },
  {
    id: 'dist-hongaku-easy-practice',
    trapName: 'Equating Hongaku Directly with Hōnen’s Easy Path',
    subfield: 'hongaku-paradigm',
    severity: 'Subtle',
    confusedPair: 'Innate Non-Dual Immanence vs. Mappō Rescue by Other-Power',
    whySmartLearnersFallForIt:
      'Both medieval hongaku and Pure Land seem to bypass slow 52-stage scholastic attainment.',
    exactDistinction:
      'Hongaku bypasses stages because every phenomenon is *already originally Buddha*; Hōnen/Shinran bypass stages because humans in Mappō are *utterly incapable sinners* rescued from outside by Amida’s Vow.',
    primarySourceDisproof: 'Tendai Hongakuron vs. Hōnen, Senchakushū & Shinran, Kyōgyōshinshū.',
    quickDiagnosticTest: 'Does Shinran think the deluded ego is already originally pure? No—he calls himself a blind, helpless bonbu.',
    argueToExposeIt:
      'Contrast "you are already Buddha" (hongaku) with "you are helplessly drowning, trust the lifeboat" (Pure Land).',
  },
  {
    id: 'dist-shinran-zoaku-muge',
    trapName: 'Misreading Akunin Shōki as Antinomian License (Zōaku Muge)',
    subfield: 'kamakura-reformation',
    severity: 'Classic',
    confusedPair: 'Soteriological Humility vs. Deliberate Moral Recklessness',
    whySmartLearnersFallForIt:
      '"How much more the evil person" sounds on first hearing like recommending sin.',
    exactDistinction:
      'Shinran exposes the spiritual pride of trusting one’s own moral goodness (jiriki); Tannishō §13 explicitly condemns using Amida’s Vow as an excuse to commit harm.',
    primarySourceDisproof: 'Yuien, Tannishō §3 & §13 (T2661).',
    quickDiagnosticTest: 'What analogy does Tannishō §13 use against zōaku muge? Taking poison because you own an antidote.',
    argueToExposeIt:
      'Always read Tannishō §3 together with §13 to show Shinran’s immediate ethical guardrail.',
  },
  {
    id: 'dist-shinran-honen-identical',
    trapName: 'Collapsing Shinran into Exact Doctrinal Identity with Hōnen',
    subfield: 'kamakura-reformation',
    severity: 'Subtle',
    confusedPair: 'Hōnen’s Repeated Vocal Nenbutsu vs. Shinran’s Gifted Shinjin',
    whySmartLearnersFallForIt:
      'Shinran revered Hōnen lifelong and claimed never to depart from his master’s true intent.',
    exactDistinction:
      'While Hōnen emphasized frequent vocal recitation (tanen) and deathbed focus, Shinran shifted the decisive cause to Amida-given shinjin (settling assurance now in shōjōju), turning vocal nenbutsu into pure gratitude.',
    primarySourceDisproof: 'Hōnen, Senchakushū vs. Shinran, Kyōgyōshinshū & Tannishō §1–2.',
    quickDiagnosticTest: 'In Shinran, does one attain settled assurance (shōjōju) at the deathbed or the instant shinjin arises? The instant shinjin arises.',
    argueToExposeIt:
      'Point to the historical disputes among Hōnen’s disciples (ichinen vs. tanen) that Shinran’s shinjin doctrine specifically resolved.',
  },
  {
    id: 'dist-shinran-jinen-shinto',
    trapName: 'Confusing Shinran’s Jinen Hōni with Romantic Nature-Worship',
    subfield: 'kamakura-reformation',
    severity: 'Subtle',
    confusedPair: 'Non-Calculation Before Amida’s Vow vs. Modern "Nature" (Shizen)',
    whySmartLearnersFallForIt:
      'Modern Japanese pronounces the exact same kanji (自然) as shizen ("physical nature / outdoors").',
    exactDistinction:
      'In Shinran’s Mattōshō, jinen hōni means "being made to become so by Amida’s Dharma-Vow without human calculation (hakarai)"—strictly soteriological, not pastoral environmentalism.',
    primarySourceDisproof: 'Shinran, Mattōshō Letter 5.',
    quickDiagnosticTest: 'Does Shinran define jinen as worshipping forests and rivers? No—he defines it via Amida’s Vow realizing supreme nirvāṇa.',
    argueToExposeIt:
      'Remind learners that shizen as "external biological nature" is largely a Meiji-era translation convention for Western "nature."',
  },
  {
    id: 'dist-nichiren-anti-lotus-text',
    trapName: 'Assuming Nichiren Rejected Lotus Philosophy for Mindless Chanting',
    subfield: 'kamakura-reformation',
    severity: 'Subtle',
    confusedPair: 'Daimoku Faith-Embodiment vs. Anti-Intellectual Chanting',
    whySmartLearnersFallForIt:
      'Replacing 28 chapters with chanting five characters sounds anti-scholastic.',
    exactDistinction:
      'Nichiren was deeply learned in Tiantai doctrine (ichinen sanzen, Threefold Truth, Honmon/Shakumon); he distilled that system into the Gohonzon and daimoku specifically as pedagogical medicine for Mappō.',
    primarySourceDisproof: 'Nichiren, Kanjin no honzon shō (T2692) & Kaimoku shō.',
    quickDiagnosticTest: 'Did Nichiren abandon Tiantai ichinen sanzen? Never—he explicitly built the Gohonzon around it.',
    argueToExposeIt:
      'Examine Kanjin no honzon shō’s dense Tiantai citations supporting daimoku and Gohonzon.',
  },
  {
    id: 'dist-nishida-pure-exp-empiricism',
    trapName: 'Equating Nishida’s Pure Experience with Lockean/Humean Empiricism',
    subfield: 'nishida-basho',
    severity: 'Lethal',
    confusedPair: 'Pre-Reflective Non-Dual Experience vs. Subject-Receiving Sense Impressions',
    whySmartLearnersFallForIt:
      'Both British empiricism and Zen no kenkyū talk about "immediate experience" prior to abstract concepts.',
    exactDistinction:
      'Locke/Hume presuppose an isolated inner subject receiving atomic sense-data from outside; Nishida’s junsui keiken precedes the subject–object division altogether.',
    primarySourceDisproof: 'Nishida, Zen no kenkyū (1911), Ch. 1.',
    quickDiagnosticTest: 'In Pure Experience, is there an "I" experiencing "a sound"? Not yet—subject and object crystallize only in later reflection.',
    argueToExposeIt:
      'Contrast William James’s radical empiricism + Zen non-duality with Locke’s tabula rasa inner theater.',
  },
  {
    id: 'dist-nishida-static-basho',
    trapName: 'Treating Basho as a Passive Physical Container or Platonic Form',
    subfield: 'nishida-basho',
    severity: 'Lethal',
    confusedPair: 'Self-Negating Predicate-Horizon vs. Spatial Box / Transcendent Universal',
    whySmartLearnersFallForIt:
      '"Place" evokes spatial boxes, and "predicate" evokes Platonic Ideas.',
    exactDistinction:
      'A physical container is itself a thing (Being) inside space, and Platonic Forms are static objects of intellect; Nishida’s Ultimate Basho is non-objectifiable Absolute Nothingness functioning solely by self-negating into historical action.',
    primarySourceDisproof: 'Nishida, Basho (1926) & 1945 Essay.',
    quickDiagnosticTest: 'Can the Basho of Absolute Nothingness be observed as a container beside things? Never.',
    argueToExposeIt:
      'Invoke Nishida’s later synthesis: basho operates as "acting intuition" and "contradictory self-identity," never as a static shelf.',
  },
  {
    id: 'dist-nishida-hegel-aufhebung',
    trapName: 'Collapsing Contradictory Self-Identity into Hegelian Aufhebung',
    subfield: 'nishida-basho',
    severity: 'Lethal',
    confusedPair: 'Nishida’s Soku-Hi Mutual Negation vs. Hegel’s Sublating Synthesis',
    whySmartLearnersFallForIt:
      'Both Nishida and Hegel use dialectical terminology about contradiction and unity.',
    exactDistinction:
      'Hegel resolves contradictions upward into a higher rational concept (Aufhebung within Absolute Spirit); Nishida keeps One and Many in irreducibly simultaneous mutual negation without any superior third concept swallowing them.',
    primarySourceDisproof: 'Nishida, Bashoteki ronri to shūkyōteki sekaikan (1945).',
    quickDiagnosticTest: 'Does Nishida dissolve contradictions into a rational third term? No—the contradiction remains the living form of identity itself.',
    argueToExposeIt:
      'Cite Nishida’s explicit critique of Hegel’s "being-centered" rationalist dialectic as still grounded in the grammatical subject rather than Absolute Nothingness.',
  },
  {
    id: 'dist-kyoto-monolith',
    trapName: 'Treating the Kyoto School as One Unified Doctrine',
    subfield: 'tanabe-metanoetics',
    severity: 'Classic',
    confusedPair: 'Monolithic "Kyoto Philosophy" vs. Nishida–Tanabe–Nishitani Internal Polemics',
    whySmartLearnersFallForIt:
      'Survey labels like "The Kyoto School" imply shared agreement on every thesis.',
    exactDistinction:
      'Tanabe fiercely attacked Nishida’s basho as Plotinian intuitionism for over two decades, proposing Shu no ronri and Zangedō specifically to replace Nishida’s immediacy with absolute mediation.',
    primarySourceDisproof: 'Tanabe, Zangedō toshite no tetsugaku (1946), Ch. 1.',
    quickDiagnosticTest: 'Did Tanabe endorse Nishida’s Logic of Basho? No—he rejected it as mystical intuitionism.',
    argueToExposeIt:
      'Show that internal philosophical friction between Nishida and Tanabe was the very lifeblood of the Kyoto School.',
  },
  {
    id: 'dist-tanabe-pure-state-fascism',
    trapName: 'Reducing Tanabe’s Entire Career to Wartime Nationalism',
    subfield: 'tanabe-metanoetics',
    severity: 'Subtle',
    confusedPair: 'Wartime Compromises of Shu no Ronri vs. Postwar Zangedō Repentance',
    whySmartLearnersFallForIt:
      'Justified disgust at wartime imperial rhetoric leads readers to skip Tanabe’s postwar work.',
    exactDistinction:
      'While Tanabe’s 1930s–40s essays dangerously compromised with the Japanese state, he uniquely turned his own failure into Philosophy as Metanoetics (1946)—a monumental philosophical confession and critique of jiriki hubris.',
    primarySourceDisproof: 'Tanabe, Zangedō toshite no tetsugaku (1946), Preface.',
    quickDiagnosticTest: 'Which major Kyoto thinker wrote an explicit book-length philosophical repentance in 1946? Tanabe Hajime.',
    argueToExposeIt:
      'Hold both facts together cleanly: real wartime compromise in Shu no ronri AND genuine philosophical reckoning in Zangedō.',
  },
  {
    id: 'dist-nishitani-sartre-identical',
    trapName: 'Equating Nishitani’s Śūnyatā with Sartrean Existential Nothingness',
    subfield: 'nishitani-kyoto-dialogue',
    severity: 'Lethal',
    confusedPair: 'Standpoint of Śūnyatā (Kū) vs. Sartrean Pour-Soi Nihility (Kūmu)',
    whySmartLearnersFallForIt:
      'Both Sartre’s Being and Nothingness and Nishitani’s Religion and Nothingness center on "nothingness" and freedom.',
    exactDistinction:
      'For Nishitani, Sartre’s pour-soi ("nothingness" opposing en-soi objects) remains trapped on the standpoint of *relative nihility* still clinging to an isolated ego; Śūnyatā empties that ego itself.',
    primarySourceDisproof: 'Nishitani, Shūkyō to wa nanika (1961), Ch. 1 & 3.',
    quickDiagnosticTest: 'Does Sartre overcome the isolated ego-subject in Nishitani’s diagnosis? No—Sartre absolutizes egoic freedom inside nihility.',
    argueToExposeIt:
      'Quote Nishitani’s verdict: Sartre’s nothingness is still "a wall of emptiness" enclosing the solitary ego.',
  },
  {
    id: 'dist-egoteki-sonyu-fusion',
    trapName: 'Misreading Egoteki Sōnyū as Boundaries Dissolving into Monistic Goo',
    subfield: 'nishitani-kyoto-dialogue',
    severity: 'Subtle',
    confusedPair: 'Non-Substantial Mutual Serving (Jitai) vs. Undifferentiated Fusion',
    whySmartLearnersFallForIt:
      'Words like "interpenetration" sound like differences melting away.',
    exactDistinction:
      'Nishitani insists that *only* on the field of Śūnyatā is fire truly fire and water truly water in their irreducible uniqueness (jitai)—precisely because neither clings to isolated self-substance.',
    primarySourceDisproof: 'Nishitani, Shūkyō to wa nanika (1961), Ch. 4 ("Fire does not burn fire").',
    quickDiagnosticTest: 'In Nishitani’s Śūnyatā, do distinct properties of fire and water disappear? No—they become maximally vivid.',
    argueToExposeIt:
      'Use his exact formula: precisely because fire has no substantial self-nature, it burns as genuine fire.',
  },
  {
    id: 'dist-critical-buddhism-anti-kyoto-only',
    trapName: 'Thinking Critical Buddhism Targeted Only Modern Kyoto Philosophers',
    subfield: 'nishitani-kyoto-dialogue',
    severity: 'Classic',
    confusedPair: 'Narrow Political Critique of Kyoto vs. Sweeping Attack on Tathāgatagarbha & Hongaku',
    whySmartLearnersFallForIt:
      'Western essays often highlight Hakamaya’s political criticisms of wartime Zen and Nishitani.',
    exactDistinction:
      'Matsumoto and Hakamaya aimed at the entire edifice of Tathāgatagarbha, Awakening of Faith, Vimalakīrti non-duality (for Hakamaya), medieval Tendai hongaku, and even parts of Dōgen—diagnosing dhātu-vāda across 1,500 years of Mahāyāna.',
    primarySourceDisproof: 'Matsumoto, Engi to kū (1989); Hakamaya, Hihan Bukkyō (1990).',
    quickDiagnosticTest: 'Did Critical Buddhism spare the Indian Ratnagotravibhāga and Awakening of Faith? No—those were primary targets.',
    argueToExposeIt:
      'Show the breadth of Hihan Bukkyō: it challenged the entire East Asian Buddha-nature consensus, not just Kyoto professors.',
  },
  {
    id: 'dist-dhatuvada-kyoto-uncontested',
    trapName: 'Assuming Critical Buddhism’s Dhātu-vāda Verdict Is Uncontested Fact',
    subfield: 'nishitani-kyoto-dialogue',
    severity: 'Subtle',
    confusedPair: 'Methodological Polemic vs. Settled Scholarly Consensus',
    whySmartLearnersFallForIt:
      'Its anti-authoritarian ethical critique is morally compelling and cleanly argued.',
    exactDistinction:
      'Numerous Buddhologists and Kyoto scholars reply that Matsumoto’s definition of dhātu-vāda misreads Tathāgatagarbha as substantialist ontology (ignoring śūnyatā qualifications) and overlooks how Nishida/Nishitani explicitly negate any underlying substance.',
    primarySourceDisproof: 'Pruning the Bodhi Tree (ed. Hubbard & Swanson, 1997)—essays by Sallie King, Dan Lusthaus, Jacqueline Stone, and Sueki Fumihiko.',
    quickDiagnosticTest: 'Does Kyoto scholarship concede that Zettai Mu is a substantial dhātu? Never—it insists Zettai Mu is pure self-negation.',
    argueToExposeIt:
      'Present both sides of the Pruning the Bodhi Tree volume fairly rather than crowning one side unilaterally.',
  },
];
