import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy.ts';

export const addedPrimarySources: string[] = [
  'Gyōnen (凝然), Hasshū kōyō (八宗綱要, Essentials of the Eight Traditions, 1268; T2604)',
  'Tokuitsu (徳一), Busshōshō fragments preserved in Saichō’s Shugo kokkaishō (T2362) & Hokke shūku (T2363)',
  'Annen (安然), Shingonshū kyōjigi (真言宗教時義; T2396) & Taizō kongō bodaishin gi ryaku mondō shō (T2397)',
  'Medieval Tendai Kuden texts: Kankō ruijū (漢光類聚) & Sanjūshika no kotogaki (三十四箇事書) in Tendai Hongakuron',
  'Kūkai (空海), Shōji jissōgi (声字実相義, Meaning of Sound, Word, and Reality; T2429) & Unjigi (吽字義; T2430)',
  'Shinran (親鸞), Mattōshō (末燈鈔, Lamp for the Latter Ages) & Jōdo monrui jushō (浄土文類聚鈔; T2649)',
  'Nishida Kitarō (西田幾多郎), Hataraku mono kara miru mono e (働くものから見るものへ, 1927, incl. Basho 1926)',
  'Tanabe Hajime (田辺元), Shu no ronri (種の論理, Logic of the Specific, 1934–1940 essays)',
  'Nishitani Keiji (西谷啓治), Nihirizumu (ニヒリズム, The Self-Overcoming of Nihilism, 1949)',
  'Hakamaya Noriaki (袴谷憲昭), Hihan Bukkyō (批判仏教, 1990) & Matsumoto Shirō (松本史朗), Engi to kū (1989)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'nara-heian-scholasticism',
    name: 'Nara & Heian Scholasticism (Six Nara Schools & Saichō)',
    summary:
      'Covers the Six Nara study traditions (Kusha, Jōjitsu, Ritsu, Hossō, Sanron, Kegon), Ganjin’s Vinaya transmission, Saichō’s Mount Hiei Tendai Ekayāna reform and Brahmajāla Bodhisattva Precepts, his multi-year debate with Tokuitsu, and the Taimitsu synthesis of Ennin, Enchin, and Annen.',
    coreTension:
      'Universal Ekayāna Buddha-nature (Saichō) vs. stratified Yogācāra five-gotra realism and permanent icchantikas (Tokuitsu); Vinaya institutional monopoly vs. Mahāyāna autonomy.',
    whyOftenOverlooked:
      'Survey courses jump straight to Kamakura Zen and Pure Land, missing how Saichō’s institutional rebellion and Nara scholasticism shaped every later Japanese category.',
  },
  {
    id: 'kukai-shingon',
    name: 'Kūkai & Shingon Esoteric Philosophy',
    summary:
      'Examines Kūkai’s systemization of Tang esoteric Buddhism into a comprehensive metaphysics of cosmic speech: Benkenmitsu nikyōron (exoteric vs. esoteric), Jūjūshinron (Ten Mind-States), Hosshin Seppō, Six Great Elements (rokudai), Three Mysteries (sanmitsu kaji), and Sokushin Jōbutsu.',
    coreTension:
      'Dharmakāya as silent/ineffable (exoteric) vs. Dharmakāya Mahāvairocana actively preaching through sensory form, sound, and ritual embodiment (mikkyō).',
    whyOftenOverlooked:
      'Shingon is frequently dismissed as "ritual magic" rather than engaged as one of East Asia’s most rigorous semiotics and non-dual materialist ontologies.',
  },
  {
    id: 'hongaku-paradigm',
    name: 'Hongaku (Original Enlightenment) Paradigm',
    summary:
      'Analyzes medieval Tendai’s radicalization of innate Buddhahood across oral transmission (kuden) collections: sōmoku jōbutsu (grasses and trees attain Buddhahood), shihō jissō (phenomena as ultimate reality), and the non-duality of delusion and awakening.',
    coreTension:
      'If ordinary mind and natural phenomena are already originally enlightened, what metaphysical status remains for gradual cultivation, moral discipline, and ethical critique?',
    whyOftenOverlooked:
      'Because many hongaku kuden treatises were hidden in temple archives until twentieth-century scholarship (Tamura Yoshirō, Jacqueline Stone), their role as the subterranean matrix of Kamakura Buddhism was long obscured.',
  },
  {
    id: 'kamakura-reformation',
    name: 'Kamakura Reformation: Hōnen, Shinran & Nichiren',
    summary:
      'Explores how Mappō (1052 CE) crisis catalyzed "single-practice" (senchaku) revolutions: Hōnen’s exclusive nenbutsu, Shinran’s shinjin as Amida’s transferred ekō, akunin shōki, and jinen hōni, alongside Nichiren’s prophetic Risshō Ankokuron, daimoku, and calligraphic Gohonzon.',
    coreTension:
      'Radical self-surrender to Other-Power (tariki) vs. moral accountability and antinomianism (zōaku muge); Pure Land exclusivity vs. Lotus exclusivism (shakubuku).',
    whyOftenOverlooked:
      'Western readers often reduce Shinran to "Japanese Lutheranism" and Nichiren to "intolerant nationalism," overlooking Shinran’s Mahāyāna non-dual ontology and Nichiren’s transformation of Tiantai ichinen sanzen.',
  },
  {
    id: 'nishida-basho',
    name: 'Nishida Kitarō & The Logic of Basho',
    summary:
      'Traces Nishida’s philosophical breakthrough from Pure Experience (junsui keiken) to the Logic of Place (basho), inverting Aristotelian subject-substance into predicate-horizon, distinguishing Relative vs. Absolute Nothingness (zettai mu), Acting Intuition, and Inverse Correspondence (gyaku taiō).',
    coreTension:
      'How can Absolute Nothingness ground concrete historical individuality and mutual negation (zettai mujunteki jiko dōitsu) without reifying into a Neo-Platonic One or Spinozist Substance?',
    whyOftenOverlooked:
      'Reading Nishida solely through "Zen experience" ignores his sustained technical confrontation with Kant, Aristotle, Hegel, and Husserl.',
  },
  {
    id: 'tanabe-metanoetics',
    name: 'Tanabe Hajime & Metanoetics',
    summary:
      'Follows Tanabe’s Logic of the Specific (shu no ronri), his relentless critique of Nishida’s basho as aesthetic intuitionism, and his postwar Philosophy as Metanoetics (zangedō)—reconstructing dialectic after the collapse of autonomous reason (jiriki) via Shinran’s tariki and absolute mediation.',
    coreTension:
      'Dialectical historical mediation and socio-political specificity (shu) vs. contemplative immediacy; how philosophy survives after recognizing its own intellectual and political complicity.',
    whyOftenOverlooked:
      'Tanabe is often overshadowed abroad by Nishida and D.T. Suzuki, despite delivering the sharpest internal critique within the Kyoto School.',
  },
  {
    id: 'nishitani-kyoto-dialogue',
    name: 'Nishitani Keiji & Contemporary Kyoto Dialogue',
    summary:
      'Covers Nishitani’s Religion and Nothingness—contrasting European nihilism (Nietzsche, Sartre, Heidegger) with Śūnyatā, the Great Doubt, and circuminsessional interpenetration (egoteki sōnyū)—plus the Kyoto School wartime controversies and Critical Buddhism’s (Hihan Bukkyō) dhātu-vāda challenge.',
    coreTension:
      'Does Kyoto School Śūnyatā genuinely overcome Western nihilism and substantialism, or does it covertly reproduce hongaku / dhātu-vāda essentialism and political quietism?',
    whyOftenOverlooked:
      'Post-1980s Critical Buddhism transformed how Japanese Buddhist philosophy is judged globally, bridging medieval hongaku debates directly into modern Kyoto metaphysics.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Nanto Rokushū',
    transliteration: '南都六宗',
    tradition: 'Nara Buddhism',
    meaning: 'The Six Nara Schools (Kusha, Jōjitsu, Ritsu, Hossō, Sanron, Kegon), functioning as academic doctrinal specializations within major state monasteries.',
    source: 'Gyōnen, Hasshū kōyō (T2604)',
    contrastTerm: 'Kamakura sectarian exclusivism',
    teachingCue: 'Think graduate departments in one university, not rival parish denominations.',
  },
  {
    term: 'Daijō Kaidan',
    transliteration: '大乗戒壇',
    tradition: 'Heian Tendai (Saichō)',
    meaning: 'Independent Mahāyāna ordination platform on Mount Hiei authorizing monastic ordination strictly via the Brahmajāla Bodhisattva Precepts.',
    source: 'Saichō, Kenkairon (T2376)',
    contrastTerm: 'Shōjō Vinaya platform at Tōdai-ji',
    teachingCue: 'Saichō’s institutional declaration of independence from Nara.',
  },
  {
    term: 'Enmitsu Itchi',
    transliteration: '円密一致',
    tradition: 'Taimitsu (Tendai Esotericism)',
    meaning: 'Thesis that the Perfect (Lotus Ekayāna) teaching and Esoteric (mikkyō) teaching are fundamentally identical in ultimate principle.',
    source: 'Ennin, Enchin, Annen (T2396)',
    contrastTerm: 'Kūkai’s Kenmitsu superiority ranking (mikkyō > Tendai)',
    teachingCue: 'Tendai’s strategic answer to Kūkai: we don’t have to rank the Lotus below Shingon.',
  },
  {
    term: 'Rokudai',
    transliteration: '六大',
    tradition: 'Shingon (Kūkai)',
    meaning: 'The Six Great Elements—earth, water, fire, wind, space, and consciousness—inseparably constituting both Mahāvairocana and sentient beings.',
    source: 'Kūkai, Sokushin jōbutsugi (T2428)',
    contrastTerm: 'Five material elements minus consciousness',
    teachingCue: 'Adding consciousness to the five physical elements bridges mind and matter inside one non-dual body.',
  },
  {
    term: 'Sanmitsu Kaji',
    transliteration: '三密加持',
    tradition: 'Shingon (Kūkai)',
    meaning: 'Mutual empowerment of the Buddha’s Three Mysteries (body, speech, mind) and the practitioner’s mudrā, mantra, and samādhi—sunlight meeting clear water.',
    source: 'Kūkai, Sokushin jōbutsugi (T2428)',
    contrastTerm: 'Purely unilateral grace or unaided self-effort',
    teachingCue: 'Ka = Buddha’s grace shining down; Ji = practitioner’s capacity holding it like water reflecting the sun.',
  },
  {
    term: 'Shōji Jissō',
    transliteration: '声字実相',
    tradition: 'Shingon (Kūkai)',
    meaning: 'Sound, sign/word, and ultimate reality are non-dual; every cosmic vibration expresses the Dharmakāya.',
    source: 'Kūkai, Shōji jissōgi (T2429)',
    contrastTerm: 'Language as arbitrary convention obscuring silent truth',
    teachingCue: 'For Kūkai, the cosmos speaks itself—language is ontological resonance, not mere illusion.',
  },
  {
    term: 'Honpushō',
    transliteration: '本不生',
    tradition: 'Shingon (Ajikan)',
    meaning: 'Originally unarisen: the fundamental emptiness-nature of all phenomena symbolized by the Sanskrit seed-syllable A.',
    source: 'Mahāvairocana Sūtra; Kūkai, Unjigi',
    contrastTerm: 'Substantial origination from a first cause',
    teachingCue: 'Every syllable begins with "A," and every dharma abides in original non-arising.',
  },
  {
    term: 'Sōmoku Jōbutsu',
    transliteration: '草木成仏',
    tradition: 'Tendai / Taimitsu / Hongaku',
    meaning: 'Grasses and trees attain Buddhahood: extension of universal Buddha-nature to insentient natural phenomena.',
    source: 'Annen, Shingonshū kyōjigi; Tendai Hongakuron',
    contrastTerm: 'Restricting Buddha-nature strictly to sentient animals/humans',
    teachingCue: 'Pushes Ekayāna beyond animal psychology into ecological non-duality.',
  },
  {
    term: 'Shihō Jissō',
    transliteration: '諸法実相',
    tradition: 'Tendai / Hongaku',
    meaning: 'All phenomena just as they appear are the true mark of reality (ultimate emptiness/suchness).',
    source: 'Lotus Sūtra Ch. 2; Medieval Tendai Kuden',
    contrastTerm: 'Two-world split between illusory surface and hidden essence',
    teachingCue: 'Don’t look behind the wave for the ocean; the wave itself is the true mark.',
  },
  {
    term: 'Mappō',
    transliteration: '末法',
    tradition: 'Kamakura Buddhism',
    meaning: 'The Latter Age of Dharma Decline (calculated in Japan as commencing 1052 CE), when teaching remains but practice and awakening collapse.',
    source: 'Daśabhūmika / Great Collection traditions; Hōnen, Senchakushū',
    contrastTerm: 'Shōbō (Age of True Dharma)',
    teachingCue: 'The historical emergency alarm that shattered aristocratic confidence in gradual monastic perfection.',
  },
  {
    term: 'Senju Nenbutsu',
    transliteration: '専修念仏',
    tradition: 'Jōdo-shū (Hōnen)',
    meaning: 'Exclusive practice of reciting Amida’s Name (Namu Amida Butsu), setting aside auxiliary monastic practices as ineffective in Mappō.',
    source: 'Hōnen, Senchakushū (T2608)',
    contrastTerm: 'Zōgyō (miscellaneous auxiliary practices)',
    teachingCue: 'Hōnen’s surgical simplification: one universal boat instead of fifty esoteric ladders.',
  },
  {
    term: 'Akunin Shōki',
    transliteration: '悪人正機',
    tradition: 'Jōdo Shinshū (Shinran)',
    meaning: 'The evil person (morally bankrupt bonbu) is the primary object of Amida’s Primal Vow, since they lack self-powered goodness to cling to.',
    source: 'Yuien, Tannishō §3 (T2661)',
    contrastTerm: 'Zōaku muge (deliberately committing evil because of grace)',
    teachingCue: 'Emergency medicine is designed first for the critically ill, yet never encourages self-poisoning.',
  },
  {
    term: 'Ōsō / Gensō Ekō',
    transliteration: '往相回向・還相回向',
    tradition: 'Jōdo Shinshū (Shinran)',
    meaning: 'Amida’s two-directional transference: going to the Pure Land (ōsō) and returning to saṃsāra as compassionate bodhisattva (gensō).',
    source: 'Shinran, Kyōgyōshinshū (T2646)',
    contrastTerm: 'Human beings transferring their own merit to Amida',
    teachingCue: 'Pure Land liberation circles back into suffering history—both directions powered by Amida.',
  },
  {
    term: 'Ichinen Sanzen',
    transliteration: '一念三千',
    tradition: 'Tendai / Nichiren',
    meaning: 'Three thousand realms immanent in a single thought-moment; concretized by Nichiren into the Gohonzon mandala and daimoku.',
    source: 'Zhiyi, Mohe zhiguan; Nichiren, Kanjin no honzon shō',
    contrastTerm: 'Fragmented compartmentalization of hell and Buddhahood',
    teachingCue: 'Every moment contains the whole cosmos—Nichiren maps it onto paper in the Gohonzon.',
  },
  {
    term: 'Shakubuku',
    transliteration: '折伏',
    tradition: 'Nichiren Buddhism',
    meaning: 'Forceful, uncompromising refutation of religious error when Dharma-slander dominates society.',
    source: 'Nichiren, Kaimoku shō & Risshō Ankokuron',
    contrastTerm: 'Shōju (摂受, gentle accommodation)',
    teachingCue: 'Truth-telling surgery when polite accommodation would allow spiritual poison to spread.',
  },
  {
    term: 'Junsui Keiken',
    transliteration: '純粋経験',
    tradition: 'Kyoto School (Nishida)',
    meaning: 'Pure Experience: direct pre-reflective awareness prior to splitting reality into knowing subject and known object.',
    source: 'Nishida, Zen no kenkyū (1911)',
    contrastTerm: 'Reflective subject–object dualism',
    teachingCue: 'The raw flash of music before you step back and say "I am listening to a cello."',
  },
  {
    term: 'Zettai Mujunteki Jiko Dōitsu',
    transliteration: '絶対矛盾的自己同一',
    tradition: 'Kyoto School (Nishida)',
    meaning: 'Absolutely Contradictory Self-Identity: dynamic unity in which One and Many, Immanence and Transcendence hold together solely via mutual negation.',
    source: 'Nishida, Bashoteki ronri to shūkyōteki sekaikan (1945)',
    contrastTerm: 'Static formal identity (A = A) or Hegelian sublation',
    teachingCue: 'Think Diamond Sūtra soku-hi ("A is not-A, therefore A") applied to living historical reality.',
  },
  {
    term: 'Gyaku Taiō',
    transliteration: '逆対応',
    tradition: 'Kyoto School (Nishida)',
    meaning: 'Inverse Correspondence: paradoxical encounter where the finite individual touches the Absolute through deepest self-negation rather than upward ascent.',
    source: 'Nishida, Bashoteki ronri to shūkyōteki sekaikan (1945)',
    contrastTerm: 'Mystical ladder of gradual self-perfection',
    teachingCue: 'Nishida’s philosophical translation of Shinran’s akunin shōki.',
  },
  {
    term: 'Zettai Baikai',
    transliteration: '絶対媒介',
    tradition: 'Kyoto School (Tanabe)',
    meaning: 'Absolute Mediation: Absolute Nothingness never appears immediately to intuition, operating exclusively by negating and mediating finite particulars.',
    source: 'Tanabe, Zangedō toshite no tetsugaku (1946)',
    contrastTerm: 'Direct mystical intuitionism',
    teachingCue: 'Tanabe’s weapon against Nishida: no shortcuts past historical and ethical mediation.',
  },
  {
    term: 'Egoteki Sōnyū',
    transliteration: '回互的相入',
    tradition: 'Kyoto School (Nishitani)',
    meaning: 'Circuminsessional Interpenetration: on the field of Śūnyatā, every thing stands simultaneously as center-master and self-emptying servant to all others.',
    source: 'Nishitani, Shūkyō to wa nanika (1961)',
    contrastTerm: 'Atomistic substance independence or monistic fusion',
    teachingCue: 'Fire stays fire and water stays water precisely because each empties itself to serve the cosmos.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // Nara & Heian Scholasticism (5 added -> 7 total)
  {
    id: 'hosso-sanron-kegon-doctrinal-debate',
    name: 'Hossō, Sanron & Kegon Doctrinal Triangulation',
    tier: 'Intermediate',
    subfield: 'nara-heian-scholasticism',
    definition:
      'The core Mahāyāna philosophical debates in Nara Japan among Hossō (Yogācāra consciousness-only), Sanron (Madhyamaka emptiness), and Kegon (Huayan unobstructed interpenetration).',
    intuitiveAnalogy:
      'Three lenses on reality: Sanron dissolves rigid objects into emptiness, Hossō maps the psychological projector creating them, and Kegon celebrates how every projected image reflects every other.',
    mechanism:
      'Hossō grounded phenomena in ālayavijñāna seeds and Three Natures while maintaining fixed gotra limits; Sanron deployed Nāgārjuna’s Eightfold Negation against any substantial mind-ground; Kegon harmonized both via Fazang’s shishi wuai (non-obstruction of phenomena and phenomena).',
    nuanceAndEdgeCases:
      'Sanron functioned as an intellectual corrective against Hossō reification, yet Hossō (Kōfuku-ji) remained institutionally dominant through Fujiwara patronage and later hosted crucial logic (inmyō) studies.',
    argueAndTeachPlaybook:
      'Show how Japanese philosophy began with rigorous Indian-Chinese epistemological clashes long before Zen or Pure Land.',
    linkedConceptIds: ['nara-six-schools-taxonomy', 'saicho-tokuitsu-gotra-debate'],
    linkedSuiteIds: ['yogacara-cittamatra', 'nagarjuna-madhyamaka', 'chinese-buddhist-schools'],
    primarySource: 'Gyōnen, Hasshū kōyō (T2604)',
    recallAnchor: 'Sanron empties, Hossō analyzes mind-seeds, Kegon interpenetrates.',
  },
  {
    id: 'saicho-tokuitsu-gotra-debate',
    name: 'The Saichō–Tokuitsu Ekayāna–Triyāna Controversy',
    tier: 'Expert',
    subfield: 'nara-heian-scholasticism',
    definition:
      'Japan’s landmark ninth-century doctrinal debate (815–821) between Tendai’s Saichō and Hossō’s Tokuitsu over whether the Lotus Sūtra’s One Vehicle (Ekayāna) or the Saṃdhinirmocana’s Three Vehicles (Triyāna / Pañcagotra) is definitive.',
    intuitiveAnalogy:
      'A debate over whether a university has one universal track where everyone can eventually earn a doctorate (Saichō) or permanent innate tracks where some students can never graduate (Tokuitsu).',
    mechanism:
      'Tokuitsu appealed to empirical moral differences and Yogācāra seed theory (bīja) to defend permanent icchantikas lacking pure outflow-free seeds; Saichō countered with the Lotus Sūtra’s parable of the burning house and universal Dharma-nature.',
    nuanceAndEdgeCases:
      'Both thinkers invoked Indian and Chinese śāstras rigorously; Saichō did not deny karmic diversity, but categorized the Five Gotras as provisional upāya while Tokuitsu treated Lotus Ekayāna as an inspiring motivational upāya.',
    argueAndTeachPlaybook:
      'Have students steelman Tokuitsu: how do you explain radical moral inertia without fixed dispositions? Then show Saichō’s response.',
    linkedConceptIds: ['saicho-ekayana-precepts', 'saicho-bonmo-mahayana-precepts'],
    linkedSuiteIds: ['yogacara-cittamatra', 'tathagatagarbha-synthesis'],
    primarySource: 'Saichō, Shugo kokkaishō (T2362) & Hokke shūku (T2363)',
    recallAnchor: 'Lotus Ekayāna universalism vs. Hossō five-gotra icchantika realism.',
  },
  {
    id: 'saicho-bonmo-mahayana-precepts',
    name: 'Brahmajāla Bodhisattva Precepts & Daijō Kaidan',
    tier: 'Advanced',
    subfield: 'nara-heian-scholasticism',
    definition:
      'Saichō’s replacement of the 250-precept Dharmaguptaka Prātimokṣa with the ten major and forty-eight minor Bodhisattva Precepts of the Brahmajāla Sūtra (Fanwang jing) as the sole monastic ordination.',
    intuitiveAnalogy:
      'Replacing a detailed legalistic municipal traffic code with an internal constitutional oath of universal compassion.',
    mechanism:
      'Traditionally East Asian Mahāyāna monks took the Hīnayāna Vinaya first and added Bodhisattva vows later. Saichō argued in Kenkairon that taking a "lesser" ordination contradicts the Lotus Ekayāna, securing Mount Hiei’s independent platform (granted posthumously in 822).',
    nuanceAndEdgeCases:
      'Because the Brahmajāla Precepts emphasize inner mental intention over external monastic administration, Saichō’s break inadvertently loosened institutional Vinaya enforcement in later centuries—indirectly enabling medieval married clergy and Kamakura precept debates.',
    argueAndTeachPlaybook:
      'Trace the unintended historical irony: Saichō sought *stricter* pure bodhisattva idealism, yet dropping the 250-precept Vinaya weakened monastic boundary maintenance centuries later.',
    linkedConceptIds: ['saicho-ekayana-precepts', 'saicho-tokuitsu-gotra-debate'],
    linkedSuiteIds: ['councils-and-canonization', 'chinese-buddhist-schools'],
    primarySource: 'Saichō, Kenkairon (T2376) & Sange gakushōshiki',
    recallAnchor: 'Sole Brahmajāla ordination freed Mt. Hiei—and reshaped Japanese monastic identity forever.',
  },
  {
    id: 'taimitsu-ennin-enchin-annen',
    name: 'Taimitsu Synthesis (Ennin, Enchin & Annen)',
    tier: 'Advanced',
    subfield: 'nara-heian-scholasticism',
    definition:
      'The ninth-century development of Tendai Esotericism (Taimitsu) by Ennin, Enchin, and Annen, integrating Tang Shingon ritual cosmology with Tiantai Lotus doctrine under the rubric enmitsu itchi.',
    intuitiveAnalogy:
      'Instead of letting a rival software company claim a monopoly on a revolutionary feature, integrating that engine directly into your own operating system.',
    mechanism:
      'Alarmed by Kūkai’s growing prestige and placement of Tendai below Shingon, Ennin and Enchin journeyed to Tang China for esoteric initiations; Annen later synthesized Tendai four-fold teachings with esotericism, declaring that Lotus and Esotericism share identical principle (ri) while esoteric ritual excels in practice (ji).',
    nuanceAndEdgeCases:
      'Annen pushed universal Buddhahood even further than Saichō, developing strong doctrinal arguments for sōmoku jōbutsu ("grasses and trees attain Buddhahood") that directly fed medieval hongaku.',
    argueAndTeachPlaybook:
      'Use Taimitsu to correct the common textbook myth that "Tendai = Lotus only, Shingon = Esoteric only." Heian Tendai was deeply esoteric.',
    linkedConceptIds: ['saicho-ekayana-precepts', 'somoku-jobutsu-plants-buddhahood', 'benkenmitsu-exoteric-esoteric'],
    linkedSuiteIds: ['vajrayana-tantra', 'chinese-buddhist-schools'],
    primarySource: 'Annen, Shingonshū kyōjigi (T2396) & Taizō kongō bodaishin gi (T2397)',
    recallAnchor: 'Ennin/Enchin/Annen fused Lotus theory with Shingon ritual: enmitsu itchi.',
  },
  {
    id: 'kegon-kusha-jojitsu-ritsu-lineage',
    name: 'Kusha, Jōjitsu & Ritsu Curricular Roles in Nara',
    tier: 'Basic',
    subfield: 'nara-heian-scholasticism',
    definition:
      'The specialized roles of the remaining Nara schools: Kusha (Vasubandhu’s Abhidharmakośa), Jōjitsu (Harivarman’s Satyasiddhi), and Ritsu (Ganjin’s Dharmaguptaka Vinaya) in structuring early Japanese monastic competence.',
    intuitiveAnalogy:
      'Anatomy textbooks (Kusha), critical transition grammar (Jōjitsu), and hospital licensing standards (Ritsu) underpinning advanced surgical specialties.',
    mechanism:
      'Ganjin (Jianzhen) arrived in 754 after repeated perilous voyages to establish Japan’s first orthodox Vinaya ordination platform at Tōdai-ji; meanwhile Kusha supplied dharma taxonomy (75 dharmas) and Jōjitsu bridged Abhidharma toward emptiness.',
    nuanceAndEdgeCases:
      'Even after Saichō broke Ritsu’s national monopoly, Ritsu revived strongly in Kamakura Japan through figures like Eison and Ninshō combining Vinaya discipline with social welfare.',
    argueAndTeachPlaybook:
      'Credit Ganjin’s Ritsu transmission as the bedrock that gave Japanese Buddhism canonical monastic legitimacy before Heian reforms.',
    linkedConceptIds: ['nara-six-schools-taxonomy', 'saicho-bonmo-mahayana-precepts'],
    linkedSuiteIds: ['sarvastivada-vaibhasika', 'councils-and-canonization'],
    primarySource: 'Gyōnen, Hasshū kōyō (T2604); Tōdaiwajō tōseiden',
    recallAnchor: 'Ganjin brought orthodox Vinaya; Kusha & Jōjitsu anchored foundational dharma analysis.',
  },

  // Kūkai & Shingon (5 added -> 7 total)
  {
    id: 'benkenmitsu-exoteric-esoteric',
    name: 'Benkenmitsu Nikyōron (Exoteric–Esoteric Hermeneutic)',
    tier: 'Intermediate',
    subfield: 'kukai-shingon',
    definition:
      'Kūkai’s foundational treatise establishing an absolute qualitative distinction between accommodated exoteric teachings (kengyō) and direct esoteric revelation (mikkyō).',
    intuitiveAnalogy:
      'The difference between reading an abridged tourist brochure written for foreigners and sitting inside the composer’s live rehearsal.',
    mechanism:
      'Whereas Tiantai and Huayan classified schools by gradual/sudden or provisional/ultimate within exoteric sūtras, Kūkai shifted the criterion to the *speaker* and *epistemic accessibility*: only mikkyō is the self-enjoyment Dharmakāya (jijuyū hosshin) speaking its unmediated reality.',
    nuanceAndEdgeCases:
      'Kūkai still ranked Huayan (Kegon) as the pinnacle of exoteric thought (just below Shingon) because its vision of unobstructed interpenetration comes closest—yet lacks embodied ritual practice (sanmitsu) and hosshin seppō.',
    argueAndTeachPlaybook:
      'Show students that Kūkai’s move isn’t anti-intellectual mysticism—it is a razor-sharp hermeneutic claim about *who speaks* ultimate truth.',
    linkedConceptIds: ['kukai-hosshin-seppo', 'kukai-jujushin-ten-mind-states'],
    linkedSuiteIds: ['chinese-buddhist-schools', 'vajrayana-tantra'],
    primarySource: 'Kūkai, Benkenmitsu nikyōron (T2427)',
    recallAnchor: 'Kengyō = accommodated Nirmāṇakāya medicine; Mikkyō = Dharmakāya speaking directly.',
  },
  {
    id: 'kukai-jujushin-ten-mind-states',
    name: 'Jūjūshinron (Ten Abiding Stages of Mind)',
    tier: 'Advanced',
    subfield: 'kukai-shingon',
    definition:
      'Kūkai’s monumental psychological and comparative taxonomy classifying all human worldviews and Buddhist schools into ten ascending developmental stages of consciousness.',
    intuitiveAnalogy:
      'A ten-story observatory where each floor reveals a wider horizon—Confucian ethics on floor 2, Yogācāra mind-only on floor 6, Kegon harmony on floor 9, and cosmic Shingon mandala on the roof.',
    mechanism:
      'Stages 1–3 cover worldly animal impulse, Confucian social virtue, and Daoist/Brahmanic longing for heaven; 4–5 cover Śrāvaka and Pratyekabuddha; 6–9 ascend through Hossō, Sanron, Tendai, and Kegon; Stage 10 (Himitsu shōgonshin) unveils the mandala cosmos.',
    nuanceAndEdgeCases:
      'Commissioned by Emperor Junna in 830 as part of an imperial survey of the Six Schools + Tendai/Shingon; Kūkai’s abbreviated poetic digest, Hizō hōyaku ("Precious Key to the Secret Treasury"), remains a literary masterpiece.',
    argueAndTeachPlaybook:
      'Compare Kūkai’s 10 stages with Hegel’s Phenomenology of Spirit as developmental maps of consciousness culminating in self-knowing reality.',
    linkedConceptIds: ['benkenmitsu-exoteric-esoteric', 'kukai-hosshin-seppo'],
    linkedSuiteIds: ['chinese-buddhist-schools', 'tibetan-scholasticism'],
    primarySource: 'Kūkai, Himitsu mandara jūjūshinron (T2425) & Hizō hōyaku (T2426)',
    recallAnchor: 'Ten mind-states absorb Confucianism, Hīnayāna, Hossō, Sanron, Tendai, and Kegon into Stage 10 Shingon.',
  },
  {
    id: 'rokudai-six-great-elements',
    name: 'Rokudai (Six Great Elements) & Non-Dual Cosmos',
    tier: 'Intermediate',
    subfield: 'kukai-shingon',
    definition:
      'Kūkai’s cosmological ontology in which six inseparable, all-pervading elements—earth, water, fire, wind, space, and consciousness—constitute the single body of Dharmakāya Mahāvairocana.',
    intuitiveAnalogy:
      'Ocean water and living awareness fused into one dynamic substance: matter is never dead stuff, and consciousness is never a disembodied ghost.',
    mechanism:
      'In Sokushin jōbutsugi’s opening verse ("The Six Great Elements are unobstructed and forever in yoga"), Kūkai dissolves Cartesian/dualistic boundaries between physical matter (rūpa) and mind (citta) by elevating consciousness (shiki) into a cosmic Great Element alongside the five physical elements.',
    nuanceAndEdgeCases:
      'Unlike Sāṃkhya or naive materialism, Shingon’s elements are emptiness-qualified (symbolized by the Sanskrit letter A, honpushō), functioning interdependently rather than as rigid eternal atoms.',
    argueAndTeachPlaybook:
      'Ask: "Why isn’t Shingon pantheistic materialism?" Because the 6th element is consciousness and all six are rooted in unarisen emptiness.',
    linkedConceptIds: ['kukai-sokushin-jobutsu', 'ryokai-mandala-shoji-jisso'],
    linkedSuiteIds: ['vajrayana-tantra', 'sarvastivada-vaibhasika'],
    primarySource: 'Kūkai, Sokushin jōbutsugi (T2428)',
    recallAnchor: 'Earth, water, fire, wind, space + consciousness = Mahāvairocana’s unobstructed body.',
  },
  {
    id: 'sanmitsu-kaji-empowerment',
    name: 'Sanmitsu Kaji (Three Mysteries & Mutual Empowerment)',
    tier: 'Intermediate',
    subfield: 'kukai-shingon',
    definition:
      'The contemplative-ritual engine of Shingon: aligning the practitioner’s body (mudrā), speech (mantra), and mind (samādhi) with the cosmic Three Mysteries of the Buddha through kaji (adhisthāna).',
    intuitiveAnalogy:
      'Like sunlight (ka, Buddha’s compassion shining onto us) reflected cleanly by still water (ji, practitioner’s receptive practice)—neither alone produces the shimmering reflection.',
    mechanism:
      'Kūkai glosses "ka" as the Buddha’s great compassion descending upon beings and "ji" as the mind of the practitioner holding and responding to it; thus sanmitsu kaji transcends the binary of jiriki (self-power) and tariki (other-power).',
    nuanceAndEdgeCases:
      'Even ordinary gestures, breath, and thoughts are latent Three Mysteries, yet intentional ritual discipline (kanjō initiation, deity yoga) is required to tune the practitioner into conscious non-duality.',
    argueAndTeachPlaybook:
      'Contrast Kūkai’s non-dual kaji ("sunlight + water") with Kamakura Pure Land’s sharp polarization of jiriki vs. tariki.',
    linkedConceptIds: ['kukai-sokushin-jobutsu', 'ryokai-mandala-shoji-jisso'],
    linkedSuiteIds: ['vajrayana-tantra', 'early-buddhist-praxis'],
    primarySource: 'Kūkai, Sokushin jōbutsugi (T2428)',
    recallAnchor: 'Mudrā + Mantra + Samādhi = Kaji resonance ("sunlight meeting clear water").',
  },
  {
    id: 'ryokai-mandala-shoji-jisso',
    name: 'Ryōkai Mandara & Shōji Jissōgi Semiotics',
    tier: 'Expert',
    subfield: 'kukai-shingon',
    definition:
      'Kūkai’s integration of visual mandala philosophy (non-duality of Womb Principle and Diamond Wisdom) with cosmic semiotics (Sound, Word, and Reality are non-dual).',
    intuitiveAnalogy:
      'The universe as a multidimensional living score: the Womb and Diamond Mandalas are its visual chord charts, while every sound and syllable is the music itself.',
    mechanism:
      'In Shōji jissōgi, Kūkai argues that vibration across the Six Elements yields sound (shō), differentiated patterns yield sign/script (ji), and those patterns constitute ultimate truth (jissō); paired with the Four Mandalas (Mahā, Samaya, Dharma, Karma), every form and sound in nature is an esoteric text.',
    nuanceAndEdgeCases:
      'Kūkai warns that deluded beings hear sounds only through clinging concepts, missing their jissō dimension—hence esoteric training decodes ordinary sensory experience rather than abandoning it.',
    argueAndTeachPlaybook:
      'Use Shōji jissōgi in seminars on philosophy of language to offer a Buddhist alternative to Dignāga’s apoha nominalism.',
    linkedConceptIds: ['kukai-hosshin-seppo', 'rokudai-six-great-elements'],
    linkedSuiteIds: ['pramana-epistemology', 'vajrayana-tantra'],
    primarySource: 'Kūkai, Shōji jissōgi (T2429) & Unjigi (T2430)',
    recallAnchor: 'Womb (Principle) + Diamond (Wisdom) + Sound/Sign = Cosmic Semiotics of Dharmakāya.',
  },

  // Hongaku Paradigm (5 added -> 6 total)
  {
    id: 'somoku-jobutsu-plants-buddhahood',
    name: 'Sōmoku Jōbutsu (Buddhahood of Grasses and Trees)',
    tier: 'Intermediate',
    subfield: 'hongaku-paradigm',
    definition:
      'The distinctively Japanese doctrinal expansion—rooted in Zhanran, Saichō, and Annen and perfected in medieval Tendai hongaku—that insentient plants, mountains, and stones possess Buddha-nature and attain awakening.',
    intuitiveAnalogy:
      'Recognizing that a forest is not mere dead lumber waiting for humans to appreciate it, but a fully participating congregation of the Dharma.',
    mechanism:
      'Whereas Chinese and Indian Buddhism generally restricted sentience (sattva) and bodhicitta to conscious beings, Taimitsu and hongaku thinkers argued from non-duality of mind and environment (eshō funi) and the Threefold Truth that insentient matter shares the same Dharmakāya reality—sometimes summarized in the five stages of plant life (sprouting, growing, flowering, fruiting, returning).',
    nuanceAndEdgeCases:
      'Debated intensely by Annen, Ryōgen, and later Dōgen ("walls, tiles, and pebbles") and Nichiren; Critical Buddhists later flagged it as blurring ethical agency.',
    argueAndTeachPlaybook:
      'Show its enduring legacy in Japanese gardens, Noh theater (e.g., Bashō, Saigyō-zakura), and modern ecophilosophy.',
    linkedConceptIds: ['hongaku-original-enlightenment', 'shiso-jisso-phenomena-as-reality', 'taimitsu-ennin-enchin-annen'],
    linkedSuiteIds: ['engaged-buddhism-ecophilosophy', 'tathagatagarbha-synthesis'],
    primarySource: 'Annen, Shingonshū kyōjigi; Tendai Hongakuron',
    recallAnchor: 'Insentient grasses and trees are already awakened expressions of Dharmakāya.',
  },
  {
    id: 'shiso-jisso-phenomena-as-reality',
    name: 'Shihō Jissō & Ji-Ri Non-Duality in Medieval Tendai',
    tier: 'Advanced',
    subfield: 'hongaku-paradigm',
    definition:
      'Medieval Tendai’s radicalization of Lotus Chapter 2 ("true aspect of all dharmas") and Huayan/Tiantai Principle–Phenomena (ri–ji) unity into the absolute primacy of concrete phenomenal particularity (ji).',
    intuitiveAnalogy:
      'Moving from "gold takes the shape of a bracelet" to "this very scratch on the bracelet IS the living majesty of gold."',
    mechanism:
      'Where classical Tiantai treated phenomena (ji) as empty and provisional expressions of Principle (ri), medieval hongaku texts elevated phenomena (ji) above abstract principle—claiming concrete sensory particulars are themselves uncreated ultimate truth.',
    nuanceAndEdgeCases:
      'Jacqueline Stone notes this "primacy of phenomena" (ji no shō) fostered deep reverence for poetry (waka as dhāraṇī) and everyday craft while paradoxically legitimizing traditional social hierarchies as "naturally awakened."',
    argueAndTeachPlaybook:
      'Trace how "phenomena = ultimate" fuels both artistic genius (Zeami, Bashō) and conservative political complacency.',
    linkedConceptIds: ['hongaku-original-enlightenment', 'somoku-jobutsu-plants-buddhahood', 'critical-buddhism-dhatuvada-critique'],
    linkedSuiteIds: ['chinese-buddhist-schools', 'tathagatagarbha-synthesis'],
    primarySource: 'Kankō ruijū; Sanjūshika no kotogaki',
    recallAnchor: 'Concrete phenomenal particularity (ji) is elevated above abstract principle (ri).',
  },
  {
    id: 'hongaku-shikaku-dialectic',
    name: 'Hongaku vs. Shikaku (Innate vs. Acquired Awakening)',
    tier: 'Advanced',
    subfield: 'hongaku-paradigm',
    definition:
      'The conceptual tension inherited from the Awakening of Faith (Dasheng qixin lun) between original enlightenment (hongaku) as timeless ontological ground and acquired enlightenment (shikaku) as temporal realization.',
    intuitiveAnalogy:
      'Having perfect eyesight buried under cataracts (hongaku) versus undergoing surgery to actually see colors clearly (shikaku).',
    mechanism:
      'The Awakening of Faith framed hongaku and shikaku in dynamic tension: only through cultivating shikaku does one realize they are identical with hongaku. Medieval Japanese hongaku texts collapsed that tension, declaring temporal practice merely an ornament or unnecessary detour.',
    nuanceAndEdgeCases:
      'Shinran, Dōgen, and Nichiren each navigated this dialectic differently: Dōgen fused them in practice-realization oneness (shushō-ittō); Shinran relocated hongaku into Amida’s Vow rather than human ego.',
    argueAndTeachPlaybook:
      'Use this dialectic as the master key uniting Kamakura’s apparently incompatible founders.',
    linkedConceptIds: ['hongaku-original-enlightenment', 'hongaku-antinomian-crisis', 'shinran-jinen-honi-eko'],
    linkedSuiteIds: ['tathagatagarbha-synthesis', 'chan-and-zen-philosophy'],
    primarySource: 'Dasheng qixin lun (T1666); Tendai Hongakuron',
    recallAnchor: 'Collapse the hongaku/shikaku gap → immediate affirmation + crisis of why practice matters.',
  },
  {
    id: 'kuden-oral-transmission-tendai',
    name: 'Medieval Tendai Kuden (Oral Transmission) & Kirigami',
    tier: 'Expert',
    subfield: 'hongaku-paradigm',
    definition:
      'The esotericized pedagogical system of medieval Mount Hiei (Eshin-ryū and Danna-ryū) transmitting hongaku teachings secretly from master to disciple via oral lectures and folded paper slips (kirigami).',
    intuitiveAnalogy:
      'Advanced surgical secrets handed down verbally in guild apprenticeships rather than published in introductory public textbooks.',
    mechanism:
      'Initiatory transmission conferred both epistemic authority (bypassing literal sūtra grading) and institutional legitimacy during fierce medieval competitions for aristocratic patronage and temple estates.',
    nuanceAndEdgeCases:
      'Many kuden texts were deliberately attributed retroactively to Saichō, Ennin, or Genshin to lend archaic prestige to twelfth- through fourteenth-century innovations—a pseudepigraphic history uncovered only by modern philology.',
    argueAndTeachPlaybook:
      'Teach students critical source skepticism: texts ascribed to Genshin in medieval archives often reflect later hongaku kuden shifts.',
    linkedConceptIds: ['hongaku-original-enlightenment', 'hongaku-antinomian-crisis'],
    linkedSuiteIds: ['councils-and-canonization'],
    primarySource: 'Nihon Shisō Taikei Vol. 9: Tendai Hongakuron',
    recallAnchor: 'Secret kuden transmission + retro-attribution to Saichō/Genshin = medieval Tendai hermeneutics.',
  },
  {
    id: 'hongaku-antinomian-crisis',
    name: 'Antinomian Crisis & Kamakura Reformation Trigger',
    tier: 'Expert',
    subfield: 'hongaku-paradigm',
    definition:
      'The moral and soteriological crisis generated when radicalized hongaku claims ("delusions are already wisdom," "one thought equals Buddhahood") weakened monastic discipline and provoked the Kamakura founders.',
    intuitiveAnalogy:
      'Telling medical students "health is already innate in every cell" until some stop sterilizing surgical instruments.',
    mechanism:
      'Texts like Kankō ruijū occasionally argued that karmic evil has no independent reality and even breaking precepts leaves original Buddha-nature untouched. While intended as non-dual reassurance, combined with aristocratic corruption on Mt. Hiei it fueled widespread disillusionment—driving Hōnen, Shinran, Dōgen, and Nichiren off the mountain.',
    nuanceAndEdgeCases:
      'Kamakura reformers did not uniformly discard hongaku: Dōgen retained non-duality while insisting on strict sitting; Shinran transposed innate perfection into Amida’s Vow while insisting humans remain hopelessly deluded bonbu.',
    argueAndTeachPlaybook:
      'Frame Kamakura Buddhism not as a foreign import, but as an internal moral and existential revolt inside Tendai’s hongaku womb.',
    linkedConceptIds: ['hongaku-shikaku-dialectic', 'mappo-senju-nenbutsu', 'critical-buddhism-dhatuvada-critique'],
    linkedSuiteIds: ['chan-and-zen-philosophy'],
    primarySource: 'Tamura Yoshirō & Jacqueline Stone studies on Tendai Hongakuron; Tannishō §13',
    recallAnchor: 'Hongaku complacency + Mappō despair drove Kamakura’s greatest reformers down from Mt. Hiei.',
  },

  // Kamakura Reformation (6 added -> 8 total)
  {
    id: 'shinran-akunin-shoki',
    name: 'Akunin Shōki ("How Much More the Evil Person")',
    tier: 'Intermediate',
    subfield: 'kamakura-reformation',
    definition:
      'Shinran’s radical inversion of moral meritocracy in Tannishō §3: because Amida’s Vow exists to rescue beings helpless in passion, the person who recognizes their own moral incapacity relies purely on tariki and is the primary target of the Vow.',
    intuitiveAnalogy:
      'Lifeguards scan first for the flailing non-swimmer rather than the confident Olympic swimmer who insists on swimming ashore unaided.',
    mechanism:
      'Redefines "good" (zen’nin) and "evil" (akunin) soteriologically: the "good" person trusts moral self-effort (jiriki) and therefore hesitates to surrender to Amida; the "evil" person—knowing they cannot generate one pure thought—entrusts wholly to the Vow.',
    nuanceAndEdgeCases:
      'Strictly excludes zōaku muge ("unhindered evil"): Tannishō §13 compares deliberate sinning because Amida saves sinners to drinking poison simply because you own an antidote.',
    argueAndTeachPlaybook:
      'Pair Tannishō §3 with §13 every time you teach akunin shōki so students never confuse Shinran with moral license.',
    linkedConceptIds: ['shinran-shinjin-tariki', 'shinran-jinen-honi-eko'],
    linkedSuiteIds: ['early-buddhist-praxis', 'chinese-buddhist-schools'],
    primarySource: 'Yuien, Tannishō §3 & §13 (T2661)',
    recallAnchor: 'Akunin shōki = critique of spiritual pride (jiriki), never permission for deliberate harm.',
  },
  {
    id: 'shinran-jinen-honi-eko',
    name: 'Jinen Hōni & Non-Calculation (Gi Naki o Gi to Su)',
    tier: 'Advanced',
    subfield: 'kamakura-reformation',
    definition:
      'Shinran’s mature doctrine that liberation unfolds spontaneously ("of itself, made to become so") once human calculation and contrivance (hakarai) collapse in the presence of Amida’s Vow.',
    intuitiveAnalogy:
      'Stop pulling on a sapling to make it grow faster; sunlight and rain do the transforming without your anxious measuring.',
    mechanism:
      'In Tannishō §10 ("In the nenbutsu, no calculation is the true calculation") and Mattōshō Letter 5, Shinran unites Pure Land tariki with Mahāyāna suchness (dharmatā / hosshō): the formless Dharmakāya-of-suchness manifests as Dharmakāya-of-compassion (Amida) to bring the practitioner naturally to nirvāṇa.',
    nuanceAndEdgeCases:
      'Notice how Shinran preserves hongaku-like non-duality (the Dharmakāya works effortlessly without egoic stages) WITHOUT claiming that the human ego itself is pure or self-sufficient.',
    argueAndTeachPlaybook:
      'Show how jinen hōni is Shinran’s master synthesis of Pure Land alterity and Tendai non-duality.',
    linkedConceptIds: ['shinran-shinjin-tariki', 'shinran-akunin-shoki', 'hongaku-shikaku-dialectic'],
    linkedSuiteIds: ['tathagatagarbha-synthesis', 'chinese-buddhist-schools'],
    primarySource: 'Shinran, Mattōshō Letter 5; Tannishō §10',
    recallAnchor: 'No human calculation (hakarai) → Amida’s Dharmakāya-as-compassion works naturally (jinen hōni).',
  },
  {
    id: 'shinran-oso-genso-two-turnings',
    name: 'Ōsō & Gensō Ekō (Going and Returning Transference)',
    tier: 'Expert',
    subfield: 'kamakura-reformation',
    definition:
      'Shinran’s systematic re-reading of Tanluan’s two-directional merit transference (ekō), attributing both ascent to the Pure Land (ōsō) and bodhisattva return into saṃsāra (gensō) solely to Amida Buddha.',
    intuitiveAnalogy:
      'Amida’s Vow acts like a cosmic tide: it carries you safely out to the ocean of nirvāṇa (ōsō) and sweeps you back as compassion onto the shore of suffering (gensō).',
    mechanism:
      'In classical East Asian Buddhism, believers generated merit and "turned it over" (ekō) toward enlightenment or ancestors. Shinran inverted the subject of ekō: Amida performs all ekō—granting shinjin/birth (ōsō) and dispatching the awakened back to rescue all beings (gensō).',
    nuanceAndEdgeCases:
      'Directly refutes the charge that Pure Land Buddhism is selfish escapism: Pure Land birth is never the final stopping point, but the workshop of universal bodhisattva return.',
    argueAndTeachPlaybook:
      'Ask: "Why isn’t Jōdo Shinshū an escapist ticket to heaven?" Answer: Gensō ekō brings every Pure Land inhabitant straight back into saṃsāra.',
    linkedConceptIds: ['shinran-shinjin-tariki', 'shinran-jinen-honi-eko'],
    linkedSuiteIds: ['chinese-buddhist-schools', 'prajnaparamita-mahayana'],
    primarySource: 'Shinran, Kyōgyōshinshū (T2646, Realization fascicle)',
    recallAnchor: 'Amida powers both Going (ōsō) to nirvāṇa and Returning (gensō) into saṃsāra.',
  },
  {
    id: 'honen-senchakushu-single-practice',
    name: 'Hōnen’s Senchakushū & Shōdōmon/Jōdomon Divide',
    tier: 'Intermediate',
    subfield: 'kamakura-reformation',
    definition:
      'Hōnen’s 1198 manifesto dividing all Buddhism into the Path of Sages (shōdōmon—unattainable in Mappō) and the Pure Land Gate (jōdomon), arguing that Amida’s 18th Vow selected vocal nenbutsu alone.',
    intuitiveAnalogy:
      'Closing twenty elite mountain trails blocked by avalanches and opening one paved highway safe for children, elders, and exhausted travelers alike.',
    mechanism:
      'Synthesizing Daochuo’s two-gate taxonomy and Shandao’s five right practices (identifying vocal recitation as the "act of true settlement"), Hōnen broke with Tendai inclusivism by making nenbutsu not a helpful supplement, but the exclusive sufficient cause.',
    nuanceAndEdgeCases:
      'Hōnen’s Senchakushū was kept semi-private at first due to anticipated backlash; once circulated, Kōfuku-ji’s Jōkei (Kōfuku-ji sōjō, 1205) petitioned the court to ban it for allegedly slandering other Buddhas and monastic precepts.',
    argueAndTeachPlaybook:
      'Contrast Hōnen’s sociological democratization of salvation with Myōe’s and Jōkei’s defense of bodhicitta and precepts.',
    linkedConceptIds: ['mappo-senju-nenbutsu', 'shinran-shinjin-tariki'],
    linkedSuiteIds: ['chinese-buddhist-schools'],
    primarySource: 'Hōnen, Senchaku hongan nenbutsushū (T2608)',
    recallAnchor: 'Path of Sages closed in Mappō; Amida’s 18th Vow selected (senchaku) vocal nenbutsu alone.',
  },
  {
    id: 'nichiren-ichinen-sanzen-honzon',
    name: 'Nichiren’s Daimoku, Gohonzon & Concretized Ichinen Sanzen',
    tier: 'Advanced',
    subfield: 'kamakura-reformation',
    definition:
      'Nichiren’s transformation of Tiantai meditative cosmology into the calligraphic Gohonzon mandala and chanted five/seven-character daimoku (Namu Myōhō Renge Kyō) as the supreme practice for Mappō.',
    intuitiveAnalogy:
      'Compressing an immense symphonic library into a single resonant tuning fork (daimoku) and cosmic blueprint (Gohonzon) anyone can sound.',
    mechanism:
      'In Kanjin no honzon shō, Nichiren argues that Zhiyi’s meditative ichinen sanzen belongs to the Former/Middle Dharma Ages; in Mappō, the historical Eternal Śākyamuni (Honmon, Lotus Ch. 16) embeds the entire Ten Worlds–Mutual Possession cosmos into the Gohonzon, which the practitioner actualizes through faith in the daimoku.',
    nuanceAndEdgeCases:
      'Nichiren divides the Lotus Sūtra into Theoretical Teaching (shakumon, Ch. 1–14) and Essential Teaching (honmon, Ch. 15–28), elevating Ch. 16’s revelation of Śākyamuni’s original enlightenment in the remote past (kuon jitsujō) above Zhiyi’s theoretical reading.',
    argueAndTeachPlaybook:
      'Highlight the structural parallel: just as Hōnen distilled Pure Land into Namu Amida Butsu, Nichiren distilled Lotus philosophy into Namu Myōhō Renge Kyō.',
    linkedConceptIds: ['nichiren-rissho-ankoku-shakubuku', 'mappo-senju-nenbutsu'],
    linkedSuiteIds: ['chinese-buddhist-schools', 'prajnaparamita-mahayana'],
    primarySource: 'Nichiren, Kanjin no honzon shō (T2692)',
    recallAnchor: 'Honmon Lotus Ch. 16 + Gohonzon + Daimoku = Ichinen Sanzen actualized in Mappō.',
  },
  {
    id: 'nichiren-rissho-ankoku-shakubuku',
    name: 'Risshō Ankokuron & Prophetic Shakubuku Ethics',
    tier: 'Intermediate',
    subfield: 'kamakura-reformation',
    definition:
      'Nichiren’s socio-political theology asserting that natural disasters, epidemics, and Mongol invasion stem from national Dharma-slander (hōbō), requiring vigorous refutation (shakubuku) of rival provisional sects.',
    intuitiveAnalogy:
      'A physician refusing polite bedside pleasantries when a patient’s household is drinking from a poisoned well.',
    mechanism:
      'Drawing on Sūtra of Golden Light state-protection ideology, Nichiren submitted Risshō Ankokuron (1260) to the Kamakura shogunate—condemning Pure Land, Zen, Shingon, and Ritsu ("Four Dictums") and enduring exile to Izu and Sado as living proof of the Lotus Sūtra’s prophecies of persecution (shikidoku, "reading the sūtra with one’s body").',
    nuanceAndEdgeCases:
      'In his final Mount Minobu years, Nichiren softened no doctrinal claim, yet tempered pastoral letters with warm compassion toward lay disciples facing hardship; modern movements (Sōka Gakkai, Risshō Kōseikai) interpret shakubuku in sharply differing ways.',
    argueAndTeachPlaybook:
      'Examine the dual legacy of Risshō Ankokuron: bold prophetic critique of state complacency alongside the peril of exclusive intolerance.',
    linkedConceptIds: ['nichiren-ichinen-sanzen-honzon', 'mappo-senju-nenbutsu'],
    linkedSuiteIds: ['engaged-buddhism-ecophilosophy', 'buddhist-modernism-reform'],
    primarySource: 'Nichiren, Risshō Ankokuron (T2688) & Kaimoku shō',
    recallAnchor: 'Right Dharma = Peaceful Land; Dharma-slander triggers calamity and demands shakubuku.',
  },

  // Nishida & Basho (5 added -> 7 total)
  {
    id: 'nishida-predicate-logic-hypokeimenon',
    name: 'Logic of the Predicate vs. Aristotelian Hypokeimenon',
    tier: 'Expert',
    subfield: 'nishida-basho',
    definition:
      'Nishida’s radical inversion of Western substance ontology: shifting logical and metaphysical grounding from the grammatical subject/substance (hypokeimenon) to the enveloping universal predicate-field (basho).',
    intuitiveAnalogy:
      'Instead of treating nouns ("apple") as solid blocks with adjectives stuck onto them, treating the total perceptual/experiential field ("redness-appearing-here") as the matrix from which "apple" precipitates.',
    mechanism:
      'Aristotle defined primary substance as that which is always subject and never predicate. Nishida argued that consciousness—the true "I" or self-awareness—can never be trapped as a grammatical subject-object without turning into a dead thing; hence ultimate reality is the infinitely enveloping predicate-horizon that cannot become a subject.',
    nuanceAndEdgeCases:
      'Wait: in his later essays, Nishida qualified even "predicate logic," framing the concrete historical world as the dialectical unity where subject-determination and predicate-envelopment collide in "acting intuition."',
    argueAndTeachPlaybook:
      'Walk students through one judgment—"Red is a color"—and watch Nishida turn "color" (the field) from a mere label into the enabling space of "red."',
    linkedConceptIds: ['nishida-pure-experience-basho', 'three-basho-hierarchy'],
    linkedSuiteIds: ['analytic-buddhist-philosophy'],
    primarySource: 'Nishida, Basho (1926), in Hataraku mono kara miru mono e',
    recallAnchor: 'Aristotle: ultimate = non-predicable subject; Nishida: ultimate = non-objectifiable predicate-place.',
  },
  {
    id: 'three-basho-hierarchy',
    name: 'The Triad of Basho (Being, Relative Nothingness, Absolute Nothingness)',
    tier: 'Advanced',
    subfield: 'nishida-basho',
    definition:
      'Nishida’s structural stratification of reality into three successively deeper enveloping places: the Basho of Being (physical world), Relative Nothingness (subjective consciousness), and Absolute Nothingness (true self-awareness/action).',
    intuitiveAnalogy:
      'Three concentric horizons: objects inside a room (Being), the aware mind perceiving the room (Relative Nothingness), and the boundless non-dual openness enveloping both perceiver and room (Absolute Nothingness).',
    mechanism:
      'Each lower field functions as an objectified determination within the higher field: physical objects are situated in space-time being; reflective consciousness negates physical objects to stand as their subject-mirror (relative nothingness); yet consciousness itself remains subtly reified until it opens into Absolute Nothingness, where seeing happens without a hidden seer.',
    nuanceAndEdgeCases:
      'Note that "Relative Nothingness" in 1926 corresponds closely to Kantian transcendental consciousness/opposition-to-being—not merely empty space.',
    argueAndTeachPlaybook:
      'Draw three nested circles on the board to show how Kantian epistemology stops at circle 2 (Relative Nothingness) while Mahāyāna/Nishida breaks into circle 3.',
    linkedConceptIds: ['nishida-pure-experience-basho', 'relative-vs-absolute-nothingness', 'nishida-predicate-logic-hypokeimenon'],
    linkedSuiteIds: ['yogacara-cittamatra', 'nagarjuna-madhyamaka'],
    primarySource: 'Nishida, Basho (1926)',
    recallAnchor: 'Being (objects) ⊂ Relative Nothingness (consciousness) ⊂ Absolute Nothingness (self-emptying reality).',
  },
  {
    id: 'koiteki-chokkan-acting-intuition',
    name: 'Kōiteki Chokkan (Acting Intuition)',
    tier: 'Advanced',
    subfield: 'nishida-basho',
    definition:
      'Nishida’s 1930s–40s concept unifying embodied historical praxis (acting) and direct perceptual disclosure (intuition): we know reality by actively shaping it from within, and shape it by seeing its resistance.',
    intuitiveAnalogy:
      'A sculptor chiseling marble or a jazz musician improvising: seeing the next move only happens *through* the hand’s action, and the hand’s action is guided *by* immediate perceptual seeing.',
    mechanism:
      'Developed as Nishida moved from static consciousness-fields to historical world-making ("from the made to the making," tsukurareta mono kara tsukuru mono e), kōiteki chokkan rejects passive spectator epistemology as well as blind voluntarism.',
    nuanceAndEdgeCases:
      'Nishida explicitly applied acting intuition to scientific experimentation—arguing that physicists discover laws not by armchair detachment, but through active instrumental bodily engagement with nature.',
    argueAndTeachPlaybook:
      'Use acting intuition to dismantle the stereotype that Nishida was a quietist mystic divorced from science and labor.',
    linkedConceptIds: ['nishida-zettai-mu-contradictory-identity', 'tanabe-critique-of-nishida'],
    linkedSuiteIds: ['chan-and-zen-philosophy', 'neuroscience-secular-ai-now'],
    primarySource: 'Nishida, Philosophical Essays (1935–1945)',
    recallAnchor: 'Seeing through acting, acting through seeing ("from the made to the making").',
  },
  {
    id: 'gyaku-taio-inverse-correspondence',
    name: 'Gyaku Taiō (Inverse Correspondence) & Immanent Transcendence',
    tier: 'Expert',
    subfield: 'nishida-basho',
    definition:
      'Nishida’s culminating religious logic (1945) holding that the finite self encounters the Absolute not via gradual upward ascent, but through an inverse, paradoxical collision at the point of absolute finitude, guilt, and self-negation.',
    intuitiveAnalogy:
      'Not climbing a skyscraper toward the sky, but hitting rock bottom so completely that the floor drops open into infinite sky.',
    mechanism:
      'Synthesizing Shinran’s akunin shōki, Zen’s "Great Death," and Christian/Kierkegaardian paradox, Nishida argues that if the Absolute stood at the top of a continuous ladder of human virtue, it would be merely a bigger relative being. True Absolute Nothingness relates inversely: the more radically the self confronts its own nothingness/sin, the more directly the Absolute touches it ("immanent transcendence," naizaiteki chōetsu).',
    nuanceAndEdgeCases:
      'Nishida explicitly distinguishes Buddhist "immanent transcendence" (Pure Land/Zen) from transcendent creator theism while finding profound kinship with Eckhart and Kierkegaard.',
    argueAndTeachPlaybook:
      'Contrast direct mystical ascent (Plotinus) with inverse correspondence (Shinran + Nishida) to clarify why Kyoto philosophy is not Neo-Platonism.',
    linkedConceptIds: ['nishida-zettai-mu-contradictory-identity', 'shinran-akunin-shoki'],
    linkedSuiteIds: ['tathagatagarbha-synthesis'],
    primarySource: 'Nishida, Bashoteki ronri to shūkyōteki sekaikan (1945)',
    recallAnchor: 'Encountering the Absolute via rock-bottom self-negation, never via proud upward ascent.',
  },
  {
    id: 'relative-vs-absolute-nothingness',
    name: 'Sōtai Mu (Relative) vs. Zettai Mu (Absolute Nothingness)',
    tier: 'Intermediate',
    subfield: 'nishida-basho',
    definition:
      'The decisive Kyoto School distinction between relative non-being—merely the absence or logical negation of being—and Absolute Nothingness, the non-objectifiable ground enabling being and non-being alike.',
    intuitiveAnalogy:
      'Relative nothingness is an empty cup sitting next to a full cup; Absolute Nothingness is the open space that makes both "full," "empty," and "cup" possible.',
    mechanism:
      'Any "nothingness" defined merely as not-being remains tethered to being as its binary opposite (hence still a determinate concept). Absolute Nothingness negates even that binary opposition by emptying itself completely into concrete phenomena.',
    nuanceAndEdgeCases:
      'Echoes Nāgārjuna’s warning in Mūlamadhyamakakārikā (13.8 & 24.18) against turning śūnyatā itself into a metaphysical view or reified void.',
    argueAndTeachPlaybook:
      'This single distinction resolves 80% of beginner confusions equating Kyoto "Nothingness" with depressive nihilism.',
    linkedConceptIds: ['nishida-zettai-mu-contradictory-identity', 'three-basho-hierarchy', 'nishitani-nihility-vs-sunyata'],
    linkedSuiteIds: ['nagarjuna-madhyamaka'],
    primarySource: 'Nishida, Basho (1926) & 1945 Essay',
    recallAnchor: 'Sōtai mu opposes being; Zettai mu empties the being/nothingness binary itself.',
  },

  // Tanabe & Metanoetics (4 added -> 5 total)
  {
    id: 'tanabe-shu-no-ronri-specific',
    name: 'Shu no Ronri (Logic of the Specific)',
    tier: 'Advanced',
    subfield: 'tanabe-metanoetics',
    definition:
      'Tanabe Hajime’s 1930s triadic social-ontological dialectic of Universal (rui), Specific (shu), and Individual (ko), formulated to account for historical communities, language, and the state.',
    intuitiveAnalogy:
      'Humanity (Universal) and you as a singular person (Individual) never meet in thin air—they always meet inside concrete cultural communities, laws, and nations (the Specific).',
    mechanism:
      'Critiquing Nishida for leaping straight from Absolute Nothingness to the lonely individual, Tanabe posited the Specific (race/society/state) as the concrete mediating matrix—arguing that a "closed Specific" (irrational tribalism) must be negated by the individual’s alignment with Absolute Nothingness to become an "open Specific."',
    nuanceAndEdgeCases:
      'Tragically, under 1930s–40s militarism, Tanabe’s essays tilted toward treating the Japanese state as an embodiment of the "Absolute Specific," a philosophical failure that drove his postwar repentance in Metanoetics.',
    argueAndTeachPlaybook:
      'Present Shu no ronri as a cautionary philosophical masterpiece: brilliant in recognizing social mediation, catastrophic when mediation forgets self-negation.',
    linkedConceptIds: ['tanabe-zangedo-metanoetics', 'tanabe-zettai-baikai-mediation', 'kyoto-school-political-controversy'],
    linkedSuiteIds: ['engaged-buddhism-ecophilosophy'],
    primarySource: 'Tanabe, Shu no ronri (1934–1940)',
    recallAnchor: 'Universal–Specific–Individual dialectic: necessary social mediation with lethal nationalist peril.',
  },
  {
    id: 'tanabe-critique-of-nishida',
    name: 'Tanabe’s Anti-Intuitionist Critique of Nishida',
    tier: 'Expert',
    subfield: 'tanabe-metanoetics',
    definition:
      'Tanabe Hajime’s multi-decade polemic charging that Nishida’s Logic of Basho and Acting Intuition smuggle Plotinian mysticism and contemplative immediacy into philosophy, bypassing dialectical negation.',
    intuitiveAnalogy:
      'An engineer arguing with a landscape painter: you cannot simply "gaze upon" unity from an elevated balcony; you have to wrestle inside conflicting gears where nothing is given immediately.',
    mechanism:
      'Tanabe argued that whenever philosophy claims direct intuition of the Absolute—even called "acting intuition" or "basho of nothingness"—that Absolute silently ossifies into a static Being (Plotinian One) immune to moral critique and historical struggle.',
    nuanceAndEdgeCases:
      'Nishida privately felt misunderstood by Tanabe’s label "intuitionism," insisting his contradictory self-identity already contained radical negation—making the Nishida–Tanabe exchange one of modern philosophy’s richest intra-school debates.',
    argueAndTeachPlaybook:
      'Stage a seminar debate between Nishida (contemplative basho) and Tanabe (dialectical mediation): who better protects genuine alterity and ethics?',
    linkedConceptIds: ['tanabe-zangedo-metanoetics', 'tanabe-zettai-baikai-mediation', 'koiteki-chokkan-acting-intuition'],
    linkedSuiteIds: ['analytic-buddhist-philosophy'],
    primarySource: 'Tanabe, Zangedō (1946) & earlier Nishida-critique essays',
    recallAnchor: 'Tanabe’s charge: Nishida’s basho = contemplative Plotinian immediacy lacking true dialectical mediation.',
  },
  {
    id: 'tanabe-zettai-baikai-mediation',
    name: 'Zettai Baikai (Absolute Mediation) & Dialectical Nothingness',
    tier: 'Expert',
    subfield: 'tanabe-metanoetics',
    definition:
      'Tanabe’s core ontological principle that Absolute Nothingness has zero immediate presence of its own and exists solely by negating and mediating finite historical realities.',
    intuitiveAnalogy:
      'Electricity has no visible form floating in a vacuum; it manifests exclusively as spark, light, and work passing between opposing poles.',
    mechanism:
      'If Absolute Nothingness can never be intuited directly, then every historical thing—individual, community, reason itself—exists solely through mutual negation (Other-Power transformation). Nothing is self-grounded; everything is mediated through the death of its self-sufficiency.',
    nuanceAndEdgeCases:
      'Tanabe distinguishes his "absolute mediation" from Hegel’s dialectic: Hegel closes contradictions inside Absolute Spirit (rationalist jiriki), whereas Tanabe leaves mediation permanently open through tariki repentance.',
    argueAndTeachPlaybook:
      'Show how zettai baikai turns Buddhist pratītyasamutpāda into a post-Hegelian social and ethical dialectic.',
    linkedConceptIds: ['tanabe-critique-of-nishida', 'tanabe-zangedo-metanoetics'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'analytic-buddhist-philosophy'],
    primarySource: 'Tanabe, Zangedō toshite no tetsugaku (1946)',
    recallAnchor: 'No unmediated Absolute: Nothingness acts solely as mutual negation of finite things.',
  },
  {
    id: 'tanabe-shinran-tariki-philosophy',
    name: 'Tanabe’s Philosophical Appropriation of Shinran’s Tariki',
    tier: 'Intermediate',
    subfield: 'tanabe-metanoetics',
    definition:
      'Tanabe’s reinterpretation of Shinran’s Kyōgyōshinshū (especially sangan tennyū, "turning through the three vows," and shinjin) as a universal existential-philosophical method rather than sectarian Pure Land devotion.',
    intuitiveAnalogy:
      'Translating a medieval religious map of surrender into a modern compass for any philosopher whose rationalism has crashed.',
    mechanism:
      'Observing that he himself failed morally during WWII when autonomous reason proved helpless, Tanabe realized that Shinran’s collapse of jiriki into tariki applies directly to philosophy: reason must repent of its illusion of sovereignty and receive its renewal from Absolute Nothingness-as-grace.',
    nuanceAndEdgeCases:
      'Orthodox Jōdo Shinshū scholars sometimes critique Tanabe for demythologizing Amida Buddha into an abstract principle of "Nothingness-qua-Love," stripping away historical Pure Land imagery.',
    argueAndTeachPlaybook:
      'Compare Tanabe’s demythologized Shinran with Rudolf Bultmann’s demythologizing of Christian theology—asking what is gained and what is lost.',
    linkedConceptIds: ['tanabe-zangedo-metanoetics', 'shinran-shinjin-tariki'],
    linkedSuiteIds: ['buddhist-modernism-reform'],
    primarySource: 'Tanabe, Zangedō toshite no tetsugaku (1946)',
    recallAnchor: 'Shinran’s jiriki-collapse becomes Tanabe’s universal method for rebuilding broken philosophy.',
  },

  // Nishitani & Contemporary Kyoto Dialogue (6 added -> 6 total)
  {
    id: 'nishitani-nihility-vs-sunyata',
    name: 'Nihility (Kūmu) vs. The Standpoint of Śūnyatā',
    tier: 'Advanced',
    subfield: 'nishitani-kyoto-dialogue',
    definition:
      'Nishitani Keiji’s central distinction in Religion and Nothingness: Western nihilism gets stuck on the field of relative nihility (kūmu), whereas overcoming nihilism requires emptying nihility itself onto the field of Śūnyatā.',
    intuitiveAnalogy:
      'Nihility is discovering the floor under your house has vanished and staring terrified into a dark pit; Śūnyatā is realizing you are weightless birds in open sky—the pit itself becomes home.',
    mechanism:
      'Nishitani maps three existential standpoints: (1) Consciousness (ego vs. objects), (2) Nihility (Sartre/Nietzsche seeing the void beneath meaning, yet still experienced *by* an isolated ego looking at an abyss), and (3) Śūnyatā (where the ego breaks down and nothingness empties itself, restoring things in their concrete "suchness").',
    nuanceAndEdgeCases:
      'Only on the standpoint of Śūnyatā do modern science’s mechanistic worldview and authentic personal existence reconcile without either destroying the other.',
    argueAndTeachPlaybook:
      'Teach Nishitani’s three standpoints (Consciousness → Nihility → Śūnyatā) as a developmental map of modern existential crisis.',
    linkedConceptIds: ['nishitani-great-doubt-ego-breakdown', 'relative-vs-absolute-nothingness', 'nishitani-nietzsche-heidegger-dialogue'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'buddhist-modernism-reform'],
    primarySource: 'Nishitani, Shūkyō to wa nanika (1961), Ch. 2–4',
    recallAnchor: 'Consciousness → Nihility (abyss outside ego) → Śūnyatā (abyss-maker emptied).',
  },
  {
    id: 'nishitani-great-doubt-ego-breakdown',
    name: 'The Great Doubt (Taigi) & Ego–Self Conversion',
    tier: 'Intermediate',
    subfield: 'nishitani-kyoto-dialogue',
    definition:
      'Nishitani’s phenomenological reading of Zen’s Great Doubt as the existential crucible where the representational ego (ga) shatters, enabling realization of the true non-substantial self (jiko).',
    intuitiveAnalogy:
      'Descartes locks the door and uses doubt to polish his ego-mirror; Zen’s Great Doubt shatters the mirror itself.',
    mechanism:
      'Modern alienation arises because the ego takes itself as an isolated point of reference (jikotsū) surrounded by dead objects. When existential crisis (illness, death, nihility) intensifies into the Great Doubt, the question "Who am I?" swallows the questioner—converting closed ego-consciousness into open Śūnyatā.',
    nuanceAndEdgeCases:
      'Nishitani notes that Christianity approaches a parallel breakdown through sin and kenōsis (self-emptying), though traditional theism often retains a transcendent Lord outside the self.',
    argueAndTeachPlaybook:
      'Contrast Cartesian methodical doubt (which *saves* the ego) with Nishitani’s Great Doubt (which *empties* the ego).',
    linkedConceptIds: ['nishitani-nihility-vs-sunyata', 'nishitani-circuminsessional-egoteki-sonyu'],
    linkedSuiteIds: ['chan-and-zen-philosophy', 'early-buddhist-praxis'],
    primarySource: 'Nishitani, Shūkyō to wa nanika (1961), Ch. 1–2',
    recallAnchor: 'Great Doubt turns the doubter into the question until ego dissolves into Śūnyatā.',
  },
  {
    id: 'nishitani-circuminsessional-egoteki-sonyu',
    name: 'Circuminsessional Interpenetration (Egoteki Sōnyū)',
    tier: 'Expert',
    subfield: 'nishitani-kyoto-dialogue',
    definition:
      'Nishitani’s relational ontology of Śūnyatā: every being exists in its irreplaceable uniqueness (jitai, "home-ground") precisely insofar as it subordinates and empties itself to sustain all other beings.',
    intuitiveAnalogy:
      'A master-and-servant paradox in a cosmic orchestra: every violinist is the sole center of the symphony *only* by listening and yielding completely to every other player.',
    mechanism:
      'Fusing Huayan mutual interpenetration (sōsoku sōnyū), Zen master–host/servant rhetoric, and trinitarian perichōrēsis ("circuminsession"), Nishitani resolves the Western problem of individuality vs. community: on the field of Śūnyatā, a thing’s self-nature IS its non-self-nature (non-obstruction).',
    nuanceAndEdgeCases:
      'Notice how Nishitani carefully avoids blurring fire and water: "Fire does not burn fire"—each thing keeps its distinct empirical identity (dharmasthititā) inside total interdependence.',
    argueAndTeachPlaybook:
      'Use Nishitani’s famous example—"Fire does not burn itself; precisely because fire is non-fire, fire burns"—to explain jitai and sōnyū.',
    linkedConceptIds: ['nishitani-nihility-vs-sunyata', 'nishida-zettai-mu-contradictory-identity'],
    linkedSuiteIds: ['chinese-buddhist-schools', 'nagarjuna-madhyamaka'],
    primarySource: 'Nishitani, Shūkyō to wa nanika (1961), Ch. 4–5',
    recallAnchor: 'Every being is center-master AND self-emptying servant simultaneously on the field of Śūnyatā.',
  },
  {
    id: 'nishitani-nietzsche-heidegger-dialogue',
    name: 'Nishitani’s Dialogue with Nietzsche, Sartre & Heidegger',
    tier: 'Advanced',
    subfield: 'nishitani-kyoto-dialogue',
    definition:
      'Nishitani’s sustained cross-cultural engagement with modern Continental philosophy—diagnosing Nietzsche’s Will to Power, Sartre’s pour-soi freedom, and Heidegger’s Being-and-Nothingness as unfinished breakthroughs toward Śūnyatā.',
    intuitiveAnalogy:
      'Three mountaineers scaling the sheer cliff of modern nihilism from the European side, reaching the ridge of nihility—yet stopping just short of the open plateau beyond.',
    mechanism:
      'Nishitani argues that Sartre’s "condemned to be free" still locks the pour-soi ego inside an oppressive nothingness; Nietzsche’s Eternal Recurrence comes breathtakingly close to Buddhist momentariness yet clings to an affirming Will to Power; Heidegger moves furthest beyond anthropocentrism via Gelassenheit, yet remains within Western Seinsgeschichte.',
    nuanceAndEdgeCases:
      'Rather than declaring Buddhism superior out of cultural pride, Nishitani treats European nihilism as a global crisis Japan itself faces—requiring East and West to converse on equal existential footing.',
    argueAndTeachPlaybook:
      'Compare Sartre’s "Man is a useless passion" with Nishitani’s Great Doubt to show how existentialism and Zen illuminate the same wound.',
    linkedConceptIds: ['nishitani-nihility-vs-sunyata', 'nishitani-great-doubt-ego-breakdown'],
    linkedSuiteIds: ['analytic-buddhist-philosophy', 'buddhist-modernism-reform'],
    primarySource: 'Nishitani, Nihirizumu (1949) & Shūkyō to wa nanika (1961)',
    recallAnchor: 'Nietzsche, Sartre, Heidegger diagnose nihility; Śūnyatā completes the breakthrough.',
  },
  {
    id: 'critical-buddhism-dhatuvada-critique',
    name: 'Critical Buddhism (Hihan Bukkyō) & The Dhātu-vāda Charge',
    tier: 'Expert',
    subfield: 'nishitani-kyoto-dialogue',
    definition:
      'The provocative 1980s–90s movement led by Komazawa scholars Hakamaya Noriaki and Matsumoto Shirō asserting that true Buddhism consists strictly of pratītyasamutpāda and critical discrimination (prajñā), whereas Tathāgatagarbha, hongaku, and Kyoto basho relapse into non-Buddhist locus-monism (dhātu-vāda).',
    intuitiveAnalogy:
      'An internal doctrinal whistle-blower claiming that centuries of East Asian "everything is already Buddha" quietly re-imported Hindu Brahman under Buddhist labels.',
    mechanism:
      'Matsumoto defined dhātu-vāda as any ontology positing a single generative underlying locus (dhātu) producing plural phenomena (super-dharmas); Hakamaya added that hongaku non-discrimination ("everything is good just as it is") crippled Japanese Buddhism’s capacity to oppose caste/burakumin discrimination and wartime militarism.',
    nuanceAndEdgeCases:
      'Defenders of Kyoto philosophy and Tathāgatagarbha (e.g., Sallie King, Jamie Hubbard, Jacqueline Stone) reply that Critical Buddhism oversimplifies Nāgārjuna, ignores the self-negating character of zettai mu, and commits a narrow essentialism of its own ("what is ‘true’ Buddhism?").',
    argueAndTeachPlaybook:
      'Never present Critical Buddhism as having "settled" the issue—teach both the devastating ethical force of Hakamaya/Matsumoto’s critique and the subtle Madhyamaka/Kyoto counter-replies.',
    linkedConceptIds: ['hongaku-antinomian-crisis', 'kyoto-school-political-controversy', 'shiso-jisso-phenomena-as-reality'],
    linkedSuiteIds: ['tathagatagarbha-synthesis', 'engaged-buddhism-ecophilosophy', 'buddhist-modernism-reform'],
    primarySource: 'Matsumoto Shirō, Engi to kū (1989); Hakamaya Noriaki, Hihan Bukkyō (1990)',
    recallAnchor: 'Hihan Bukkyō: Pratītyasamutpāda = true Buddhism; hongaku & basho = covert dhātu-vāda.',
  },
  {
    id: 'kyoto-school-political-controversy',
    name: 'Wartime Kyoto School & The Politics of "Overcoming Modernity"',
    tier: 'Advanced',
    subfield: 'nishitani-kyoto-dialogue',
    definition:
      'The contentious historical and philosophical debate over the Kyoto School’s 1941–42 Chūōkōron symposia ("The World-Historical Standpoint and Japan") and wartime political compromises.',
    intuitiveAnalogy:
      'Trying to steer a runaway imperial train from the inside with abstract philosophical concepts—only to discover your vocabulary was used to paint over the engine.',
    mechanism:
      'Thinkers such as Nishitani, Kōsaka Masaaki, Kōyama Iwao, and Suzuki Shigetaka sought to articulate a pluralistic, non-Eurocentric world order ("Overcoming Modernity") while opposing crude biological racism of hardline militarists; yet their elevation of Japan as the moral-historical mediator of East Asia lent philosophical legitimacy to wartime expansionism.',
    nuanceAndEdgeCases:
      'Scholars note sharp internal differences: Tanabe publicly repented after 1945 (Zangedō), whereas Nishitani remained far more reticent about explicit political apology while still reorienting toward existentialism and global religious dialogue.',
    argueAndTeachPlaybook:
      'Teach students how to hold rigorous philosophical admiration alongside uncompromising historical accountability.',
    linkedConceptIds: ['tanabe-shu-no-ronri-specific', 'tanabe-zangedo-metanoetics', 'critical-buddhism-dhatuvada-critique'],
    linkedSuiteIds: ['buddhist-modernism-reform', 'engaged-buddhism-ecophilosophy'],
    primarySource: 'Chūōkōron Roundtables (1941–1942); Tanabe, Zangedō (1946)',
    recallAnchor: 'Opposed biological racism yet compromised with imperial rhetoric—exposing politics’ trap for abstract metaphysics.',
  },
];
