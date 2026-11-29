import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy.ts';

export const addedPrimarySources: string[] = [
  'Eugène Burnouf, Introduction à l’histoire du bouddhisme indien (1844)',
  'T.W. Rhys Davids, Buddhism: Being a Sketch of the Life and Teachings of Gautama, the Buddha (1877) & Pali Text Society Reports (1881–1922)',
  'Philip C. Almond, The British Discovery of Buddhism (Cambridge University Press, 1988)',
  'Gregory Schopen, "Archaeology and Protestant Presuppositions in the Study of Indian Buddhism" (History of Religions, 1991)',
  'Donald S. Lopez Jr. (ed.), Curators of the Buddha: The Study of Buddhism Under Colonialism (1995) & Buddhism and Science (2008)',
  'Anagārika Dharmapala, "The World’s Debt to Buddha" (World’s Parliament of Religions, Chicago, 1893) & Return to Righteousness (ed. Ananda Guruge, 1965)',
  'Ledi Sayadaw, Paramattha Dīpanī (Manual of Ultimate Truths) & Vipassanā Dīpanī (Manual of Insight, c. 1914)',
  'Mahāsī Sayadaw, Practical Insight Meditation (Satipaṭṭhāna Vipassanā) & Progress of Insight (Visuddhi-ñāṇa-kathā)',
  'Yinshun (印順), Zhongguan jinlun (中觀今論, Modern Treatise on Madhyamaka, 1949) & Rulaizang zhi yanjiu (如來藏之研究, Study of Tathāgatagarbha, 1981)',
  'Erik Braun, The Birth of Insight: Meditation, Modern Buddhism, and the Burmese Monk Ledi Sayadaw (University of Chicago Press, 2013)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'colonial-textualization',
    name: 'Colonial Discovery & "Textualization"',
    summary:
      'Nineteenth-century European Orientalists—from Eugène Burnouf to T.W. Rhys Davids and the Pali Text Society—located "authentic" Buddhism almost exclusively in ancient Pāli and Sanskrit manuscripts while dismissing living Asian ritual, relic veneration, and monastic merit-making as degenerate "priestcraft."',
    coreTension:
      'Can a living religious tradition be authentically known by privileging silent ancient manuscripts over archaeological, epigraphic, and ethnographic evidence of what Buddhists actually practiced?',
    whyOftenOverlooked:
      'Modern readers still instinctively treat the Pāli Nikāyas as an unmediated historical baseline without noticing how Victorian Protestant anti-ritualism shaped which texts were translated, edited, and canonized as "original Buddhism."',
  },
  {
    id: 'olcott-theosophical-universalism',
    name: 'Colonel Olcott & Theosophical Universalism',
    summary:
      'Co-founder of the Theosophical Society Henry Steel Olcott partnered with Sinhala monastics after the 1873 Pānadura Debate, authoring the Buddhist Catechism (1881), championing the six-colored Buddhist Flag (1885), and drafting the Fourteen Fundamental Buddhistic Beliefs (1891) to unify disparate Asian traditions under a rationalist, anti-dogmatic banner.',
    coreTension:
      'How did an American occultist-modernist reshape Sinhala and pan-Asian Buddhist identity into a creedal, "scientific," ecumenical world religion while smuggling Theosophical metaphysics alongside orthodox Theravāda?',
    whyOftenOverlooked:
      'Textbooks often mention Olcott solely as a colorful American convert rather than analyzing the structural impact of the Protestant-style catechism format and universalist creeds on Asian Buddhist education.',
  },
  {
    id: 'dharmapala-protestant-buddhism',
    name: 'Anagārika Dharmapala & "Protestant Buddhism"',
    summary:
      'Born Don David Hewavitarne, Anagārika Dharmapala forged a new liminal role between householder and monk, founded the Maha Bodhi Society (1891) to reclaim Bodh Gaya, dazzled Chicago’s 1893 World’s Parliament of Religions, and helped catalyze what Richard Gombrich and Gananath Obeyesekere termed "Protestant Buddhism."',
    coreTension:
      'How did anti-colonial Buddhist revivalism fiercely oppose Christian missionary hegemony while simultaneously adopting Protestant organizational forms, lay scripturalism, and Victorian moralism?',
    whyOftenOverlooked:
      'Popular accounts celebrate Dharmapala simply as a heroic global ambassador for Buddhism while neglecting the bourgeois puritanism, lay-monastic tension, and Sinhala ethno-nationalist currents documented by Obeyesekere and Gombrich.',
  },
  {
    id: 'burmese-mass-vipassana',
    name: 'Burmese Mass Vipassanā & Laicization Movement',
    summary:
      'Following Britain’s 1885 annexation of Upper Burma and the loss of royal sāsana patronage, Ledi Sayadaw taught Abhidhamma and vipassanā to ordinary laypeople to safeguard the Dharma; Mingun Jetawun, Mahāsī Sayadaw, U Ba Khin, and S.N. Goenka subsequently engineered streamlined, non-jhānic "dry-insight" methods that sparked a global lay meditation revolution.',
    coreTension:
      'Did making vipassanā accessible to busy householders without prior jhāna or monastic renunciation democratize an ancient soteriology, or invent a historically unprecedented "modern meditation" detached from vinaya and cosmology?',
    whyOftenOverlooked:
      'Contemporary practitioners frequently assume 10-day silent retreats and "rising-falling" belly noting date straight back to the Buddha, unaware of their specific 19th–20th-century Burmese anti-colonial origins.',
  },
  {
    id: 'taixu-renjian-fojiao',
    name: 'Taixu’s Renjian Fojiao (Buddhism for the Human World)',
    summary:
      'Confronted by late-Qing temple seizures, warlord chaos, and Christian social prestige, Master Taixu (1890–1947) proposed sweeping institutional and doctrinal reforms: shifting Chinese Buddhism away from commercialized funerary rites for ghosts (guishen fojiao) toward "Buddhism for Human Life" (rensheng fojiao) and "Buddhism for the Human World" (renjian fojiao), inspiring Taiwan’s Tzu Chi, Fo Guang Shan, and Dharma Drum.',
    coreTension:
      'When Buddhism prioritizes social charity, modern universities, and building a Pure Land in the human world, does it fulfill the Bodhisattva ideal or risk secularizing transcendence into mere humanitarian NGO work?',
    whyOftenOverlooked:
      'Western histories of Buddhist modernism focus disproportionately on Theravāda Sri Lanka/Burma and Zen, overlooking how Republican-era Chinese reformers independently forged a massive Mahāyāna modernization.',
  },
  {
    id: 'yinshun-neo-madhyamaka',
    name: 'Yinshun’s Neo-Madhyamaka Return',
    summary:
      'Taiwanese scholar-monk Ven. Yinshun (1906–2005) supplied a rigorous philosophical foundation for Taixu’s renjian fojiao by systematically critiquing Chinese Buddhism’s dominant "True Permanent Mind" (tathāgatagarbha) orthodoxy and calling for a critical return to the early Āgamas synthesized with Nāgārjuna’s Prāsaṅgika emptiness.',
    coreTension:
      'Does East Asian tathāgatagarbha metaphysics preserve an authentic Mahāyāna culmination, or did it slide back into substantialist Ātman-like monism that undermines both dependent origination and human-world ethical agency?',
    whyOftenOverlooked:
      'Outside Sinophone Buddhist studies, Yinshun is rarely given equal billing with Nishida or Nāgārjuna, despite executing one of the 20th century’s boldest internal panjiao critiques of East Asian orthodoxy.',
  },
  {
    id: 'mcmahan-buddhist-modernism',
    name: 'David McMahan’s Making of Buddhist Modernism',
    summary:
      'Building on Heinz Bechert’s concept of Buddhistischer Modernismus, David McMahan (2008) maps global Buddhist modernism as a creative, ambivalent hybrid produced through demythologization, detraditionalization, psychologization, and cross-pollination with Western Romanticism, Transcendentalism, and scientific naturalism.',
    coreTension:
      'How do we analyze "Buddhist modernism" neutrally—neither romanticizing it as the purified essence of Gautama’s teaching nor dismissing it as an inauthentic Western distortion of "true" Asian Buddhism?',
    whyOftenOverlooked:
      'Debates between "traditionalists" and "secularists" routinely argue inside modernist categories without recognizing the historical genealogy of terms like "religious experience," "mindfulness," and "scientific Buddhism."',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Textualization',
    transliteration: 'Textualization (Historiographical category)',
    tradition: 'Colonial Religious Studies / Philology',
    meaning: 'The 19th-century Orientalist process of locating a religion’s "true essence" solely in ancient canonical manuscripts rather than living ritual, epigraphy, or material culture.',
    source: 'Philip C. Almond, The British Discovery of Buddhism (1988); Richard King, Orientalism and Religion (1999)',
    contrastTerm: 'Lived / Vernacular / Material Buddhism',
    teachingCue: 'Show how colonial scholars could praise "Buddhism" on paper in London while condemning living Sinhala or Burmese monks on the ground.',
  },
  {
    term: 'Pali Text Society (PTS)',
    transliteration: 'Pali Text Society (est. 1881)',
    tradition: 'Victorian Orientalist Philology',
    meaning: 'London-based scholarly society founded by T.W. Rhys Davids to edit, romanize, and translate the Pāli Tipiṭaka into English, cementing Pāli texts as the baseline of "early Buddhism."',
    source: 'T.W. Rhys Davids, 1881 Prospectus of the Pali Text Society',
    contrastTerm: 'Vernacular manuscript traditions (Sinhala/Burmese/Thai palm-leaf oral-ritual use)',
    teachingCue: 'Note the irony: Rhys Davids’s editions actually sparked renewed textual pride among colonized Asian elites.',
  },
  {
    term: 'Protestant Buddhism',
    transliteration: 'Protestant Buddhism (Gombrich & Obeyesekere)',
    tradition: 'Anthropology of Modern Sri Lankan Buddhism',
    meaning: 'Term coined by Gananath Obeyesekere (1970) and developed with Richard Gombrich for 19th–20th-century Sinhala Buddhism: simultaneously protesting Christian colonialism and absorbing Protestant traits (laicization, scripturalism, anti-ritualism, individual moralism).',
    source: 'Richard Gombrich & Gananath Obeyesekere, Buddhism Transformed (1988)',
    contrastTerm: 'Traditional village Buddhism / Monastic-ritual division of labor',
    teachingCue: 'Always emphasize the double meaning of "Protestant": both anti-Christian protest and structural mimicry of Protestant Christianity.',
  },
  {
    term: 'Anagārika',
    transliteration: 'अनागारिक (Pāli: Anāgārika)',
    tradition: 'Sinhala Buddhist Revival',
    meaning: 'Literally "homeless one"; adapted by Don David Hewavitarne (Anagārika Dharmapala) into a permanent lay celibate activist vocation wearing ochre-white robes between layman and bhikkhu.',
    source: 'Dharmapala, Diary entries & Return to Righteousness (1965)',
    contrastTerm: 'Upāsaka (ordinary householder) / Bhikkhu (fully ordained monk)',
    teachingCue: 'In the Nikāyas, anāgārika referred to monks; Dharmapala ingeniously repurposed it for full-time social-missionary laity.',
  },
  {
    term: 'Buddhist Catechism',
    transliteration: 'Buddhist Catechism (1881)',
    tradition: 'Theosophical Buddhist Modernism',
    meaning: 'Question-and-answer primer authored by Col. Henry Steel Olcott (certified by Hikkaduwe Sri Sumangala) that codified Buddhism into discrete doctrinal propositions modeled on Christian catechisms.',
    source: 'H.S. Olcott, The Buddhist Catechism (Colombo, 1881)',
    contrastTerm: 'Narrative Jātaka storytelling and ceremonial pirit (paritta) chanting',
    teachingCue: 'Point out that asking "What do Buddhists believe?" in Q&A bullets is itself a modern pedagogical innovation.',
  },
  {
    term: 'Ṣaḍvarṇa Buddha-dhvaja',
    transliteration: 'षड्वर्ण बुद्धध्वज (Six-Colored Buddhist Flag, 1885)',
    tradition: 'Ecumenical Buddhist Modernism',
    meaning: 'Flag designed in 1885 by the Colombo Committee (C.P. Gunawardena et al.) and reshaped by Olcott, symbolizing the six aura colors of the Buddha’s enlightenment (blue, yellow, red, white, orange, and combined prabhāsvara).',
    source: 'Colombo Committee records (1885); WFB adoption (1950)',
    contrastTerm: 'Sectarian temple banners or royal dynastic emblems',
    teachingCue: 'Compare how national-flag semiotics gave colonized Buddhists a visible trans-sectarian emblem to counter Christian crosses.',
  },
  {
    term: 'Gihi Vinaya',
    transliteration: 'गृहिविनय (Sinhala: Gihi Vinaya)',
    tradition: 'Protestant Buddhism / Lay Moral Reform',
    meaning: '"Code of Conduct for the Laity" (1898) authored by Anagārika Dharmapala prescribing Victorian-inflected hygiene, table manners, punctuality, temperance, and domestic propriety alongside the Sigālovāda Sutta.',
    source: 'Anagārika Dharmapala, Gihi Vinaya (Colombo, 1898)',
    contrastTerm: 'Monastic Pātimokkha Vinaya',
    teachingCue: 'Illustrate how Dharmapala fused Pāli householder ethics with bourgeois Victorian etiquette to refute colonial stereotypes of Asian "indolence."',
  },
  {
    term: 'Sāsana (Dharma-Dispensation)',
    transliteration: 'शासन / सासन (Pāli: Sāsana)',
    tradition: 'Burmese Theravāda',
    meaning: 'The historical institution, textual preservation, and living practice of the Buddha’s teaching, believed to inevitably decline over 5,000 years—an anxiety made acute by Britain’s 1885 overthrow of Burma’s king.',
    source: 'Ledi Sayadaw, Paramattha Dīpanī; Erik Braun, The Birth of Insight (2013)',
    contrastTerm: 'Dhamma as timeless cosmic truth independent of historical preservation',
    teachingCue: 'Without understanding Burmese fear for the sāsana’s survival after 1885, mass lay vipassanā looks inexplicable.',
  },
  {
    term: 'Sukkhavipassaka',
    transliteration: 'सुक्खविपस्सक (Pāli: Sukkhavipassaka)',
    tradition: 'Burmese Mass Vipassanā',
    meaning: '"Dry-insight meditator"—one who attains stream-entry and higher paths through bare moment-to-moment observation of the three marks without first mastering deep absorption states (rūpa-jhānas).',
    source: 'Visuddhimagga Ch. XVIII; Mahāsī Sayadaw, Progress of Insight',
    contrastTerm: 'Samatha-yānika (serenity-first meditator cultivating full jhānas)',
    teachingCue: 'Show how an obscure commentarial option (sukkhavipassaka) became the mass-movement norm in 20th-century Burma.',
  },
  {
    term: 'Nāma-rūpa-pariccheda-ñāṇa',
    transliteration: 'नामरूपपरिच्छेदज्ञान (Pāli: Nāmarūpa-pariccheda-ñāṇa)',
    tradition: 'Burmese Insight (Vipassanā-ñāṇa)',
    meaning: 'The first of the classical "insight knowledges" (vipassanā-ñāṇa): direct experiential discernment separating mental noting/intention (nāma) from physical sensation (rūpa) in rising-falling breath or bodily touch.',
    source: 'Visuddhimagga Ch. XVIII; Mahāsī Sayadaw, Visuddhi-ñāṇa-kathā',
    contrastTerm: 'Prajñatti (conceptual labels/stories about "my body" or "my breath")',
    teachingCue: 'Explain that Mahāsī’s "rising, falling" noting is not relaxation; it is Abhidhamma empiricism breaking apart the illusion of a unified self.',
  },
  {
    term: 'Chaṭṭha Saṅgāyana',
    transliteration: 'छट्ठसङ्गायन (Sixth Buddhist Council, 1954–1956)',
    tradition: 'Post-Colonial Theravāda Revival',
    meaning: 'International Theravāda council convened in Rangoon under Prime Minister U Nu marking the 2,500th Buddha Jayanti, producing a standardized Tipiṭaka edition and elevating Mahāsī Sayadaw’s vipassanā method to state-backed global prominence.',
    source: 'Sixth Buddhist Council Proceedings (Kaba Aye, Rangoon, 1954–1956)',
    contrastTerm: 'King Mindon’s Fifth Council (Mandalay, 1871)',
    teachingCue: 'Connect postcolonial Burmese state-building (U Nu) directly to the global export of Mahāsī-style insight centers.',
  },
  {
    term: 'Renjian Fojiao',
    transliteration: '人間佛教 (Rénjiān Fójiào)',
    tradition: 'Modern Chinese & Taiwanese Buddhism',
    meaning: '"Buddhism for the Human Realm" (Humanistic Buddhism): coined and developed by Taixu and Yinshun to orient practice toward ethical transformation, education, and compassion in the present human world rather than posthumous rituals or escapist heavens.',
    source: 'Taixu, "Zenyang lai jianshe renjian fojiao" (1933); Yinshun, Qili qiji zhi renjian fojiao',
    contrastTerm: 'Guishen fojiao (鬼神佛教 — "Buddhism for ghosts and spirits")',
    teachingCue: 'Distinguish Taixu’s initial phrase rensheng fojiao ("for human life") from his 1933 shift to renjian fojiao ("for the human realm").',
  },
  {
    term: 'Miaochan Xingxue',
    transliteration: '廟產興學 (Miàochǎn xīngxué)',
    tradition: 'Late Qing / Early Republican Chinese Reform',
    meaning: '"Convert temple property to establish modern schools": state-sanctioned campaign (1898 onward, intensified in 1920s KMT era) confiscating Buddhist monastery lands as "superstitious waste," prompting Taixu’s counter-reform.',
    source: 'Zhang Zhidong, Quanxue pian (1898); Holmes Welch, The Buddhist Revival in China (1968)',
    contrastTerm: 'Taixu’s monastic-run modern academies (e.g., Wuchang Foxueyuan)',
    teachingCue: 'Show how existential institutional threat—loss of temples—forced Chinese Buddhism to modernize its social utility.',
  },
  {
    term: 'San da geming (Three Revolutions)',
    transliteration: '三大革命 (Sān dà gémìng)',
    tradition: 'Taixu’s Institutional Reform',
    meaning: 'Taixu’s program calling for revolution in (1) Buddhist organization (jiaozhi geming), (2) monastic property/economy (jiaochan geming), and (3) doctrine/pedagogy (jiaoli geming) to modernize Chinese Buddhism.',
    source: 'Taixu, "Zhengli sengqie zhidu lun" (On Reorganizing the Sangha System, 1915/1927)',
    contrastTerm: 'Conservative hereditary lineage system (zisun miao 子孫廟) defended by Yuanying and Yinguang',
    teachingCue: 'Highlight the intense conservative pushback: Taixu was far from universally accepted by traditional Chinese abbots in his own lifetime.',
  },
  {
    term: 'Zhenchang Weixin Lun',
    transliteration: '真常唯心論 (Zhēncháng wéixīn lùn)',
    tradition: 'Yinshun’s Three-Stream Panjiao',
    meaning: '"True Permanent Mind-Only": Yinshun’s critical category for tathāgatagarbha and Awakening of Faith metaphysics, which he argued drifted perilously close to substantialist Brahmanical Ātman theory.',
    source: 'Yinshun, Yindu zhi Fojiao (1942) & Panjiao essays in Miaoyun ji',
    contrastTerm: 'Xingkong weiming lun (性空唯名論 — Emptiness and Mere Designation / Madhyamaka)',
    teachingCue: 'Use Yinshun’s three-stream taxonomy to clarify why he championed Nāgārjuna over dominant Chinese Huayan/Chan mind-monism.',
  },
  {
    term: 'Qili Qiji',
    transliteration: '契理契機 (Qìlǐ qìjī)',
    tradition: 'Yinshun’s Hermeneutics',
    meaning: '"Accordant with Ultimate Principle (emptiness/dependent origination) and Accordant with Contemporary Capacities": Yinshun’s dual criterion for authentic renjian fojiao so adaptation never betrays doctrinal rigor.',
    source: 'Yinshun, Qili qiji zhi renjian fojiao (1989)',
    contrastTerm: 'Uncritical accommodation to secular trends (qiji without qili)',
    teachingCue: 'A superb diagnostic rubric for evaluating any Buddhist modernist reform: does it satisfy both truth-fidelity and pedagogical relevance?',
  },
  {
    term: 'Buddhistischer Modernismus',
    transliteration: 'Buddhistischer Modernismus (Heinz Bechert, 1966)',
    tradition: 'Sociology of Modern Buddhism',
    meaning: 'Term introduced by Indologist Heinz Bechert in Buddhismus, Staat und Gesellschaft (1966) to describe the rationalized, lay-empowering, socially engaged reinterpretation of Buddhism emerging under colonial encounter.',
    source: 'Heinz Bechert, Buddhismus, Staat und Gesellschaft in den Ländern des Theravāda-Buddhismus (1966)',
    contrastTerm: 'Traditionalism (strict adherence to monastic ritual and cosmological hierarchy)',
    teachingCue: 'Bechert coined "Buddhist modernism" first; Obeyesekere/Gombrich later tailored "Protestant Buddhism" specifically to Sri Lanka.',
  },
  {
    term: 'Demythologization',
    transliteration: 'Demythologization (McMahan / Bultmannian analogy)',
    tradition: 'Studies in Buddhist Modernism',
    meaning: 'Modernist hermeneutic strategy that strips away traditional cosmology (Mount Meru, hungry ghosts, cosmic Buddhas, magic) as pre-scientific "cultural baggage" to isolate an allegedly rational psychological core.',
    source: 'David L. McMahan, The Making of Buddhist Modernism (2008), Ch. 2',
    contrastTerm: 'Mythic-cosmological literalism / Traditional ritual ontology',
    teachingCue: 'Show students that demythologization isn’t neutral subtraction—it actively selects which ancient passages count as "essential."',
  },
  {
    term: 'Detraditionalization',
    transliteration: 'Detraditionalization (McMahan)',
    tradition: 'Studies in Buddhist Modernism',
    meaning: 'Shift of epistemic and soteriological authority away from external institutions, monastic hierarchies, and lineage rituals toward individual interior experience, personal choice, and egalitarian lay access.',
    source: 'David L. McMahan, The Making of Buddhist Modernism (2008), Ch. 2',
    contrastTerm: 'Lineage-mediated monastic orthodoxy and ritual deference',
    teachingCue: 'Link detraditionalization to the Kālāma Sutta’s modern elevation as a "charter of free inquiry"—a reading rarely found in premodern commentaries.',
  },
  {
    term: 'Rhetoric of Experience',
    transliteration: 'Rhetoric of Experience (Robert Sharf)',
    tradition: 'Critical Buddhist Studies',
    meaning: 'Robert Sharf’s argument that appeals to "pure, unmediated meditative experience" as the universal core of Buddhism are largely 20th-century modernist constructions influenced by William James, D.T. Suzuki, and Burmese lay movements.',
    source: 'Robert H. Sharf, "Buddhist Modernism and the Rhetoric of Meditative Experience" (Numen, 1995)',
    contrastTerm: 'Perennialist essentialism (claiming all traditions point to one identical private experience)',
    teachingCue: 'Sharf warns that even in classical Asia, most monks did not treat extraordinary meditative states as the primary criterion of monastic authority.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // Subfield 1: Colonial Discovery & "Textualization"
  {
    id: 'burnouf-orientalist-philology',
    name: 'Eugène Burnouf’s Philological Reconstruction of Indian Buddhism',
    tier: 'Intermediate',
    subfield: 'colonial-textualization',
    definition:
      'French Sanskritist Eugène Burnouf (1801–1852) analyzed the Nepalese Sanskrit manuscripts collected by Brian Houghton Hodgson in his landmark 1844 Introduction à l’histoire du bouddhisme indien, establishing European academic Buddhism as a textual-historical discipline centered on ancient India.',
    intuitiveAnalogy:
      'Like trying to understand contemporary jazz exclusively by excavating 1920s sheet music in a Paris archive while ignoring every living musician in New Orleans.',
    mechanism:
      'Burnouf distinguished "simple sūtras" (which he took as closer to the historical Śākyamuni) from later "Mahāyāna/developed sūtras" and Tantric works, initiating the stratigraphic quest for a pure, rational "original Buddhism" prior to institutional and ritual elaboration.',
    nuanceAndEdgeCases:
      'Burnouf was an extraordinary philologist whose linguistic breakthroughs (deciphering Pāli and Sanskrit terminology) remain foundational; the distortion lay not in his grammar, but in the ensuing European assumption that pre-Mahāyāna/textual strata alone defined "true" Buddhism.',
    argueAndTeachPlaybook:
      'Credit Burnouf for dismantling earlier European confusion that lumped Buddhism with Jainism or idolatrous "Lamaism," while demonstrating how his stratification created an enduring bias against Tantric and devotional traditions.',
    linkedConceptIds: ['colonial-textualization', 'rhys-davids-pts-primitivism', 'schopen-archaeology-vs-texts'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'councils-and-canonization'],
    primarySource: 'Eugène Burnouf, Introduction à l’histoire du bouddhisme indien (1844)',
    recallAnchor: '1844 Paris archive: Hodgson’s Nepal MSS → Burnouf’s "simple sūtras" = birth of textualized Buddhism.',
  },
  {
    id: 'rhys-davids-pts-primitivism',
    name: 'T.W. Rhys Davids & Pali Text Society Primitivism',
    tier: 'Basic',
    subfield: 'colonial-textualization',
    definition:
      'Former Ceylon civil servant Thomas William Rhys Davids (1843–1922) founded the Pali Text Society (1881) to edit and translate the Pāli Canon, presenting early Theravāda texts as the rational, ethical, non-superstitious baseline against which all later Asian Buddhism was measured.',
    intuitiveAnalogy:
      'Treating the King James Bible’s earliest manuscripts as "real Christianity" and dismissing every cathedral, liturgy, and parish festival as later corruption.',
    mechanism:
      'By portraying the Buddha as an Indian Martin Luther or Stoic-rationalist reformer opposing "Brahmanical priestcraft," Rhys Davids offered Victorian readers a morally admirable, quasi-agnostic sage—while casting contemporary Sinhala, Tibetan, and East Asian rituals as degenerate accretions.',
    nuanceAndEdgeCases:
      'Rhys Davids genuinely respected Sinhala scholar-monks like Yātrāmullē Dhammārāma and actively undermined missionary bigotry; ironically, his PTS editions empowered Asian modernists like Dharmapala to counter Christian claims.',
    argueAndTeachPlaybook:
      'Ask students: why did Victorian liberals love early Pāli Buddhism? Because an anti-priestly, non-theistic "ethical philosopher" fit British Protestant and Enlightenment sensibilities far better than tantric ritual or devotional chanting.',
    linkedConceptIds: ['colonial-textualization', 'almond-british-textual-creation', 'olcott-buddhist-catechism'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'early-buddhist-praxis'],
    primarySource: 'T.W. Rhys Davids, Buddhism (1877) & Dialogues of the Buddha (1899–1921)',
    recallAnchor: 'PTS 1881: Pāli Canon as "Ur-Buddhism" — Buddha cast as an anti-ritual Indian Protestant reformer.',
  },
  {
    id: 'almond-british-textual-creation',
    name: 'Philip Almond’s "British Discovery" & Textual Reification',
    tier: 'Advanced',
    subfield: 'colonial-textualization',
    definition:
      'Scholar Philip C. Almond demonstrated in The British Discovery of Buddhism (1988) that early-to-mid 19th-century Britons transformed "Buddhism" from an unknown scatter of Asian practices into a unified, textually bounded object located inside European libraries.',
    intuitiveAnalogy:
      'A cartographer drawing crisp borders around an ocean and then declaring the shoreline waves "impure deviations" from the neat blue map.',
    mechanism:
      'Between 1800 and 1860, Orientalist discourse shifted Buddhism’s locus of authenticity from Asia’s living shrines to Western critical editions; once "Buddhism" existed as an idealized textual system in London and Oxford, colonial observers could rebuke living Asian Buddhists for failing to match their own scriptures.',
    nuanceAndEdgeCases:
      'Almond does not claim Europeans invented Buddhism ex nihilo (contra caricatures of Edward Said’s Orientalism), but shows how Victorian epistemic authority dictated *which* texts and *which* interpretations counted as normative.',
    argueAndTeachPlaybook:
      'Use Almond’s distinction between "textual objectification" and "living practice" whenever a seminar debate claims "real Buddhism doesn’t have rituals"—ask whose library defined "real Buddhism."',
    linkedConceptIds: ['colonial-textualization', 'lopez-curators-prisoners', 'schopen-archaeology-vs-texts'],
    linkedSuiteIds: ['councils-and-canonization'],
    primarySource: 'Philip C. Almond, The British Discovery of Buddhism (1988)',
    recallAnchor: 'Almond 1988: Buddhism moved from Asian shrines to Victorian libraries—then Asia was judged against London’s book.',
  },
  {
    id: 'schopen-archaeology-vs-texts',
    name: 'Gregory Schopen’s Critique of "Protestant Presuppositions"',
    tier: 'Expert',
    subfield: 'colonial-textualization',
    definition:
      'In his landmark 1991 essay "Archaeology and Protestant Presuppositions in the Study of Indian Buddhism," Gregory Schopen exposed how modern Buddhology systematically marginalized inscriptions, stūpa donations, and archaeological evidence in favor of prescriptive monastic texts.',
    intuitiveAnalogy:
      'Studying American life solely from constitutional law textbooks and concluding nobody ever celebrated birthdays or tipped at restaurants because the Constitution doesn’t mention them.',
    mechanism:
      'Schopen showed that actual Indian donative inscriptions reveal monks and nuns actively owning property, transferring merit (*puṇya*) to deceased parents, and venerating relics—practices modern textualists dismissed as "lay superstition" despite explicit epigraphic evidence of monastic participation.',
    nuanceAndEdgeCases:
      'Schopen’s corrective does not render canonical texts useless; rather, it exposes the unexamined Protestant theological premise that "scripture = essence" while "material ritual = vulgar degeneration."',
    argueAndTeachPlaybook:
      'Deploy Schopen’s inscription evidence (e.g., Bhārhut, Sāñcī, Mathurā) to demolish the neat textbook binary separating "pure philosophical monks" from "superstitious ritualistic laity."',
    linkedConceptIds: ['colonial-textualization', 'almond-british-textual-creation', 'protestant-buddhism-thesis'],
    linkedSuiteIds: ['councils-and-canonization', 'early-sectarianism'],
    primarySource: 'Gregory Schopen, "Archaeology and Protestant Presuppositions in the Study of Indian Buddhism" (1991)',
    recallAnchor: 'Schopen 1991: Epigraphy proves Indian monks transferred merit & owned property—text-only scholars wore Protestant glasses.',
  },
  {
    id: 'lopez-curators-prisoners',
    name: 'Donald S. Lopez Jr.’s "Curators" & "Prisoners of Shangri-La"',
    tier: 'Advanced',
    subfield: 'colonial-textualization',
    definition:
      'Donald S. Lopez Jr. analyzed how colonial and Cold War scholarship alternately idealized "pure" early Buddhism or romanticized Tibetan Vajrayāna as mystical Shangri-La, casting Western scholars as the "curators" who decide what counts as authentic Dharma.',
    intuitiveAnalogy:
      'A museum curator locking an indigenous instrument behind glass—praising its "timeless purity" while forbidding the community from altering or playing it in new ways.',
    mechanism:
      'In Curators of the Buddha (1995) and Buddhism and Science (2008), Lopez traces how both colonial Orientalists and Asian modernists entered a feedback loop: Asian elites adopted Western scientific and textual categories to gain global legitimacy, while Westerners used Asia as a mirror for their own cultural anxieties.',
    nuanceAndEdgeCases:
      'Lopez’s critique applies equally to romantic idealization (Tibet as pristine anti-modern utopia) and hyper-rationalist reductionism (Buddhism as ancient neuroscience); both strip real Asian Buddhists of messy historical agency.',
    argueAndTeachPlaybook:
      'Warn against swinging from colonial contempt to romantic idealization: both "degenerate Lamaism" and "magical Shangri-La" freeze Asian Buddhists inside Western fantasies.',
    linkedConceptIds: ['colonial-textualization', 'mcmahan-modernist-hybridity', 'scientific-buddhism-apologetics'],
    linkedSuiteIds: ['vajrayana-tantra', 'neuroscience-secular-ai-now'],
    primarySource: 'Donald S. Lopez Jr., Curators of the Buddha (1995) & Prisoners of Shangri-La (1998)',
    recallAnchor: 'Lopez: Both demonizing "Lamaism" and romanticizing "Shangri-La" treat Western curators as judges of Asian authenticity.',
  },

  // Subfield 2: Colonel Olcott & Theosophical Universalism
  {
    id: 'theosophical-panadura-alliance',
    name: 'Pānadura Debate & Theosophical–Monastic Alliance',
    tier: 'Basic',
    subfield: 'olcott-theosophical-universalism',
    definition:
      'Inspired by reading English transcripts of the 1873 Pānadura Debate—where Migettuwatte Gunananda Thera bested Christian missionaries—Henry Steel Olcott and Helena Blavatsky sailed to Ceylon in 1880, took the Three Refuges and Five Precepts in Galle, and partnered with Sinhala monastics to establish Buddhist schools.',
    intuitiveAnalogy:
      'A local resistance movement gaining an unexpected foreign communications strategist who knows the colonizer’s own legal, print, and educational playbook.',
    mechanism:
      'Led by scholar-monks Hikkaduwe Sri Sumangala and Migettuwatte Gunananda, the Sinhala sangha welcomed Theosophical funds and organizational clout (founding the Buddhist Theosophical Society in 1880), enabling hundreds of English-medium Buddhist schools (like Ananda College) that broke the Christian missionary monopoly on civil-service education.',
    nuanceAndEdgeCases:
      'The alliance was pragmatic and asymmetrical: Sumangala publicly distanced himself from Blavatsky’s esoteric occultism when her "Esoteric Buddhism" departed from Theravāda orthodoxy, eventually parting ways with Olcott over relic authenticity (e.g., Kandy Tooth Relic dispute) and Theosophical syncretism.',
    argueAndTeachPlaybook:
      'Correct the misconception that Olcott "started" the Sinhala revival: indigenous monastic debaters like Gunananda had already ignited resistance at Pānadura (1873) seven years before Olcott arrived.',
    linkedConceptIds: ['olcott-buddhist-catechism', 'protestant-buddhism-thesis', 'dharmapala-anagarika-ideal'],
    linkedSuiteIds: ['theravada-abhidhamma'],
    primarySource: 'H.S. Olcott, Old Diary Leaves (Vol. II, 1900); Pānadura Debate Transcript (1873)',
    recallAnchor: '1873 Pānadura Debate (Gunananda) → 1880 Galle Pañcasīla (Olcott/Blavatsky) → BTS modern Buddhist schools.',
  },
  {
    id: 'six-colored-buddhist-flag',
    name: 'The Six-Colored Buddhist Flag (1885) & Civic Symbolism',
    tier: 'Basic',
    subfield: 'olcott-theosophical-universalism',
    definition:
      'Created in 1885 by the Colombo Committee (including Carolis Pujitha Gunawardena) with Olcott’s design modifications to celebrate Vesak’s reinstatement as a public holiday in British Ceylon, the six-colored Buddhist Flag became the universal emblem of modern pan-Buddhism.',
    intuitiveAnalogy:
      'Giving scattered regional parishes a single shared Olympic banner so a Lankan Theravādin and a Japanese Pure Land priest recognize one another at a glance.',
    mechanism:
      'Representing the six colors of the Buddha’s enlightenment aura—blue (nīla), yellow (pīta), red (lohita), white (odāta), orange/scarlet (mañjeṭṭha), and their combined radiance (prabhāsvara)—the flag adopted European nation-state heraldry while anchoring its colors in Abhidhamma/commentarial accounts of Buddhahood.',
    nuanceAndEdgeCases:
      'Olcott successfully urged the Colombo Committee to adjust the original long streamer shape into standard rectangular national-flag proportions so it could be flown alongside civic banners; the World Fellowship of Buddhists formally adopted it globally in 1950.',
    argueAndTeachPlaybook:
      'Use the flag to show how modern material symbolism operates: traditional commentarial aura-lore poured into the brand-new political container of a modern flag.',
    linkedConceptIds: ['olcott-buddhist-catechism', 'pan-buddhist-ecumenical-turn', 'fourteen-fundamental-beliefs'],
    linkedSuiteIds: ['theravada-abhidhamma'],
    primarySource: 'Colombo Committee Vesak Records (1885); World Fellowship of Buddhists Resolution (1950)',
    recallAnchor: '1885 Colombo Committee + Olcott rectangular redesign → 6 aura colors → 1950 WFB global Buddhist emblem.',
  },
  {
    id: 'fourteen-fundamental-beliefs',
    name: 'Olcott’s Fourteen Fundamental Buddhistic Beliefs (1891)',
    tier: 'Intermediate',
    subfield: 'olcott-theosophical-universalism',
    definition:
      'Drafted by Olcott in 1891 in Adyar/Madras and signed by delegates from Sri Lanka, Burma, Chittagong, and Japan, the Fourteen Fundamental Buddhistic Beliefs sought to articulate a shared doctrinal minimum uniting Theravāda and Mahāyāna.',
    intuitiveAnalogy:
      'Writing an ecumenical "Nicene Creed" for Buddhism—paring away regional liturgy and cosmology so diverse Asian delegations can sign one common charter.',
    mechanism:
      'The fourteen points affirmed karma, rebirth, Four Noble Truths, ignorance (*avijjā*) as root cause, and universal tolerance, while deliberately omitting devotional bodhisattva saviors, Pure Land vows, tantric deities, and cosmological heavens—quietly remaking Mahāyāna and Theravāda in an Enlightenment-rationalist mold.',
    nuanceAndEdgeCases:
      'While the document was hailed as an unprecedented ecumenical milestone, Stephen Prothero and David McMahan note that Olcott’s "lowest common denominator" quietly smuggled Theosophical ideas (such as "a Universal Law" and quasi-evolutionary spiritual progress) under Buddhist labels.',
    argueAndTeachPlaybook:
      'Have students compare the Fourteen Beliefs with classical Abhidharma or Lotus Sūtra soteriology to see what gets erased when "Buddhism" is reduced to a creedal checklist.',
    linkedConceptIds: ['olcott-buddhist-catechism', 'pan-buddhist-ecumenical-turn', 'scientific-buddhism-apologetics'],
    linkedSuiteIds: ['early-sectarianism', 'prajnaparamita-mahayana'],
    primarySource: 'H.S. Olcott, "Fundamental Buddhistic Beliefs" (Appendix to Buddhist Catechism, 1891 ed.)',
    recallAnchor: '1891 Fourteen Beliefs: pan-Asian ecumenical creed uniting Theravāda & Mahāyāna by pruning ritual & cosmology.',
  },
  {
    id: 'scientific-buddhism-apologetics',
    name: '"Scientific Buddhism" & Anti-Missionary Apologetics',
    tier: 'Intermediate',
    subfield: 'olcott-theosophical-universalism',
    definition:
      'A pivotal late-19th-century apologetic strategy—championed by Olcott, Dharmapala, and Soyen Shaku—claiming that Buddhism uniquely anticipates Darwinian evolution, conservation of energy, causality, and modern physics, unlike "dogmatic" Christianity.',
    intuitiveAnalogy:
      'Judo-flipping the colonizer’s own trump card: "You say Europe owns modern science? Our Buddha discovered natural causation 2,500 years ago without a creator God."',
    mechanism:
      'By mapping *paṭiccasamuppāda* onto mechanistic physical causality, *karma* onto conservation laws, and *anattā* onto anti-vitalist biology, Buddhist apologists turned the Enlightenment critique of religion against Christian missionaries while asserting Asian intellectual parity.',
    nuanceAndEdgeCases:
      'Donald Lopez (*Buddhism and Science*, 2008) shows the danger of this strategy: every time scientific paradigms shift (from 19th-century ether/Mesmerism to quantum mechanics to neuroscience), "scientific Buddhism" must constantly redefine itself to stay synchronized.',
    argueAndTeachPlaybook:
      'Teach the strategic context first: "Buddhism is scientific" wasn’t born in a California mindfulness lab—it was forged as an anti-colonial shield in Colombo, Tokyo, and Chicago.',
    linkedConceptIds: ['olcott-buddhist-catechism', 'chicago-parliament-1893', 'demythologization-engine'],
    linkedSuiteIds: ['neuroscience-secular-ai-now', 'early-buddhist-praxis'],
    primarySource: 'H.S. Olcott, The Buddhist Catechism (Q&A on Buddhism and Science); D.S. Lopez Jr., Buddhism and Science (2008)',
    recallAnchor: 'Anti-colonial judo: karma = natural law, paṭiccasamuppāda = physics, turning Enlightenment science against missionaries.',
  },
  {
    id: 'pan-buddhist-ecumenical-turn',
    name: 'Pan-Buddhist Ecumenism & The Invention of "World Buddhism"',
    tier: 'Advanced',
    subfield: 'olcott-theosophical-universalism',
    definition:
      'Prior to the late 19th century, Sinhala Theravādins, Japanese Shin Buddhists, and Tibetan Gelugpas rarely viewed themselves as belonging to a single coordinated global "religion"; modern print, steamships, and Olcott/Dharmapala’s networks constructed pan-Buddhist solidarity.',
    intuitiveAnalogy:
      'Distant cousins speaking mutually unintelligible dialects suddenly meeting at a global congress and coining a common passport.',
    mechanism:
      'Through Olcott’s 1889 Japan tour, Dharmapala’s Maha Bodhi Society (1891), and later the World Fellowship of Buddhists (founded by G.P. Malalasekera in Colombo, 1950), Asian Buddhists forged shared symbols (the six-colored flag), shared holidays (Vesak), and a unified political voice.',
    nuanceAndEdgeCases:
      'Ecumenism remained asymmetrically dominated by Theravāda and Japanese Meiji modernizers who often viewed Tibetan Vajrayāna skeptically until late-20th-century diaspora exchanges.',
    argueAndTeachPlaybook:
      'Highlight how "Buddhism" as a singular, globally coordinated "-ism" is largely a modern institutional achievement rather than an ancient trans-Asian reality.',
    linkedConceptIds: ['fourteen-fundamental-beliefs', 'six-colored-buddhist-flag', 'bodh-gaya-mahabodhi-reclamation'],
    linkedSuiteIds: ['early-sectarianism', 'japanese-modern-kyoto'],
    primarySource: 'G.P. Malalasekera, Inaugural Address to the World Fellowship of Buddhists (1950); Judith Snodgrass, Presenting Japanese Buddhism to the West (2003)',
    recallAnchor: '1889 Olcott in Japan → 1891 Maha Bodhi → 1950 WFB: steamships & print forged "World Buddhism" out of isolated lineages.',
  },

  // Subfield 3: Anagārika Dharmapala & "Protestant Buddhism"
  {
    id: 'bodh-gaya-mahabodhi-reclamation',
    name: 'Bodh Gaya Mahābodhi Reclamation & The Maha Bodhi Society (1891)',
    tier: 'Basic',
    subfield: 'dharmapala-protestant-buddhism',
    definition:
      'Horrified in January 1891 to find the Mahābodhi Temple at Bodh Gaya controlled by a Śaiva Hindu *mahant* and neglected as a pilgrimage center, Dharmapala founded the Maha Bodhi Society in Colombo (May 1891) to restore Buddhist stewardship over the site of the Buddha’s awakening.',
    intuitiveAnalogy:
      'Launching a transnational legal, diplomatic, and media campaign to reclaim a tradition’s abandoned birthplace—turning a forgotten ruin into the symbolic capital of a global faith.',
    mechanism:
      'Inspired by Edwin Arnold’s *Daily Telegraph* articles, Dharmapala mobilized transnational support from Burma, Japan, Thailand, and the West, framed Bodh Gaya as the "Jerusalem of Buddhism," and fought decades-long court battles (culminating only after his death in the 1949 Bodh Gaya Temple Act).',
    nuanceAndEdgeCases:
      'As Alan Trevithick documents, the dispute wasn’t simple Hindu-vs-Buddhist hatred: British colonial property law favored the *mahant*, and Hindu nationalists like Swami Vivekananda and later Congress figures held ambivalent views on Buddha as an *avatāra* of Viṣṇu versus Buddhist autonomy.',
    argueAndTeachPlaybook:
      'Show how Dharmapala’s Bodh Gaya campaign transformed Indian sacred geography into an international Buddhist homeland, directly paving the way for modern pilgrimage and Ambedkar’s later Indian revival.',
    linkedConceptIds: ['dharmapala-anagarika-ideal', 'pan-buddhist-ecumenical-turn', 'chicago-parliament-1893'],
    linkedSuiteIds: ['ambedkar-navayana-liberation', 'councils-and-canonization'],
    primarySource: 'Anagārika Dharmapala, Maha Bodhi Journal (est. 1892); Alan Trevithick, The Revival of Buddhist Pilgrimage at Bodh Gaya (2006)',
    recallAnchor: 'Jan 1891 Bodh Gaya shock → May 1891 Maha Bodhi Society → global pan-Buddhist pilgrimage homeland.',
  },
  {
    id: 'chicago-parliament-1893',
    name: '1893 World’s Parliament of Religions (Chicago)',
    tier: 'Basic',
    subfield: 'dharmapala-protestant-buddhism',
    definition:
      'At the 1893 Chicago World’s Parliament of Religions, Anagārika Dharmapala (representing Theravāda/Maha Bodhi) and Zen master Soyen Shaku presented Buddhism to an enthralled Western public as a rational, compassionate, evolutionary world religion free of priestcraft.',
    intuitiveAnalogy:
      'The global debut stage where Asian Buddhists stopped being passive specimens in Western anthropology lectures and seized the microphone in Chicago.',
    mechanism:
      'Dharmapala’s address "The World’s Debt to Buddha" highlighted universal brotherhood, temperance, animal compassion, and scientific causality, winning American converts (like C.T. Strauss, the first Westerner to take *pañcasīla* on U.S. soil) and publisher Paul Carus’s patronage.',
    nuanceAndEdgeCases:
      'Yet the Chicago Parliament was organized by liberal Protestants on Christian triumphalist assumptions; to be heard, Dharmapala and Soyen Shaku strategically muted ritual, monastic hierarchy, and cosmology to resonate with Western liberal anxieties.',
    argueAndTeachPlaybook:
      'Pair Dharmapala (1893 Chicago) with Soyen Shaku (whose student D.T. Suzuki later shaped Zen modernism) to show how Theravāda and Japanese Rinzai parallel-engineered modernist Buddhism on the exact same Chicago stage.',
    linkedConceptIds: ['dharmapala-anagarika-ideal', 'scientific-buddhism-apologetics', 'pan-buddhist-ecumenical-turn'],
    linkedSuiteIds: ['chan-and-zen-philosophy', 'japanese-modern-kyoto'],
    primarySource: 'Anagārika Dharmapala, "The World’s Debt to Buddha" (1893); J.H. Barrows, The World’s Parliament of Religions (1893)',
    recallAnchor: 'Chicago 1893: Dharmapala & Soyen Shaku frame Buddhism as scientific, universalist, anti-dogmatic world religion.',
  },
  {
    id: 'monastic-lay-boundary-collapse',
    name: 'Laicization & Collapse of the Monastic–Lay Soteriological Boundary',
    tier: 'Intermediate',
    subfield: 'dharmapala-protestant-buddhism',
    definition:
      'A defining structural hallmark of Protestant Buddhism: breaking the premodern Theravāda division of labor—where monks pursued *nirvāṇa* via celibate study while laity pursued *puñña* (merit) for good rebirth—by insisting laypeople can and should meditate and aim directly for liberation.',
    intuitiveAnalogy:
      'Abolishing the medieval gulf between Latin-reading clergy and pew-sitting laity so every citizen becomes their own monk-scientist in the living room.',
    mechanism:
      'Dharmapala championed vernacular literacy, lay meditation manuals, and lay leadership of Buddhist institutions (YMBA, Maha Bodhi), declaring that a pious, active householder practicing meditation and social service was spiritually superior to a "lazy, ritualistic" temple monk.',
    nuanceAndEdgeCases:
      'Gombrich and Obeyesekere point out that Dharmapala’s anti-clerical rhetoric paradoxically weakened traditional monastic authority while elevating the laity’s moral burden—expecting householders to uphold quasi-monastic purity without monastic seclusion.',
    argueAndTeachPlaybook:
      'Compare traditional *dāna–puñña* reciprocity (laity feed monks → monks generate merit/preserve texts) with Protestant Buddhism’s individualized lay nirvāṇa-seeking.',
    linkedConceptIds: ['protestant-buddhism-thesis', 'dharmapala-anagarika-ideal', 'ledi-sayadaw-laicization'],
    linkedSuiteIds: ['early-buddhist-praxis', 'theravada-abhidhamma'],
    primarySource: 'Richard Gombrich & Gananath Obeyesekere, Buddhism Transformed (1988), Ch. 6',
    recallAnchor: 'Premodern: monks → nirvāṇa, laity → merit (puñña). Protestant Buddhism: laity claim direct nirvāṇic meditation.',
  },
  {
    id: 'sinhala-ethnonationalist-buddhism',
    name: 'Dharmapala’s Sinhala Ethno-Nationalism & Anti-Colonial Polemic',
    tier: 'Advanced',
    subfield: 'dharmapala-protestant-buddhism',
    definition:
      'Alongside his universalist outreach in Chicago and London, Dharmapala’s vernacular Sinhala writings (*Sinhala Bauddhaya*, est. 1906) fused Buddhism with Sinhala-Aryan ethnic pride, mourning the island’s "loss" to British, Christian, Muslim, and Tamil outsiders.',
    intuitiveAnalogy:
      'Two broadcasts on different frequencies: cosmopolitan universalism in English for London/Chicago, and fierce cultural-nationalist mobilization in Sinhala for Colombo.',
    mechanism:
      'Drawing on the *Mahāvaṃsa* trope of Sri Lanka as *Dhammadīpa* (island of the Dharma), Dharmapala urged Sinhalese to boycott foreign alcohol, meat, and Christian names, turning religious purity into nationalist resistance against colonial dispossession.',
    nuanceAndEdgeCases:
      'Scholars like H.L. Seneviratne (*The Work of Kings*, 1999) trace how Dharmapala’s militant ethno-nationalist rhetoric—though originally aimed at British colonial arrogance—later supplied ideological fuel for post-independence Sinhala-Buddhist majoritarianism and ethnic conflict.',
    argueAndTeachPlaybook:
      'Refuse sanitized hagiography: show students both Dharmapala’s anti-imperial courage and the exclusionary ethno-nationalist shadow side in his vernacular press.',
    linkedConceptIds: ['dharmapala-anagarika-ideal', 'protestant-buddhism-thesis', 'gihi-vinaya-bourgeois-ethics'],
    linkedSuiteIds: ['councils-and-canonization'],
    primarySource: 'Anagārika Dharmapala, Sinhala Bauddhaya essays; H.L. Seneviratne, The Work of Kings (1999)',
    recallAnchor: 'Two registers: English cosmopolitan universalist vs. Sinhala Bauddhaya ethno-nationalist Dhammadīpa.',
  },
  {
    id: 'gihi-vinaya-bourgeois-ethics',
    name: 'Gihi Vinaya & This-Worldly Asceticism',
    tier: 'Intermediate',
    subfield: 'dharmapala-protestant-buddhism',
    definition:
      'Dharmapala’s 1898 Sinhala pamphlet *Gihi Vinaya* ("Lay Discipline") codified over 200 rules of table manners, hygiene, dress, sobriety, marital fidelity, and frugality—an almost Weberian "this-worldly asceticism" tailoring Buddhist lay life to bourgeois colonial modernity.',
    intuitiveAnalogy:
      'Merging the Pāli *Sigālovāda Sutta* with a Victorian etiquette handbook to forge disciplined, respectable anti-colonial citizens.',
    mechanism:
      'Instead of merely forbidding killing or stealing, *Gihi Vinaya* regulated how one chewed food, spoke to servants, kept accounts, and dressed modestly, countering missionary depictions of Sinhala society as morally lax while instilling middle-class urban discipline.',
    nuanceAndEdgeCases:
      'Gananath Obeyesekere emphasized that this bourgeois moralism sidelined ecstatic village *pūjā*, spirit possession, and folk healing cults, pushing middle-class urban Buddhists toward sober, rationalized domestic respectability.',
    argueAndTeachPlaybook:
      'Connect *Gihi Vinaya* directly to Max Weber’s *Protestant Ethic* thesis: why did Gombrich and Obeyesekere call this "Protestant Buddhism"? Look at Dharmapala’s sober, hard-working, anti-indulgent lay code.',
    linkedConceptIds: ['protestant-buddhism-thesis', 'monastic-lay-boundary-collapse', 'detraditionalization-individualism'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Anagārika Dharmapala, Gihi Vinaya (1898); Gananath Obeyesekere, "Personal Identity and Cultural Crisis" (1972)',
    recallAnchor: '1898 Gihi Vinaya: 200+ Victorian-Buddhist rules of hygiene, sobriety & frugality = Weberian this-worldly asceticism.',
  },

  // Subfield 4: Burmese Mass Vipassanā & Laicization Movement
  {
    id: 'konbaung-fall-sasana-crisis',
    name: 'Fall of the Konbaung Monarchy (1885) & The Sāsana Survival Crisis',
    tier: 'Basic',
    subfield: 'burmese-mass-vipassana',
    definition:
      'When British forces exiled King Thibaw Min in 1885 and abolished the Konbaung throne, Burmese Buddhists lost their *dhammarāja*—the traditional royal protector of the *sāsana*—igniting widespread dread that the Buddha’s Dharma would rapidly vanish from Burma.',
    intuitiveAnalogy:
      'Imagine a library network whose sole patron-king is suddenly deported by a foreign empire; the librarians rush to photocopy every rare scroll and hand copies to every citizen in the street.',
    mechanism:
      'Under British colonial policy refusing to appoint a *thathanabaing* (royal monastic patriarch) with full authority, discipline faltered and Christian mission schools expanded; Burmese monks concluded that if kings could no longer guard the Dharma, ordinary lay men and women must internalize *Abhidhamma* and *vipassanā* themselves.',
    nuanceAndEdgeCases:
      'As Erik Braun emphasizes, mass lay meditation was NOT born from modern secular individualism—it was an urgent, deeply traditionalist rescue mission to arrest the cosmic decline of the *sāsana* (*sāsana-kāladāna*).',
    argueAndTeachPlaybook:
      'Reframe the origin story of global mindfulness: people sit in silent retreats in Massachusetts and Sydney today because Burmese monks panicked in 1885 over losing their king.',
    linkedConceptIds: ['ledi-sayadaw-laicization', 'mingun-jetawun-satipatthana', 'mahasi-noting-dry-insight'],
    linkedSuiteIds: ['councils-and-canonization', 'theravada-abhidhamma'],
    primarySource: 'Erik Braun, The Birth of Insight (2013), Ch. 1–2; Alicia Turner, Saving Buddhism (2014)',
    recallAnchor: '1885 exile of King Thibaw → no Dhammarāja → existential fear for sāsana → mass lay Abhidhamma & vipassanā.',
  },
  {
    id: 'mingun-jetawun-satipatthana',
    name: 'Mingun Jetawun Sayadaw (U Nārada) & Pure Satipaṭṭhāna Method',
    tier: 'Intermediate',
    subfield: 'burmese-mass-vipassana',
    definition:
      'Burmese meditation master Mingun Jetawun Sayadaw (U Nārada, 1868–1955) pioneered an intense, austere method of direct mindfulness (*satipaṭṭhāna*) emphasizing unbroken observation of bodily movements, abdominal sensations, and mental states without prior *jhāna* mastery.',
    intuitiveAnalogy:
      'Replacing a multi-year preparatory conservatory before touching an instrument with immediate, high-intensity ear-training on every single note played in real time.',
    mechanism:
      'Synthesizing the *Mahāsatipaṭṭhāna Sutta* (DN 22) with Abhidhamma momentariness, U Nārada trained disciples—most famously Mahāsī Sayadaw—to maintain continuous bare attention (*sati*) across posture changes, walking, and bodily discomfort, breaking conceptual *paññatti* down into fleeting *nāma-rūpa* processes.',
    nuanceAndEdgeCases:
      'While Ledi Sayadaw had popularized lay *Abhidhamma* study societies and *vipassanā* theory through print, Mingun Jetawun forged the intensive retreat-center pedagogy of strict bodily noting later standardized by Mahāsī.',
    argueAndTeachPlaybook:
      'Trace the pedagogical genealogy cleanly: Ledi Sayadaw (textual/Abhidhamma democratization) and Mingun Jetawun (intensive bare *satipaṭṭhāna* practice) converge to launch the 20th-century global insight movement.',
    linkedConceptIds: ['mahasi-noting-dry-insight', 'ledi-sayadaw-laicization', 'konbaung-fall-sasana-crisis'],
    linkedSuiteIds: ['early-buddhist-praxis', 'theravada-abhidhamma'],
    primarySource: 'U Nārada (Mingun Jetawun Sayadaw) lineage accounts; Jack Kornfield, Living Buddhist Masters (1977)',
    recallAnchor: 'Mingun Jetawun (U Nārada): unbroken bare satipaṭṭhāna noting without prior jhāna → direct teacher of Mahāsī Sayadaw.',
  },
  {
    id: 'u-ba-khin-imc-body-scan',
    name: 'Saya Thetgyi, U Ba Khin & The International Meditation Centre',
    tier: 'Intermediate',
    subfield: 'burmese-mass-vipassana',
    definition:
      'Drawing on Ledi Sayadaw’s lay disciple Saya Thetgyi, Burmese Accountant-General U Ba Khin (1899–1971) founded the International Meditation Centre (IMC) in Rangoon (1952), developing a structured 10-day method pairing *ānāpānasati* focus with systematic head-to-toe body-scanning of *vedanā* (subtle physical sensations).',
    intuitiveAnalogy:
      'A high-level civil servant designing a 10-day executive intensive lab where busy lay professionals can verify *anicca* directly in their own nervous system sensations.',
    mechanism:
      'U Ba Khin grounded his pedagogy in Ledi’s *Abhidhamma* theory of *kalāpas* (subatomic material clusters arising and passing away), teaching students to cultivate concentrated *samādhi* at the nostrils (*ānāpāna*) before sweeping awareness systematically across the body to observe *anicca* in *vedanā* without craving or aversion.',
    nuanceAndEdgeCases:
      'Unlike Mahāsī’s "dry-insight" verbal/mental noting of rising-falling abdomen and wandering thoughts, U Ba Khin’s lineage prohibited mental labeling and prioritized sustained sensation-scanning rooted in deeper *samādhi* stability.',
    argueAndTeachPlaybook:
      'Contrast Burma’s two great lay-meditation exports side-by-side: Mahāsī Sayadaw (monastic-led, mental noting, rising/falling abdomen) vs. U Ba Khin/Goenka (lay-led, no verbal noting, *ānāpāna* + body-scan of *vedanā*).',
    linkedConceptIds: ['goenka-nonsectarian-art-of-living', 'ledi-sayadaw-laicization', 'mahasi-noting-dry-insight'],
    linkedSuiteIds: ['early-buddhist-praxis', 'theravada-abhidhamma'],
    primarySource: 'Sayagyi U Ba Khin, What Buddhism Is (1951) & The Essentials of Buddha Dhamma in Meditative Practice',
    recallAnchor: 'Ledi → Saya Thetgyi → U Ba Khin (IMC 1952): 10-day format, ānāpāna + body-scan of vedanā & anicca.',
  },
  {
    id: 'goenka-nonsectarian-art-of-living',
    name: 'S.N. Goenka’s Secularized, Non-Sectarian Global Vipassanā',
    tier: 'Basic',
    subfield: 'burmese-mass-vipassana',
    definition:
      'Burmese-born Indian industrialist Satya Narayan Goenka (1924–2013), authorized by U Ba Khin, exported 10-day *vipassanā* courses to India (1969) and worldwide, stripping away overtly religious ritual and presenting Dhamma as a universal, non-sectarian "art of living" compatible with any faith.',
    intuitiveAnalogy:
      'Decanting an ancient medicinal elixir out of ornate ceremonial temple flasks into standardized clinical bottles labeled "Universal Human Hygiene—No Conversion Required."',
    mechanism:
      'Goenka retained traditional Theravāda structural elements (Five Precepts, *sīla–samādhi–paññā*, *mettā* chanting, donation-only *dāna* economy, audio Pāli chants) while reframing them through modern scientific and anti-sectarian rhetoric: Dhamma is universal law of mind-matter (*nāma–rūpa*), not an organized "-ism."',
    nuanceAndEdgeCases:
      'Critics note a paradox: Goenka’s courses vehemently reject "sectarianism" while quietly asserting that *only* his specific 10-day body-scanning technique preserves the pristine, uncorrupted *vipassanā* lost everywhere outside Burma.',
    argueAndTeachPlaybook:
      'Examine how Goenka bridged East and West: his anti-sectarian framing initially helped conservative Hindus in India accept Buddhist meditation without feeling they were converting away from Hinduism.',
    linkedConceptIds: ['u-ba-khin-imc-body-scan', 'demythologization-engine', 'psychologization-therapeutic-dharma'],
    linkedSuiteIds: ['neuroscience-secular-ai-now'],
    primarySource: 'S.N. Goenka, The Discourse Summaries (10-Day Vipassana Course); William Hart, The Art of Living (1987)',
    recallAnchor: 'Goenka (1969+): U Ba Khin method globalized as "non-sectarian Art of Living"—dāna-funded yet anti-ritualist.',
  },
  {
    id: 'sixth-council-state-meditation',
    name: 'U Nu, The Sixth Buddhist Council & State-Sponsored Vipassanā',
    tier: 'Advanced',
    subfield: 'burmese-mass-vipassana',
    definition:
      'Post-independence Burmese Prime Minister U Nu institutionalized Mahāsī Sayadaw’s *vipassanā* movement at the state level (founding the Sasana Yeiktha in 1949 and convening the 1954–1956 Sixth Buddhist Council), turning lay meditation into a civic duty of postcolonial Buddhist nation-building.',
    intuitiveAnalogy:
      'A newly independent nation making daily meditation retreats part of public citizenship—much as other nations build civic monuments or national sports.',
    mechanism:
      'As Ingrid Jordt (*Burma’s Mass Lay Meditation Movement*, 2007) documents, U Nu’s government granted civil servants paid meditation leave and established hundreds of Mahāsī branch centers, forging a "mass laity" whose personal meditative purity (*sīla–paññā*) validated state sovereignty and attracted Western pioneers like Joseph Goldstein, Jack Kornfield, and Sharon Salzberg.',
    nuanceAndEdgeCases:
      'Even after Ne Win’s 1962 military coup ended parliamentary democracy, mass meditation networks continued to flourish as an alternative moral sphere capable of checking—or legitimating—political authority.',
    argueAndTeachPlaybook:
      'Dismantle the myth that Western Insight Meditation (IMS, Spirit Rock) dropped straight out of timeless forests: it emerged via postcolonial Burmese state-backed urban centers in 1950s–1970s Rangoon.',
    linkedConceptIds: ['mahasi-noting-dry-insight', 'konbaung-fall-sasana-crisis', 'pan-buddhist-ecumenical-turn'],
    linkedSuiteIds: ['councils-and-canonization', 'engaged-buddhism-ecophilosophy'],
    primarySource: 'Ingrid Jordt, Burma’s Mass Lay Meditation Movement (2007); Donald Swearer, The Buddhist World of Southeast Asia',
    recallAnchor: '1949–1956 U Nu + Mahāsī Thathana Yeiktha + Sixth Council → state-backed mass vipassanā → Western IMS lineage.',
  },

  // Subfield 5: Taixu’s Renjian Fojiao (Buddhism for the Human World)
  {
    id: 'miaochan-xingxue-temple-crisis',
    name: 'Miaochan Xingxue (Temple-Property Confiscation) & Republican Crisis',
    tier: 'Basic',
    subfield: 'taixu-renjian-fojiao',
    definition:
      'Beginning with late-Qing reformer Zhang Zhidong’s 1898 proposal and escalating into 1920s Kuomintang campaigns, *miaochan xingxue* ("convert temple property to build modern schools") threatened to strip Chinese monasteries of their land and relevance as "parasitic superstition."',
    intuitiveAnalogy:
      'A municipal government announcing it will seize neighborhood churches as "unproductive antiques" unless they convert into public clinics and schools.',
    mechanism:
      'Faced with secular nationalist intellectuals (like Hu Shi and Chen Duxiu) and Christian YMCAs running prestigious modern hospitals and universities, Taixu realized Chinese Buddhism could not survive on imperial patronage or funerary fees—it had to prove civic, intellectual, and humanitarian vitality.',
    nuanceAndEdgeCases:
      'Not all reformers responded alike: while Taixu pushed radical structural modernization, layman Ouyang Jingwu established the China Inner Studies Institute (*Zhina Neixueyuan*, 1922) focusing on critical philological Yogācāra scholarship.',
    argueAndTeachPlaybook:
      'Show the structural parallel across Asia: just as British rule in Burma (1885) sparked Ledi’s lay *vipassanā*, Republican anti-clericalism in China (1910s–20s) sparked Taixu’s *renjian fojiao*.',
    linkedConceptIds: ['taixu-renjian-fojiao', 'taixu-three-revolutions', 'guishen-vs-rensheng-fojiao'],
    linkedSuiteIds: ['chinese-buddhist-schools'],
    primarySource: 'Holmes Welch, The Buddhist Revival in China (1968); Don A. Pittman, Toward a Modern Chinese Buddhism (2001)',
    recallAnchor: 'Miaochan xingxue (1898–1920s): temple confiscation threat forced Chinese Buddhism to prove living social & educational worth.',
  },
  {
    id: 'taixu-three-revolutions',
    name: 'Taixu’s "Three Revolutions" & Sangha Modernization',
    tier: 'Intermediate',
    subfield: 'taixu-renjian-fojiao',
    definition:
      'Master Taixu (1890–1947) proposed an ambitious "Three Revolutions" (*san da geming*) in Chinese Buddhism: revolutionizing monastic organization (*jiaozhi*), monastic property (*jiaochan*), and doctrinal education (*jiaoli*) to end hereditary temple commercialism.',
    intuitiveAnalogy:
      'Attempting to transform a feudal guild of independent family chapels into a modern, accredited university system and social-service federation.',
    mechanism:
      'Through modern seminaries like the Wuchang Buddhist Institute (*Wuchang Foxueyuan*, 1922) and the journal *Haichaoyin* (Sound of the Sea Tide), Taixu replaced rote monastic memorization with comparative philosophy, foreign languages, science, and public preaching, while proposing a meritocratic national Buddhist Association.',
    nuanceAndEdgeCases:
      'Don Pittman (*Toward a Modern Chinese Buddhism*, 2001) documents that Taixu’s organizational reforms largely failed during his lifetime due to fierce opposition from conservative abbots like Yuanying and Pure Land patriarch Yinguang; his lasting triumph was educational and ideological, carried out by his students in Taiwan.',
    argueAndTeachPlaybook:
      'Distinguish institutional failure from ideological triumph: Taixu couldn’t centralize mainland monasteries in the 1920s, yet his Wuchang seminary graduates reshaped all of East Asian Buddhism.',
    linkedConceptIds: ['taixu-renjian-fojiao', 'miaochan-xingxue-temple-crisis', 'taiwan-four-great-mountains'],
    linkedSuiteIds: ['chinese-buddhist-schools'],
    primarySource: 'Taixu, "Zhengli sengqie zhidu lun" (1915/1927) & Taixu Dashi Quanshu; Don Pittman (2001)',
    recallAnchor: 'Taixu’s Three Revolutions (organization, property, doctrine) + Wuchang 1922: stalled politically, triumphed via disciples.',
  },
  {
    id: 'guishen-vs-rensheng-fojiao',
    name: 'Critique of Guishen Fojiao ("Buddhism for Ghosts") & Shift to Rensheng Fojiao',
    tier: 'Intermediate',
    subfield: 'taixu-renjian-fojiao',
    definition:
      'Taixu fiercely attacked late-imperial Chinese Buddhism’s economic dependence on paid funerary rituals and ghost-appeasement (*guishen fojiao*, "Buddhism for ghosts and spirits" / *siren fojiao*, "Buddhism for the dead"), proposing instead *rensheng fojiao* ("Buddhism for Human Life") and *renjian fojiao*.',
    intuitiveAnalogy:
      'A physician rebuking colleagues who only sell expensive embalming rites instead of teaching living citizens how to heal and flourish.',
    mechanism:
      'In Taixu’s diagnosis, reducing monks to liturgical undertakers alienated educated youth and invited secular ridicule; grounding ethics in the Five Precepts and Ten Good Deeds within present human existence restored Mahāyāna’s true Bodhisattva trajectory (*rencheng fojiao*: human ethical perfection as the basis of Buddhahood).',
    nuanceAndEdgeCases:
      'Crucially, Taixu did NOT deny rebirth or pure lands (contra secular materialists); rather, he insisted that because the human realm is the decisive pivot of the six destinies, perfecting human moral conduct (*rencheng*) is the indispensable gateway to Bodhisattvahood.',
    argueAndTeachPlaybook:
      'Emphasize Taixu’s famous couplet: "To achieve Buddhahood, first perfect humanity" (*Yang cheng Fodao, xian wan rende*)—traditional six-realms cosmology intact, but existential priority radically shifted to human ethics.',
    linkedConceptIds: ['taixu-renjian-fojiao', 'renjian-jingtu-pure-land-on-earth', 'human-buddha-anti-deification'],
    linkedSuiteIds: ['chinese-buddhist-schools', 'chan-and-zen-philosophy'],
    primarySource: 'Taixu, "Rensheng fojiao de shuoming" (1928) & "Zenyang lai jianshe renjian fojiao" (1933)',
    recallAnchor: 'Anti-guishen fojiao (funeral commercialism) → rensheng/renjian fojiao: "To become Buddha, first perfect human character."',
  },
  {
    id: 'renjian-jingtu-pure-land-on-earth',
    name: 'Renjian Jingtu (Pure Land in the Human World)',
    tier: 'Intermediate',
    subfield: 'taixu-renjian-fojiao',
    definition:
      'Reinterpreting the *Vimalakīrti Nirdeśa Sūtra* maxim "when the mind is pure, the Buddha-land is pure," Taixu formulated *renjian jingtu* ("Pure Land in the Human Realm")—shifting Pure Land aspiration from passive post-mortem rebirth in Amitābha’s Sukhāvatī toward building an ethical, compassionate society on earth.',
    intuitiveAnalogy:
      'Refusing to treat Earth as a dilapidated waiting room for a future paradise, and instead renovating the waiting room itself into a clinic, school, and sanctuary.',
    mechanism:
      'In his 1926 essay "Jianshe renjian jingtu lun" (On Building a Pure Land in the Human World), Taixu bridged Mahāyāna *bodhicitta* with modern civic reconstruction, framing hospitals, cooperatives, disaster relief, and moral education as concrete stages of Buddha-field purification (*jingfo guotu*).',
    nuanceAndEdgeCases:
      'Conservative Pure Land masters like Yinguang sharply pushed back, warning that substituting social engineering for Amitābha-recitation (*nianfo*) risked trapping practitioners in *saṃsāra* without genuine liberation from rebirth.',
    argueAndTeachPlaybook:
      'Compare Taixu’s *renjian jingtu* with Huineng’s *Platform Sūtra* ("the Western Pure Land is not far; purify the mind")—showing how Taixu took an ancient Chan interiorization and socialized it into public institutions.',
    linkedConceptIds: ['taixu-renjian-fojiao', 'guishen-vs-rensheng-fojiao', 'taiwan-four-great-mountains'],
    linkedSuiteIds: ['chinese-buddhist-schools', 'engaged-buddhism-ecophilosophy'],
    primarySource: 'Taixu, "Jianshe renjian jingtu lun" (1926); Vimalakīrti Nirdeśa Sūtra Ch. 1',
    recallAnchor: '1926 Jianshe renjian jingtu lun: Vimalakīrti’s pure-mind Buddha-land recast as active social-ethical Earth-building.',
  },
  {
    id: 'taiwan-four-great-mountains',
    name: 'Taiwanese Legacy: Tzu Chi, Fo Guang Shan & Dharma Drum Mountain',
    tier: 'Basic',
    subfield: 'taixu-renjian-fojiao',
    definition:
      'After 1949, Taixu’s vision of *renjian fojiao* blossomed in Taiwan through powerhouse transnational movements: Ven. Cheng Yen’s Tzu Chi Foundation (1966), Master Hsing Yun’s Fo Guang Shan (1967), and Master Sheng Yen’s Dharma Drum Mountain (1989).',
    intuitiveAnalogy:
      'Three distinct branches grown from Taixu’s seed: one specializing in global medical-disaster compassion, one in cultural-educational outreach, and one in contemplative Chan ecological renewal.',
    mechanism:
      'Each adapted *renjian fojiao* differently: Cheng Yen mobilized millions of lay volunteers (especially women) in global charity, hospitals, and recycling ("Bodhisattvas in action"); Hsing Yun institutionalized Humanistic Buddhism across universities and temples worldwide; Sheng Yen fused Chan/Taixu/Yinshun into "Protecting the Spiritual Environment."',
    nuanceAndEdgeCases:
      'Scholars like Stuart Chandler and Richard Madsen note an internal tension in Taiwanese Humanistic Buddhism: immense charitable efficiency and civic respectability can occasionally risk muting radical structural critique of capitalism or authoritarian politics.',
    argueAndTeachPlaybook:
      'Show students that *renjian fojiao* is not a minor footnote—Tzu Chi, Fo Guang Shan, and Dharma Drum represent one of the largest, best-organized Buddhist modernizations on Earth.',
    linkedConceptIds: ['taixu-renjian-fojiao', 'renjian-jingtu-pure-land-on-earth', 'yinshun-neo-madhyamaka-return'],
    linkedSuiteIds: ['engaged-buddhism-ecophilosophy', 'chan-and-zen-philosophy'],
    primarySource: 'Hsing Yun, Humanistic Buddhism: Holding True to the Original Intents of Buddha; Richard Madsen, Democracy’s Dharma (2007)',
    recallAnchor: 'Taixu → Taiwan: Cheng Yen (Tzu Chi 1966 charity), Hsing Yun (FGS 1967 outreach), Sheng Yen (DDM 1989 Chan-ecology).',
  },

  // Subfield 6: Yinshun’s Neo-Madhyamaka Return
  {
    id: 'yinshun-three-streams-panjiao',
    name: 'Yinshun’s Three-Stream Panjiao of Indian Mahāyāna',
    tier: 'Expert',
    subfield: 'yinshun-neo-madhyamaka',
    definition:
      'Breaking from traditional Chinese *panjiao* hierarchies (Tiantai’s Five Periods, Huayan’s Five Teachings) that placed East Asian *tathāgatagarbha* syncretism at the apex, Ven. Yinshun divided Indian Mahāyāna into three doctrinal streams, crowning Nāgārjuna’s *Xingkong weiming lun* as the philosophical summit.',
    intuitiveAnalogy:
      'Redrawing the subway map of Mahāyāna so the central hub isn’t late Chinese metaphysical synthesis, but Nāgārjuna’s razor-sharp Madhyamaka directly connected to the early Āgamas.',
    mechanism:
      'Yinshun classified Mahāyāna into: (1) *Xingkong weiming lun* (性空唯名論 — "Emptiness of Intrinsic Nature and Mere Designation," i.e., Prajñāpāramitā & Nāgārjuna), (2) *Xuwang weishi lun* (虛妄唯識論 — "Illusory Mind-Only," i.e., Asaṅga–Vasubandhu Yogācāra), and (3) *Zhenchang weixin lun* (真常唯心論 — "True Permanent Mind-Only," i.e., *Tathāgatagarbha* & *Awakening of Faith*).',
    nuanceAndEdgeCases:
      'Unlike Japan’s later *Hihan Bukkyō* (Critical Buddhism of Hakamaya and Matsumoto, who outright rejected *tathāgatagarbha* as "non-Buddhist"), Yinshun still recognized *zhenchang weixin* as a skillful Mahāyāna expedient (*upāya*) for timid practitioners—while refusing to grant it ultimate status over *śūnyatā*.',
    argueAndTeachPlaybook:
      'Compare Yinshun’s 3-stream *panjiao* directly with classical Huayan’s 5-teaching *panjiao* (Suite 15) and Japanese Critical Buddhism (Suite 18)—it is one of modern Asian philosophy’s sharpest hermeneutical coups.',
    linkedConceptIds: ['yinshun-neo-madhyamaka-return', 'zhenchang-weixin-atman-critique', 'emptiness-dependent-origination-identity'],
    linkedSuiteIds: ['chinese-buddhist-schools', 'tathagatagarbha-synthesis', 'nagarjuna-madhyamaka'],
    primarySource: 'Yinshun, Yindu zhi Fojiao (印度之佛教, 1942) & Zhongguan jinlun (中觀今論, 1949)',
    recallAnchor: 'Yinshun’s 3 Streams: (1) Xingkong weiming [summit], (2) Xuwang weishi, (3) Zhenchang weixin [provisional upāya].',
  },
  {
    id: 'zhenchang-weixin-atman-critique',
    name: 'Yinshun’s Critique of Zhenchang Weixin ("True Permanent Mind")',
    tier: 'Expert',
    subfield: 'yinshun-neo-madhyamaka',
    definition:
      'In *Rulaizang zhi yanjiu* (Study of Tathāgatagarbha, 1981) and earlier essays, Yinshun argued that East Asian Buddhism’s dominant reliance on *Tathāgatagarbha* and the *Awakening of Faith* (*Dasheng qixin lun*) risked smuggling an eternal, substantialist *Ātman* back into Buddhism.',
    intuitiveAnalogy:
      'Warning a mountaineer that if you call the peak "Eternal Pure Mind" instead of "Dependent Emptiness," people will secretly start worshipping an Indian cosmic Soul under a Buddhist name.',
    mechanism:
      'Yinshun traced how late Indian *Tathāgatagarbha* texts (like *Ratnagotravibhāga* and *Laṅkāvatāra*) used positive, quasi-substantialist terms (*nitya*, *sukha*, *ātman*, *śubha* — permanence, bliss, true self, purity) as pedagogical *upāya* to comfort those terrified of emptiness—which Chinese Tiantai, Huayan, and Chan then ontologized into an immutable cosmic Ground.',
    nuanceAndEdgeCases:
      'Yinshun’s critique provoked fierce backlash from conservative Taiwanese masters and *Awakening of Faith* defenders, who accused him of diminishing Chan and Pure Land orthodoxy; yet he consistently maintained that even the *Mahāparinirvāṇa Sūtra* explicitly defines Buddha-nature as a skillful bridge back to emptiness.',
    argueAndTeachPlaybook:
      'Use Yinshun to illuminate why the *tathāgatagarbha* debate wasn’t solely a Tibetan *rangtong/shentong* affair—it erupted equally fiercely in 20th-century Chinese/Taiwanese Buddhism.',
    linkedConceptIds: ['yinshun-three-streams-panjiao', 'yinshun-neo-madhyamaka-return', 'samyuktagama-buddhavacana-anchor'],
    linkedSuiteIds: ['tathagatagarbha-synthesis', 'tibetan-scholasticism', 'chinese-buddhist-schools'],
    primarySource: 'Yinshun, Rulaizang zhi yanjiu (如來藏之研究, 1981); Bingenheimer, "Writing History of Buddhist Thought in the 20th Century"',
    recallAnchor: 'Yinshun: Zhenchang weixin ("True Permanent Mind") = pedagogical upāya mistaken by Chinese schools for an Ātman-like Absolute.',
  },
  {
    id: 'samyuktagama-buddhavacana-anchor',
    name: 'Return to the Saṃyuktāgama (Za Ahanjing) as Doctrinal Anchor',
    tier: 'Advanced',
    subfield: 'yinshun-neo-madhyamaka',
    definition:
      'In an unprecedented move within Chinese Mahāyāna—which historically dismissed the Āgamas as "Hīnayāna"—Yinshun elevated the *Saṃyuktāgama* (*Za Ahanjing*, T99) as the earliest, truest fountainhead (*benyuan*) of all Buddhist philosophy.',
    intuitiveAnalogy:
      'A brilliant classical architect urging modern builders to quit obsessing over baroque rooftop gargoyles and inspect the original load-bearing foundation stones.',
    mechanism:
      'Through meticulous textual criticism (*Yuanshi Fojiao shengdian zhi jicheng*, 1971), Yinshun demonstrated that the *Saṃyuktāgama*’s core teachings on the aggregates, sense spheres, and *pratītyasamutpāda* contain the exact philosophical DNA that Nāgārjuna later defended in the *Mūlamadhyamakakārikā* against Abhidharma essentialism.',
    nuanceAndEdgeCases:
      'Yinshun was NOT turning into a Theravāda exclusionist: he fiercely critiqued both narrow Hīnayāna literalism and inflated Chinese metaphysical syncretism, arguing that authentic Mahāyāna grows organically *out of* Āgama dependent origination rather than contradicting it.',
    argueAndTeachPlaybook:
      'Show the structural elegance of Yinshun’s bridge: Āgamas (Early Buddhism) + Nāgārjuna (Madhyamaka) = one continuous anti-essentialist lineage.',
    linkedConceptIds: ['yinshun-neo-madhyamaka-return', 'emptiness-dependent-origination-identity', 'human-buddha-anti-deification'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'nagarjuna-madhyamaka'],
    primarySource: 'Yinshun, Fofa gailun (佛法概論, 1949) & Yuanshi Fojiao shengdian zhi jicheng (1971)',
    recallAnchor: 'Yinshun’s revolution in Chinese Mahāyāna: Za Ahanjing (Saṃyuktāgama) is the living root of Nāgārjuna’s Madhyamaka.',
  },
  {
    id: 'emptiness-dependent-origination-identity',
    name: 'Prāsaṅgika Identity of Pratītyasamutpāda and Śūnyatā',
    tier: 'Advanced',
    subfield: 'yinshun-neo-madhyamaka',
    definition:
      'Following Nāgārjuna’s MMK 24.18 and Candrakīrti’s *Prāsaṅgika* stance, Yinshun insisted that emptiness (*śūnyatā*) is never a transcendent mystical substance behind phenomena, but strictly the non-self-existence (*niḥsvabhāvatā*) entailed by dependent origination (*pratītyasamutpāda*).',
    intuitiveAnalogy:
      'Emptiness isn’t an invisible cosmic canvas behind the painting; it is the fact that every brushstroke only works in relation to all the other brushstrokes.',
    mechanism:
      'In *Zhongguan jinlun* (1949), Yinshun articulated emptiness through three interlocking features of *yuanqi* (dependent origination): relativity/interdependence, processual impermanence, and non-substantiality—meaning ethical action in the human world requires no permanent Soul or Cosmic Mind to be effective.',
    nuanceAndEdgeCases:
      'This directly links Yinshun’s metaphysics to *renjian fojiao*: because phenomena are empty *yet* dependently arisen (*yuanqi xingkong*), human social-ethical transformation is genuinely causal and urgent, not an illusion to be escaped.',
    argueAndTeachPlaybook:
      'Connect metaphysics to social ethics: ask why Yinshun thought *Prāsaṅgika* emptiness empowers *renjian fojiao* better than *tathāgatagarbha* mysticism.',
    linkedConceptIds: ['yinshun-neo-madhyamaka-return', 'yinshun-three-streams-panjiao', 'samyuktagama-buddhavacana-anchor'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'tibetan-scholasticism'],
    primarySource: 'Yinshun, Zhongguan jinlun (中觀今論, 1949); Nāgārjuna, MMK 24.18',
    recallAnchor: 'Yinshun’s Zhongguan jinlun: Pratītyasamutpāda ≡ Śūnyatā → emptiness validates rather than dissolves ethical human action.',
  },
  {
    id: 'human-buddha-anti-deification',
    name: 'Human Śākyamuni vs. Cosmic Deification ("Buddhas Emerge in the Human World")',
    tier: 'Intermediate',
    subfield: 'yinshun-neo-madhyamaka',
    definition:
      'Citing the Āgama dictum "All Buddhas emerge in the human world, never in the heavens" (*Zhufo jie chu renjian, zhong bu zai tian shang chengfo*), Yinshun critiqued later mythological over-deification (*tianhua* / *shenhua*) of the Buddha that alienated modern people from human moral striving.',
    intuitiveAnalogy:
      'Refusing to turn an inspiring mountaineer who climbed from base camp into an unreachable winged angel hovering in outer space.',
    mechanism:
      'While honoring traditional devotional reverence, Yinshun distinguished historical human Buddhahood from mythic cosmic projections (*sambhogakāya* / celestial Buddhas), arguing that over-celestializing Buddhism breeds fatalistic passivity ("only a cosmic god-Buddha can save us") rather than active human cultivation.',
    nuanceAndEdgeCases:
      'Yinshun was careful not to reduce the Buddha to a mere secular social worker (he rejected Taixu-lite secularism as *renhua* stripped of transcendence); the goal is *fohua* (awakening to transcendent wisdom) achieved strictly *within* human existence (*renjian*).',
    argueAndTeachPlaybook:
      'Highlight Yinshun’s razor balance: oppose *tianhua* ("celestialization/deification") without collapsing into *suhua* ("vulgar secularization").',
    linkedConceptIds: ['yinshun-neo-madhyamaka-return', 'taixu-renjian-fojiao', 'demythologization-engine'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'prajnaparamita-mahayana'],
    primarySource: 'Yinshun, Fofa gailun (1949) & Qili qiji zhi renjian fojiao (1989); Ekottarāgama T125',
    recallAnchor: '"All Buddhas arise in the human world": Yinshun critiques cosmic deification (tianhua) without collapsing into secularism.',
  },

  // Subfield 7: David McMahan’s Making of Buddhist Modernism
  {
    id: 'bechert-buddhistischer-modernismus',
    name: 'Heinz Bechert’s Concept of "Buddhistischer Modernismus" (1966)',
    tier: 'Intermediate',
    subfield: 'mcmahan-buddhist-modernism',
    definition:
      'German Indologist Heinz Bechert coined the analytical term *Buddhistischer Modernismus* ("Buddhist modernism") in 1966 to identify a distinct modern form of Buddhism characterized by rationalism, lay empowerment, social activism, and demythologization under colonial contact.',
    intuitiveAnalogy:
      'Giving biologists a formal taxonomic name for a new hybrid species rather than arguing over whether it’s "purely" parent A or parent B.',
    mechanism:
      'Rather than dividing history into "ancient pure Buddhism" vs. "corrupt modern adaptations," Bechert classified Buddhist modernism as a genuine historical formation spanning Sri Lanka, Burma, China, Japan, and the West—marked by scriptural fundamentalism paired with scientific naturalism.',
    nuanceAndEdgeCases:
      'Later scholars (especially David McMahan) refined Bechert’s single monolithic "Buddhist modernism" into plural "Buddhist modernisms" to reflect divergent outcomes across Meiji Japan, Republican China, Theravāda Southeast Asia, and North America.',
    argueAndTeachPlaybook:
      'Trace the scholarly lineage cleanly: Heinz Bechert (1966, general *Buddhistischer Modernismus*) → Gananath Obeyesekere & Richard Gombrich (1970/1988, Sri Lankan *Protestant Buddhism*) → David McMahan (2008, global cultural genealogy).',
    linkedConceptIds: ['mcmahan-modernist-hybridity', 'protestant-buddhism-thesis', 'demythologization-engine'],
    linkedSuiteIds: ['buddhist-modernism-reform'],
    primarySource: 'Heinz Bechert, Buddhismus, Staat und Gesellschaft in den Ländern des Theravāda-Buddhismus (Vol. 1, 1966)',
    recallAnchor: 'Bechert 1966: coined "Buddhist modernism" as a distinct analytical category—not mere decay, not ancient purity.',
  },
  {
    id: 'demythologization-engine',
    name: 'Demythologization: Pruning Cosmology for Naturalist Credibility',
    tier: 'Basic',
    subfield: 'mcmahan-buddhist-modernism',
    definition:
      'Identified by David McMahan as a primary engine of Buddhist modernism, demythologization translates gods (*devas*), hungry ghosts (*pretas*), miraculous powers (*iddhi*), and traditional realms into metaphors, psychological archetypes, or expendable cultural myths.',
    intuitiveAnalogy:
      'Treating a medieval ship’s ornate carved figurehead as removable decoration so the hull can fit inside a modern dry-dock.',
    mechanism:
      'Modeled implicitly on Rudolf Bultmann’s demythologizing hermeneutics in modern Christian theology, Buddhist modernists declare Mount Meru and rebirth realms non-essential "ancient Indian cosmology" while preserving Four Noble Truths and meditation as empirical facts.',
    nuanceAndEdgeCases:
      'McMahan notes that demythologization is rarely total: modernists often retain *selective* enchanted concepts (such as universal interconnectedness or *karma* as moral hygiene) while discarding literal hells or miracles that clash with disenchanted Western naturalism.',
    argueAndTeachPlaybook:
      'Challenge students to notice what *doesn’t* get demythologized: why do Western modernists dismiss *devas* and Mount Meru as "myth" yet enthusiastically literalize "we are all interconnected" as physics?',
    linkedConceptIds: ['mcmahan-modernist-hybridity', 'psychologization-therapeutic-dharma', 'scientific-buddhism-apologetics'],
    linkedSuiteIds: ['neuroscience-secular-ai-now', 'buddhavacana-nikayas'],
    primarySource: 'David L. McMahan, The Making of Buddhist Modernism (2008), Ch. 2',
    recallAnchor: 'McMahan’s Engine #1 — Demythologization: devas/hells/Mount Meru discarded as "Indian folklore" to fit disenchanted modernity.',
  },
  {
    id: 'detraditionalization-individualism',
    name: 'Detraditionalization & Expressive Individualism',
    tier: 'Intermediate',
    subfield: 'mcmahan-buddhist-modernism',
    definition:
      'McMahan’s second modernist engine: shifting authority from monastic hierarchy, collective ritual, and canonical lineage toward individual personal judgment, subjective "inner experience," and selective DIY spiritual curation.',
    intuitiveAnalogy:
      'Leaving an inherited guild workshop to become an independent freelancer who selects tools from three traditions based on personal resonance.',
    mechanism:
      'Drawing on Charles Taylor’s analysis of modern Western "expressive individualism" and Anthony Giddens’s "detraditionalization," Buddhist modernism turns the Kālāma Sutta ("don’t believe merely on authority...") into an Enlightenment charter of individual autonomy—bypassing traditional monastic *vinaya* and cosmological deference.',
    nuanceAndEdgeCases:
      'Scholar Bhikkhu Bodhi and others point out that the historical *Kālāma Sutta* did NOT advocate laissez-faire relativism or bypassing the sangha; it guided non-Buddhist villagers to test greed, hatred, and delusion empirically until they could recognize trustworthy teachers.',
    argueAndTeachPlaybook:
      'Use the *Kālāma Sutta* case study to illustrate detraditionalization in action: an ancient missionary outreach text turned into a modern badge of autonomous self-authority.',
    linkedConceptIds: ['mcmahan-modernist-hybridity', 'sharf-rhetoric-of-experience', 'monastic-lay-boundary-collapse'],
    linkedSuiteIds: ['early-buddhist-praxis', 'neuroscience-secular-ai-now'],
    primarySource: 'David L. McMahan, The Making of Buddhist Modernism (2008), Ch. 2 & 7; AN 3.65 (Kālāma Sutta)',
    recallAnchor: 'McMahan’s Engine #2 — Detraditionalization: authority shifts from sangha/lineage to autonomous individual "try it yourself."',
  },
  {
    id: 'psychologization-therapeutic-dharma',
    name: 'Psychologization & The Therapeutic Turn in Dharma',
    tier: 'Basic',
    subfield: 'mcmahan-buddhist-modernism',
    definition:
      'The modernist reinterpretation of soteriological doctrines—the six realms of rebirth, Māra, *dukkha*, *kilesas*, and *nirvāṇa*—as internal psychological processes, neurotic habits, and mental-health therapies rather than cosmic or trans-life liberation.',
    intuitiveAnalogy:
      'Translating "being reborn in the realm of hungry ghosts (*preta-loka*)" from a terrifying next-life destination into "compulsive consumer addiction or low self-esteem."',
    mechanism:
      'Facilitated by figures from Caroline Rhys Davids ("Buddhist psychology," 1914) and D.T. Suzuki/Erich Fromm (*Zen Buddhism and Psychoanalysis*, 1960) to Chögyam Trungpa and Jon Kabat-Zinn (MBSR), psychologization reframed awakening from escaping *saṃsāra* into stress reduction, trauma integration, and emotional flourishing.',
    nuanceAndEdgeCases:
      'While Abhidhamma and Yogācāra possess exquisitely detailed phenomenology of mind, classical Buddhist texts always anchored mental purification in karma, rebirth, and nirvāṇic release—not merely adjusting smoothly to modern workplace stress.',
    argueAndTeachPlaybook:
      'Ask the critical diagnostic question: when "hungry ghosts" become purely psychological cravings, what happens to Buddhist ethics’ traditional horizon of future lives and cosmic justice?',
    linkedConceptIds: ['mcmahan-modernist-hybridity', 'demythologization-engine', 'goenka-nonsectarian-art-of-living'],
    linkedSuiteIds: ['neuroscience-secular-ai-now', 'theravada-abhidhamma'],
    primarySource: 'David L. McMahan, The Making of Buddhist Modernism (2008), Ch. 2 & 3; D.T. Suzuki, E. Fromm & R. De Martino (1960)',
    recallAnchor: 'McMahan’s Engine #3 — Psychologization: six realms & Māra reframed as internal neuroses and therapeutic stress relief.',
  },
  {
    id: 'romantic-transcendentalist-confluence',
    name: 'Romantic–Transcendentalist Cross-Pollination & "Buddhist Romanticism"',
    tier: 'Advanced',
    subfield: 'mcmahan-buddhist-modernism',
    definition:
      'McMahan (Ch. 3–6) and Thanissaro Bhikkhu show how 20th-century Western and Asian modernists fused Buddhism with European Romanticism and American Transcendentalism (Emerson, Thoreau, Whitman), celebrating organic "interconnectedness," spontaneous nature-mysticism, and authentic inner genius.',
    intuitiveAnalogy:
      'Pouring classical Madhyamaka emptiness into an Emersonian container labeled "Cosmic Oneness with Nature"—and assuming the label came from Nāgārjuna.',
    mechanism:
      'Where traditional early Buddhism viewed wild *saṃsāra* and nature as perilous and impermanent—seeking *nibbāna* as unconditioned cessation—Romantic-inflected modernism recast *pratītyasamutpāda* as joyous ecological "web of life" mysticism (e.g., Thich Nhat Hanh’s poetic *interbeing*, Gary Snyder, Alan Watts) via East Asian Huayan and Zen aesthetics.',
    nuanceAndEdgeCases:
      'This cross-pollination wasn’t merely a Western projection: Asian modernists like D.T. Suzuki deliberately drew on Emerson, Swedenborg, and William James to translate Zen into resonant Western Romantic idioms.',
    argueAndTeachPlaybook:
      'Test students with a sharp contrast: compare the early Pāli Nikāyas’ sober diagnosis of dependent origination as the chain of suffering (*dukkha-samudaya*) with modern Romantic celebrations of interdependence as ecstatic cosmic unity.',
    linkedConceptIds: ['mcmahan-modernist-hybridity', 'detraditionalization-individualism', 'sharf-rhetoric-of-experience'],
    linkedSuiteIds: ['engaged-buddhism-ecophilosophy', 'chan-and-zen-philosophy'],
    primarySource: 'David L. McMahan, The Making of Buddhist Modernism (2008), Ch. 3–6; Thanissaro Bhikkhu, "Buddhist Romanticism" (2002)',
    recallAnchor: 'Emerson/Thoreau + Huayan/Zen → "Buddhist Romanticism": sober saṃsāric interdependence recast as joyful Cosmic Web.',
  },
  {
    id: 'sharf-rhetoric-of-experience',
    name: 'Robert Sharf’s Critique of the "Rhetoric of Meditative Experience"',
    tier: 'Expert',
    subfield: 'mcmahan-buddhist-modernism',
    definition:
      'In a provocative 1995 *Numen* essay, Robert H. Sharf challenged the foundational assumption of both Zen and Vipassanā modernism—namely, that Buddhism’s core is a private, unmediated, trans-cultural "meditative experience" (*taiken* / *anubhava*).',
    intuitiveAnalogy:
      'Discovering that the "secret family recipe" everyone claims is 2,500 years old was actually printed in a 1920s cookbook designed to impress foreign visitors.',
    mechanism:
      'Examining both Japanese Kyoto/Zen modernists (Nishida Kitarō, D.T. Suzuki—indebted to William James’s "pure experience") and 20th-century Burmese *vipassanā* disputes over stream-entry certification, Sharf argued that premodern monks rarely viewed inner phenomenal states as authoritative proof of realization; public mastery of liturgy, vinaya, and lineage transmission mattered far more.',
    nuanceAndEdgeCases:
      'Critics of Sharf rightly caution against overcorrection: classical texts like the *Visuddhimagga* and *Sāmaññaphala Sutta* clearly describe intricate meditative attainments (*jhāna*, *vipassanā-ñāṇa*). Sharf’s valid point is that making *private subjective experience* the *sole universal essence* of religion is distinctly modern.',
    argueAndTeachPlaybook:
      'Use Sharf’s critique to sharpen graduate-level discussions: distinguish historical textual descriptions of *jhāna/ñāṇa* from the modern William-Jamesian claim that "all religions share one non-conceptual peak experience."',
    linkedConceptIds: ['mcmahan-modernist-hybridity', 'detraditionalization-individualism', 'mahasi-noting-dry-insight'],
    linkedSuiteIds: ['japanese-modern-kyoto', 'chan-and-zen-philosophy'],
    primarySource: 'Robert H. Sharf, "Buddhist Modernism and the Rhetoric of Meditative Experience" (Numen 42, 1995)',
    recallAnchor: 'Sharf 1995: "Pure unmediated meditative experience" owes more to William James & 20th-c. apologetics than premodern sangha norms.',
  },
];
