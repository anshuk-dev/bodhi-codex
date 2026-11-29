import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy.ts';

export const addedPrimarySources: string[] = [
  'Asaṅga (attr. Maitreya), Mahāyānasūtrālaṅkāra (Ornament of the Mahāyāna Sūtras, esp. Chs. 6, 9, 11, 19)',
  'Asaṅga (attr. Maitreya), Dharmadharmatāvibhāga (Distinguishing Phenomena and Pure Being)',
  'Sthiramati, Madhyāntavibhāgaṭīkā (Sub-commentary on Discrimination of the Middle and the Extremes)',
  'Sthiramati, Triṃśikāvijñaptibhāṣya (Commentary on Vasubandhu’s Thirty Verses)',
  'Vasubandhu, Karmasiddhiprakaraṇa (Treatise on the Demonstration of Action, T1609)',
  'Vasubandhu, Pañcaskandhaprakaraṇa (Treatise on the Five Aggregates, T1612)',
  'Vasubandhu, Vyākhyāyukti (Proper Mode of Scriptural Exposition)',
  'Asvabhāva, Mahāyānasaṃgrahopanibandhana (Commentary on Asaṅga’s Compendium, T1598)',
  'Dharmapāla et al., compiled by Xuanzang, Cheng Weishi Lun (成唯識論, T1585) & Kuiji’s Cheng Weishi Lun Shuji (T1830)',
  'Ratnākaraśānti, Prajñāpāramitopadeśa & Sāratamā (key late Indian Alīkākāravāda–Nirākāravāda syntheses)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'samdhinirmocana-three-turnings',
    name: 'Saṃdhinirmocana Sūtra & Three Turnings of the Dharma Wheel',
    summary:
      'Investigates the foundational Yogācāra sūtra that inaugurates the *nītārtha*/*neyārtha* (definitive vs. provisional) hermeneutic of the Three Turnings (*trīṇi dharmacakra-pravartanāni*), resolving apparent contradictions between early Ābhidharmika realism and Prajñāpāramitā emptiness via the Three Absences of Own-Being (*trividha-niḥsvabhāvatā*) and introducing *ādāna-vijñāna* and meditative *vijñaptimātratā*.',
    coreTension:
      'How can the Third Turning claim to be *nītārtha* ("definitive") and surpass Prajñāpāramitā without thereby re-ontologizing a substantive self or external essence rejected by Nāgārjuna?',
    whyOftenOverlooked:
      'Readers frequently jump straight to Vasubandhu’s short verse treatises and miss that Yogācāra first framed itself not as subjective idealism, but as an exegetical reconciliation of the Buddha’s conflicting sermons on existence and emptiness.',
  },
  {
    id: 'maitreya-asanga-corpus',
    name: 'Maitreya–Asaṅga Corpus',
    summary:
      'Surveys the encyclopedic architectonic of early Indian Yogācāra across the *Yogācārabhūmiśāstra*, *Mahāyānasaṃgraha*, *Madhyāntavibhāga*, and *Abhidharmasamuccaya*, unifying contemplative path-stages (*bhūmi*), Mahāyāna Abhidharma taxonomy, and the Middle Way doctrine of *abhūta-parikalpa* (unreal imagination).',
    coreTension:
      'Is *abhūta-parikalpa* ("what exists" as the locus of emptiness in *Madhyāntavibhāga* 1.1) a subtle metaphysical substratum slipping back into svabhāva-realism, or merely the minimal phenomenological givenness of dependent delusion?',
    whyOftenOverlooked:
      'Because Western surveys obsess over *Viṃśatikā*’s epistemology, the massive meditation-manuals (*Yogācārabhūmi*) and Abhidharma reclassification (*Abhidharmasamuccaya*) from which Yogācāra actually takes its name ("Practitioners of Yoga") are routinely neglected.',
  },
  {
    id: 'vasubandhu-vijnaptimatra',
    name: 'Vasubandhu’s Vijñaptimātratā Proofs',
    summary:
      'Examines Vasubandhu’s razor-sharp philosophical arguments in the *Viṃśatikā* (Twenty Verses) and *Triṃśikā* (Thirty Verses): dismantling external physical atoms (*paramāṇu*) via mereological division, explaining intersubjective regularity through *karmic consensus* (*vipāka-niyama*), and analyzing all experience as *vijñāna-pariṇāma* (threefold cognitive transformation).',
    coreTension:
      'Does *vijñaptimātratā* advance a positive ontological idealism ("only consciousness exists") or an epistemic/phenomenological therapy ("all appearance is representation-only, so stop reifying objects and subjects")?',
    whyOftenOverlooked:
      'Popular summaries caricature Vasubandhu as "Buddhist Berkeley" (solipsistic subjective idealism), missing his explicit intersubjective causal proofs (*parasparādhipatitva*), his anti-atomist mereology, and the fact that *Triṃśikā* ultimately deconstructs even consciousness-clinging (*v. 28*).',
  },
  {
    id: 'eight-consciousnesses',
    name: 'The Eight Consciousnesses Model',
    summary:
      'Analyzes the classical Yogācāra mental architecture expanding the six sensory/mental *pravṛtti-vijñānas* with the seventh afflicted mentation (*kliṣṭamanas*) and eighth storehouse consciousness (*ālayavijñāna*), governed by momentary seeds (*bīja*) and mutual karmic perfuming (*vāsanā*).',
    coreTension:
      'How can *ālayavijñāna* secure karmic continuity, rebirth, and emergence from *nirodhasamāpatti* without collapsing into a disguised eternal *Ātman* or Hindu *puruṣa*?',
    whyOftenOverlooked:
      'Learners routinely conflate *ālayavijñāna* with *tathāgatagarbha* (Buddha-nature) or Jung’s collective unconscious, missing its strictly conditioned, morally neutral (*anivṛtāvyākṛta*), torrent-like (*srotasaughavat*) character that actually ceases in Arhatship.',
  },
  {
    id: 'trisvabhava-three-natures',
    name: 'Trisvabhāva (Three Natures)',
    summary:
      'Explores Yogācāra’s signature ontological-phenomenological grid—*parikalpita* (imagined), *paratantra* (dependent), and *pariniṣpanna* (consummate)—and its non-dual pivot in *Trisvabhāvanirdeśa*’s magical-elephant simile, where *pariniṣpanna* is not a transcendent realm apart from *paratantra* but the very absence of *parikalpita* duality within *paratantra*.',
    coreTension:
      'How can the Three Natures be neither identical nor different (*na ekatvaṃ na pṛthaktvam*), and how does *paratantra* function simultaneously as the hinge of samsaric bondage and nirvanic awakening?',
    whyOftenOverlooked:
      'Students often treat the Three Natures as three separate layers of reality or three kinds of objects, rather than three *modes of construing* or *qualities of* the same dependent experiential stream.',
  },
  {
    id: 'asraya-paravrtti-wisdoms',
    name: 'Āśraya-parāvṛtti & Four Wisdoms',
    summary:
      'Traces Yogācāra soteriology as the "Transformation of the Basis" (*āśraya-parāvṛtti*), removing both afflictive (*kleśāvaraṇa*) and cognitive (*jñeyāvaraṇa*) obscurations so that the eight consciousnesses revolutionize into the Four Wisdoms (*ādarśa*, *samatā*, *pratyavekṣaṇa*, *kṛtyānuṣṭhāna*) and the Three Bodies of a Buddha (*trikāya*).',
    coreTension:
      'Does Transformation of Basis annihilate consciousness altogether (*nirupadhiśeṣa*) or convert the eight deluded cognitive modes into non-dual, effortlessly responsive Buddha-gnosis (*anāsrava-dhātu*)?',
    whyOftenOverlooked:
      'Modern philosophical accounts focus heavily on Yogācāra critique of external realism while overlooking its detailed mapping from pathological ego-structures (*kliṣṭamanas*) directly to specific altruistic wisdoms (*samatā-jñāna*).',
  },
  {
    id: 'sakara-vs-nirakara',
    name: 'Sākāravāda vs. Nirākāravāda Schism',
    summary:
      'Examines the major internal Yogācāra fractures spanning India, China, and Tibet: Dharmapāla–Xuanzang’s four-part *sākāra* model (*Cheng Weishi Lun*) vs. Sthiramati’s single-part *nirākāra* reading (*Triṃśikābhāṣya*), Paramārtha’s ninth *amalavijñāna*, and the later Indo-Tibetan *Satyākāravāda* vs. *Alīkākāravāda* debate.',
    coreTension:
      'Are the phenomenal forms (*ākāra*, such as blue or spatial extension) appearing in awareness genuine dependent features of consciousness itself (*satyākāra* / Dharmapāla), or completely fabricated illusions (*alīkākāra* / Sthiramati) that vanish in non-dual awakening?',
    whyOftenOverlooked:
      'Textbook introductions speak of "Yogācāra" as a monolithic school, erasing the razor-sharp metaphysical and soteriological divides between Xuanzang’s Faxiang orthodoxy, Paramārtha’s Shelun synthesis, and late Indian *Alīkākāravāda*.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Vijñaptimātra / Cittamātra',
    transliteration: 'विज्ञप्तिमात्र / चित्तमात्र (rnam par rig pa tsam / sems tsam)',
    tradition: 'Yogācāra (Vijñānavāda)',
    meaning: 'Literally "representation-only" or "cognitive-intimation-only" (*vijñapti* from causative of *vi-√jñā*, "making known / appearing to awareness"); often translated "mind-only" (*cittamātra*), though *vijñapti* emphasizes the phenomenological event of appearing rather than a static mind-substance.',
    source: 'Vasubandhu, Viṃśatikā v. 1; Triṃśikā v. 17; Saṃdhinirmocana Sūtra Ch. 8',
    contrastTerm: 'Bāhyārtha-vāda (external-object realism)',
    teachingCue: 'Always unpack *mātra* ("only") as *exclusion* of independent external objects (*grāhya*), not *assertion* of a solitary Cartesian ego-substance.',
  },
  {
    term: 'Nītārtha vs. Neyārtha',
    transliteration: 'नीतार्थ / नेयार्थ (nges don / drang don)',
    tradition: 'Mahāyāna Hermeneutics / Yogācāra',
    meaning: 'Definitive meaning (*nītārtha*, literal/final, needing no further interpretation) vs. provisional/interpretable meaning (*neyārtha*, requiring contextualization behind the Buddha’s pedagogical intent, *abhiprāya*).',
    source: 'Saṃdhinirmocana Sūtra Ch. 7; Asaṅga, Mahāyānasaṃgraha Ch. 2',
    contrastTerm: 'Sāvakāśa vs. Niravakāśa (open vs. closed to dispute)',
    teachingCue: 'Show how Yogācāra flips the script: what Madhyamaka calls *nītārtha* (universal emptiness without qualification), *Saṃdhinirmocana* demotes to *neyārtha* unless qualified by the Three Natures.',
  },
  {
    term: 'Trividha-niḥsvabhāvatā',
    transliteration: 'त्रिविधनिःस्वभावता (ngo bo nyid med pa rnam pa gsum)',
    tradition: 'Saṃdhinirmocana / Vasubandhu',
    meaning: 'The Three Absences of Own-Being corresponding to the Three Natures: (1) *lakṣaṇa-niḥsvabhāvatā* (characterlessness of *parikalpita*), (2) *utpatti-niḥsvabhāvatā* (non-self-origination of *paratantra*), (3) *paramārtha-niḥsvabhāvatā* (ultimate non-essence/unconditionedness of *pariniṣpanna*).',
    source: 'Saṃdhinirmocana Sūtra Ch. 7; Vasubandhu, Triṃśikā vv. 23–25',
    contrastTerm: 'Trisvabhāva (Three Natures)',
    teachingCue: 'Explain that the Buddha’s "all dharmas lack svabhāva" was spoken *with hidden intent* toward these three distinct ways things lack essence—not flat non-existence.',
  },
  {
    term: 'Ādāna-vijñāna',
    transliteration: 'आदानविज्ञान (len pa’i rnam par shes pa)',
    tradition: 'Early Yogācāra (Saṃdhinirmocana)',
    meaning: 'The "appropriating consciousness" that seizes and sustains the sense-faculties and physical body across rebirths; an early scriptural synonym emphasizing the active biological-karmic grasping aspect of *ālayavijñāna*.',
    source: 'Saṃdhinirmocana Sūtra Ch. 5 (Viśālamati); Mahāyānasaṃgraha 1.4–5',
    contrastTerm: 'Pravṛtti-vijñāna (evolving surface consciousnesses)',
    teachingCue: 'Highlight the famous verse in Ch. 5: the Buddha withheld teaching *ādāna-vijñāna* to Śrāvakas lest fools mistake its deep flood for an *Ātman*.',
  },
  {
    term: 'Vāsanā',
    transliteration: 'वासना (bag chags / xunxi 熏習)',
    tradition: 'Sautrāntika / Yogācāra',
    meaning: '"Perfuming" or karmic habit-energy: the trace left on *ālayavijñāna* by active cognitive/volitional events (*pravṛtti-vijñānas*), just as sesame seeds absorb the scent of jasmine flowers.',
    source: 'Asaṅga, Mahāyānasaṃgraha 1.15–20; Vasubandhu, Triṃśikā v. 19',
    contrastTerm: 'Bīja (the stored latent seed-potency itself)',
    teachingCue: 'Distinguish the *process* (perfuming, *vāsanā* / *bhāvanā*) from the *resulting capacity* (seed, *bīja*), though texts sometimes use them interchangeably.',
  },
  {
    term: 'Bīja',
    transliteration: 'बीज (sa bon / zhongzi 種子)',
    tradition: 'Yogācāra / Sautrāntika',
    meaning: 'A latent causal potency (*śakti-viśeṣa*) stored within the continuum of *ālayavijñāna* capable of generating a specific future dharma or cognitive appearance when requisite conditions assemble.',
    source: 'Yogācārabhūmi; Mahāyānasaṃgraha 1.23; Cheng Weishi Lun Ch. 2',
    contrastTerm: 'Paryavasthāna / Samudācāra (manifest active dharma)',
    teachingCue: 'Stress that a *bīja* is not a tiny physical pellet inside the brain or soul; it is a strictly momentary functional disposition in the stream of *ālaya*.',
  },
  {
    term: 'Dauṣṭhulya',
    transliteration: 'दौष्ठुल्य (gnas ngan len / cushong 麤重)',
    tradition: 'Yogācāra (YBh / Triṃśikā)',
    meaning: '"Coarseness," "inertia," or "psychophysical dysfunctionality"—the ingrained heavy predisposition toward afflictive and cognitive obscurations that renders the basis (*āśraya*) rigid and unserviceable.',
    source: 'Yogācārabhūmi (Bodhisattvabhūmi); Triṃśikā v. 29',
    contrastTerm: 'Praśrabdhi (mental and bodily pliancy)',
    teachingCue: 'In *Triṃśikā* v. 29, *āśraya-parāvṛtti* is explicitly defined as occurring through the abandoning of the *twofold dauṣṭhulya* (afflictive and cognitive).',
  },
  {
    term: 'Pravṛtti-vijñāna',
    transliteration: 'प्रवृत्तिविज्ञान (’jug pa’i rnam par shes pa / zhuanshi 轉識)',
    tradition: 'Yogācāra',
    meaning: 'The "evolving" or "manifesting" consciousnesses—either the first six (five sensory plus *manovijñāna*) or first seven (including *kliṣṭamanas*)—which arise intermittently from *ālayavijñāna* like waves from water.',
    source: 'Triṃśikā vv. 8–15; Mahāyānasaṃgraha 1.15; Laṅkāvatāra Sūtra',
    contrastTerm: 'Mūla-vijñāna / Ālaya-vijñāna (root consciousness)',
    teachingCue: 'Use the ocean-and-waves analogy carefully: waves are neither strictly identical to nor wholly separate from the ocean.',
  },
  {
    term: 'Anivṛtāvyākṛta vs. Nivṛtāvyākṛta',
    transliteration: 'अनिवृताव्याकृत / निवृताव्याकृत',
    tradition: 'Abhidharma / Yogācāra',
    meaning: '"Unobscured-neutral" (moral indeterminacy that does not obstruct liberation, characterizing *ālayavijñāna*) vs. "obscured-neutral" (moral indeterminacy veiled by subtle delusion, characterizing *kliṣṭamanas*).',
    source: 'Vasubandhu, Triṃśikā vv. 4, 6; Sthiramati’s Bhāṣya',
    contrastTerm: 'Kuśala / Akuśala (wholesome / unwholesome)',
    teachingCue: 'Why *must* *ālayavijñāna* be *anivṛtāvyākṛta*? If it were intrinsically wholesome or unwholesome, it could never store opposite karmic seeds or be shared across good and bad rebirths!',
  },
  {
    term: 'Sarvatraga-caitta',
    transliteration: 'सर्वत्रगचैत्त (kun ’gro sems byung)',
    tradition: 'Yogācāra Abhidharma',
    meaning: 'The five "omnipresent" mental factors present in every single moment of consciousness, including *ālayavijñāna*: contact (*sparśa*), attention (*manaskāra*), feeling (*vedanā*), perception (*saṃjñā*), and volition (*cetanā*).',
    source: 'Triṃśikā v. 3; Abhidharmasamuccaya; Pañcaskandhaka',
    contrastTerm: 'Viniyata-caitta (object-determined factors like chanda or prajñā)',
    teachingCue: 'Note that in *ālayavijñāna*, *vedanā* can *only* be neutral/equanimous (*upekṣā*), never pleasure or pain, because pleasure/pain would destabilize its impartial storage.',
  },
  {
    term: 'Grāhya-grāhaka-dvaya',
    transliteration: 'ग्राह्यग्राहकद्वय (gzung ’dzin gnyis)',
    tradition: 'Yogācāra',
    meaning: 'The "duality of grasped object and grasping subject"—the fundamental cognitive bifurcation erroneously superimposed onto non-dual dependent experience.',
    source: 'Madhyāntavibhāga 1.1–3; Triṃśikā vv. 17, 26; Trisvabhāvanirdeśa v. 3',
    contrastTerm: 'Advaya-jñāna (non-dual wisdom)',
    teachingCue: 'Show that in Yogācāra, "duality" does *not* mean mind vs. matter (Cartesian dualism), nor good vs. evil; it specifically means *subject-object polarization* (*grāhya-grāhaka*).',
  },
  {
    term: 'Parikalpita-svabhāva',
    transliteration: 'परिकल्पितस्वभाव (kun brtags ngo bo nyid / bianji suozhixing 遍計所執性)',
    tradition: 'Yogācāra',
    meaning: 'The "imagined" or "thoroughly constructed" nature: independent external objects and intrinsic inner selves fabricated by conceptual proliferation (*vikalpa*) and language, completely non-existent in reality.',
    source: 'Saṃdhinirmocana Sūtra Ch. 6; Triṃśikā v. 20',
    contrastTerm: 'Paratantra-svabhāva / Pariniṣpanna-svabhāva',
    teachingCue: 'Like the snake falsely seen in a coiled rope, or a real elephant imagined in a magician’s illusion.',
  },
  {
    term: 'Paratantra-svabhāva',
    transliteration: 'परतन्त्रस्वभाव (gzhan dbang ngo bo nyid / yitaqixing 依他起性)',
    tradition: 'Yogācāra',
    meaning: 'The "other-dependent" nature: the causally conditioned flow of cognitive appearances arising from seeds and conditions, which serves as the neutral substratum of both delusion (when misconstrued) and awakening (when seen free of duality).',
    source: 'Saṃdhinirmocana Sūtra Ch. 6; Mahāyānasaṃgraha Ch. 2; Triṃśikā v. 21',
    contrastTerm: 'Parikalpita (non-existent projection)',
    teachingCue: 'Crucial distinction: *paratantra* IS real as dependent process (*pratītyasamutpāda*), unlike *parikalpita*, yet it lacks independent essence (*utpatti-niḥsvabhāvatā*).',
  },
  {
    term: 'Pariniṣpanna-svabhāva',
    transliteration: 'परिनिष्पन्नस्वभाव (yongs grub ngo bo nyid / yuanchengshixing 圓成實性)',
    tradition: 'Yogācāra',
    meaning: 'The "consummate" or "thoroughly established" nature: *not* a separate heavenly substance, but precisely the perpetual absence (*abhāva*) of the *parikalpita* subject-object duality within *paratantra* (= *tathatā* / emptiness).',
    source: 'Triṃśikā vv. 21–22; Madhyāntavibhāga 1.1; Trisvabhāvanirdeśa v. 4',
    contrastTerm: 'Parikalpita (what is absent) & Paratantra (the locus)',
    teachingCue: 'Read *Triṃśikā* v. 21 carefully: "The consummate is *paratantra*’s constant state of being devoid of that [imagined nature]." It is an *absence*, not a second thing!',
  },
  {
    term: 'Āśraya-parāvṛtti',
    transliteration: 'आश्रयपरावृत्ति (gnas yongs su gyur pa / zhuanyi 轉依)',
    tradition: 'Yogācāra Soteriology',
    meaning: '"Transformation" or "Revolution of the Basis": the fundamental reversal of *ālayavijñāna* (and the psycho-cognitive foundation) from a seedbed of dualistic *dauṣṭhulya* into the undefiled *anāsrava-dhātu* of the Four Wisdoms.',
    source: 'Mahāyānasūtrālaṅkāra Ch. 9; Triṃśikā vv. 29–30; Mahāyānasaṃgraha Ch. 9',
    contrastTerm: 'Saṃsāric Vijñāna-pariṇāma',
    teachingCue: 'Compare *parāvṛtti* ("turning around / revolution") with mere suppression: the very cognitive energy that powered delusion becomes awakened responsiveness.',
  },
  {
    term: 'Kleśāvaraṇa vs. Jñeyāvaraṇa',
    transliteration: 'क्लेशावरण / ज्ञेयावरण (nyon sgrib / shes sgrib)',
    tradition: 'Mahāyāna / Yogācāra',
    meaning: 'Afflictive obscurations (greed, hatred, *ātma-grāha* blocking liberation/Arhatship) vs. Cognitive/Knowable obscurations (subtle subject-object reification blocking omniscience and Buddhahood).',
    source: 'Triṃśikā v. 29 (dvidhā dauṣṭhulya); Cheng Weishi Lun Ch. 9–10',
    contrastTerm: 'Pudgala-nairātmya vs. Dharma-nairātmya',
    teachingCue: 'Connect directly to the two selflessnesses: realizing *pudgala-nairātmya* clears *kleśāvaraṇa* (Śrāvaka Arhat); realizing *dharma-nairātmya* clears *jñeyāvaraṇa* (Bodhisattva/Buddha).',
  },
  {
    term: 'Catur-bhāga (Four Parts of Consciousness)',
    transliteration: 'चतुर्भाग (四分: 相分・見分・自證分・證自證分)',
    tradition: 'Dharmapāla–Xuanzang (Faxiang)',
    meaning: 'Dharmapāla’s structural analysis of every moment of consciousness into: (1) *nimitta-bhāga* (image-part), (2) *darśana-bhāga* (seeing-part), (3) *svasaṃvitti-bhāga* (self-witnessing), and (4) *svasaṃvitti-saṃvitti-bhāga* (witnessing of self-witnessing).',
    source: 'Xuanzang, Cheng Weishi Lun Ch. 2; Kuiji, Cheng Weishi Lun Shuji',
    contrastTerm: 'Sthiramati’s Ekabhāga (Single-part consciousness)',
    teachingCue: 'Show how Dharmapāla extends Dignāga’s 3-part model to 4 parts so that reflexive awareness (*svasaṃvitti*) itself has an internal verifier without infinite regress.',
  },
  {
    term: 'Amalavijñāna',
    transliteration: 'अमलविज्ञान (阿摩羅識)',
    tradition: 'Paramārtha / Shelun School (China)',
    meaning: '"Immaculate consciousness"—posited by Paramārtha (6th c.) as a ninth consciousness equivalent to *tathatā* and *buddha-dhātu*, remaining pure once the impure-mixed *ālayavijñāna* is extinguished.',
    source: 'Paramārtha’s translations/commentaries (e.g., *Jueding zang lun*, *San wuxing lun*, *Shiba kong lun*)',
    contrastTerm: 'Xuanzang’s 8-consciousness model (no 9th consciousness)',
    teachingCue: 'Explain how Paramārtha bridges Yogācāra with *Tathāgatagarbha*, whereas Xuanzang insists *āmalatā* is just the purified *state* of the 8th consciousness (*ādarśa-jñāna*), not a 9th faculty.',
  },
  {
    term: 'Satyākāravāda vs. Alīkākāravāda',
    transliteration: 'सत्याकारवाद / अलीकाकारवाद (rnam bden pa / rnam rdzun pa)',
    tradition: 'Late Indian & Tibetan Yogācāra',
    meaning: '"True Aspectarians" (asserting phenomenal *ākāras* are real dependent modifications of mind) vs. "False Aspectarians" (asserting all phenomenal *ākāras* are fabricated illusions absent in ultimate non-dual awareness).',
    source: 'Jñānaśrīmitra, Sākārasiddhiśāstra; Ratnākaraśānti, Prajñāpāramitopadeśa; Tibetan Doxography (Grub mtha’)',
    contrastTerm: 'Sākārajñānavāda vs. Nirākārajñānavāda (applied to external vs. idealist contexts)',
    teachingCue: 'Clarify that in Sautrāntika vs. Vaibhāṣika, *sākāra/nirākāra* debates mental mediation of *external* objects; in Yogācāra, it debates whether mental *ākāras* are *real* features of mind itself!',
  },
];

export const addedConcepts: CoreConcept[] = [
  // 1. Saṃdhinirmocana & Three Turnings
  {
    id: 'yc-neyartha-nitartha-yogacara',
    name: 'Yogācāra Nītārtha–Neyārtha Hermeneutic',
    tier: 'Basic',
    subfield: 'samdhinirmocana-three-turnings',
    definition:
      'The hermeneutical criterion in *Saṃdhinirmocana Sūtra* Ch. 7 classifying teachings as provisional (*neyārtha*) if they require qualification to avoid contradictions or extremes, and definitive (*nītārtha*) only when explicitly articulating the Three Natures and Three Non-Natures.',
    intuitiveAnalogy:
      'Like a physician’s two prescriptions: telling a feverish patient "stop eating altogether" is provisional (*neyārtha*) to break toxic indulgence; giving a balanced dietary protocol distinguishing what to avoid vs. what sustains life is definitive (*nītārtha*).',
    mechanism:
      'When early *Prajñāpāramitā* declares "all dharmas lack own-being," taking it univocally leads to nihilism (*ucchedavāda*) or contradicts Abhidharma causation. *Saṃdhinirmocana* distinguishes *what* lacks essence in what way, rendering the Third Turning *niravakāśa* (unassailable by further hermeneutical caveats).',
    nuanceAndEdgeCases:
      'Prāsaṅgika Madhyamaka (Candrakīrti, Tsongkhapa) directly inverts this hierarchy, treating the *Saṃdhinirmocana* Three Turnings schema itself as *neyārtha* (provisional accommodation for students frightened by radical emptiness) and the Second Turning *Prajñāpāramitā* as *nītārtha*.',
    argueAndTeachPlaybook:
      'Use this to show students that the Madhyamaka–Yogācāra dispute is fundamentally a battle over *which sūtra sets the hermeneutical baseline*, not a simplistic debate over whether consciousness exists.',
    linkedConceptIds: ['yc-three-turnings', 'yc-trividha-nihsvabhavata'],
    linkedSuiteIds: ['prajnaparamita-mahayana', 'nagarjuna-madhyamaka', 'councils-and-canonization'],
    primarySource: 'Saṃdhinirmocana Sūtra, Ch. 7 (Paramārthasamudgata-parivarta)',
    recallAnchor: 'First = 4 Truths (neyārtha); Second = Undifferentiated Śūnyatā (neyārtha); Third = Trisvabhāva Distinction (nītārtha).',
  },
  {
    id: 'yc-trividha-nihsvabhavata',
    name: 'Three Absences of Own-Being (Trividha-niḥsvabhāvatā)',
    tier: 'Intermediate',
    subfield: 'samdhinirmocana-three-turnings',
    definition:
      'The three distinct senses in which phenomena lack *svabhāva*, mapped 1-to-1 onto the Three Natures: (1) *lakṣaṇa-niḥsvabhāvatā* (essence-lessness of characteristics in *parikalpita*), (2) *utpatti-niḥsvabhāvatā* (essence-lessness of origination in *paratantra*), and (3) *paramārtha-niḥsvabhāvatā* (ultimate essence-lessness of *pariniṣpanna*).',
    intuitiveAnalogy:
      'Why is a sky-flower unreal? Because it has no defining referent (*lakṣaṇa*). Why is a rainbow not self-existent? Because it arises strictly from sunlight and mist (*utpatti*). Why is space not a "thing"? Because it is sheer openness free of constructed boundaries (*paramārtha*).',
    mechanism:
      'By disaggregating "absence of own-being" into three registers, Yogācāra preserves the truth of *Prajñāpāramitā* ("all dharmas are *niḥsvabhāva*") without erasing dependent causal arising (*paratantra*) or ultimate realization (*pariniṣpanna*).',
    nuanceAndEdgeCases:
      'Notice the subtle dual sense of *paramārtha-niḥsvabhāvatā* in *Triṃśikā* v. 24–25: *paratantra* is *paramārtha-niḥsvabhāva* in that it is not ultimate, while *pariniṣpanna* IS *paramārtha* itself, yet is *niḥsvabhāva* insofar as it is pure selflessness (*dharma-nairātmya*) rather than an entity.',
    argueAndTeachPlaybook:
      'Whenever an interlocutor asks "Doesn’t Yogācāra violate *śūnyatā* by affirming *paratantra* and *pariniṣpanna*?", walk them through the Three *Niḥsvabhāvatās* line by line from *Triṃśikā* vv. 23–25.',
    linkedConceptIds: ['yc-trisvabhava', 'yc-neyartha-nitartha-yogacara'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'prajnaparamita-mahayana'],
    primarySource: 'Saṃdhinirmocana Sūtra Ch. 7; Vasubandhu, Triṃśikā vv. 23–25',
    recallAnchor: 'Lakṣaṇa (Parikalpita) → Utpatti (Paratantra) → Paramārtha (Pariniṣpanna).',
  },
  {
    id: 'yc-adana-vijnana',
    name: 'Ādāna-vijñāna (Appropriating Consciousness)',
    tier: 'Intermediate',
    subfield: 'samdhinirmocana-three-turnings',
    definition:
      'The earliest scriptural designation in *Saṃdhinirmocana* Ch. 5 for the subliminal eighth consciousness insofar as it "appropriates" (*upādāna*) the physical body, sense organs, and karmic seeds across lifetimes.',
    intuitiveAnalogy:
      'Like a biological root system underground that silently draws water and nutrients to sustain the visible trunk and leaves above, while simultaneously anchoring the organism in the soil of rebirth.',
    mechanism:
      'In *Saṃdhinirmocana* Ch. 5, *ādāna-vijñāna* takes rebirth by seizing (*ādāna*) the two kinds of appropriation: the physical sense-bases (*sādhiṣṭhāna-rūpīndriya*) and the predispositions (*vāsanā*) for conceptual proliferation (*prapañca*). It functions as the deep flood (*ogha*) supporting the six *pravṛtti-vijñānas*.',
    nuanceAndEdgeCases:
      'In *Mahāyānasaṃgraha* Ch. 1, Asaṅga explicitly glosses *ādāna-vijñāna* as a functional aspect of *ālayavijñāna*, whereas Paramārtha and Xuanzang sometimes treat *ādāna* as emphasizing *kliṣṭamanas*’s ego-appropriation alongside *ālaya*’s bodily appropriation.',
    argueAndTeachPlaybook:
      'Cite the famous *Saṃdhinirmocana* Ch. 5 stanza ("*ādāna-vijñāna gabhīra-sūkṣmo...*") to refute the claim that the Buddha never hinted at *ālaya* before Asaṅga, while explaining *why* it was withheld from early Śrāvakas.',
    linkedConceptIds: ['yc-alayavijnana', 'yc-klistamanas'],
    linkedSuiteIds: ['early-sectarianism', 'theravada-abhidhamma'],
    primarySource: 'Saṃdhinirmocana Sūtra Ch. 5 (Viśālamati); Mahāyānasaṃgraha 1.4–5',
    recallAnchor: 'Ch. 5 Deep Flood: withheld from fools lest they mistake appropriation for Ātman.',
  },
  {
    id: 'yc-samatha-vipasyana-images',
    name: 'Meditative Basis of Vijñaptimātra (Ch. 8 Samādhi)',
    tier: 'Intermediate',
    subfield: 'samdhinirmocana-three-turnings',
    definition:
      'The phenomenological argument in *Saṃdhinirmocana* Ch. 8 (*Maitreya-parivarta*) that visions (*pratibimba*) encountered in deep *śamatha–vipaśyanā* meditation are "nothing other than mind" (*vijñaptimātra*), serving as the contemplative prototype for generalized *cittamātra*.',
    intuitiveAnalogy:
      'When a yogin meditates on a skeleton or blue orb in *kasiṇa* concentration, no real bone or sapphire floats in the meditation hall—yet the image has vivid presence and transforms the mind. Waking perception operates by the same cognitive projection.',
    mechanism:
      'Maitreya asks the Buddha whether the *samādhi*-image (*pratibimba*) is different from the mind (*citta*). The Buddha replies it is *not different* (*ananya*), because it is *vijñaptimātra*—a representation manifested by mind itself—and realizing this dissolves attachment to all objects.',
    nuanceAndEdgeCases:
      'Historically (Lambert Schmithausen), this contemplative *samādhi* experience—not armchair epistemology—was likely the *original experiential root* of Yogācāra *vijñaptimātratā*, explaining the very name *Yogācāra* ("Practice of Yoga").',
    argueAndTeachPlaybook:
      'Bridge philosophy and contemplative practice: show that *vijñaptimātra* began in the *meditation hall* observing mental *pratibimbas*, before Vasubandhu generalized it into rigorous philosophical proofs against physical atoms.',
    linkedConceptIds: ['yc-vijnaptimatra', 'yc-paramarthasamudgata-hermeneutic'],
    linkedSuiteIds: ['early-buddhist-praxis', 'chan-and-zen-philosophy'],
    primarySource: 'Saṃdhinirmocana Sūtra Ch. 8 (Maitreya Chapter)',
    recallAnchor: 'Samādhi pratibimba = not different from citta → experiential root of Yogācāra.',
  },
  {
    id: 'yc-paramarthasamudgata-hermeneutic',
    name: 'Four Intentions & Four Indirect Teachings (Abhiprāya / Abhisandhi)',
    tier: 'Advanced',
    subfield: 'samdhinirmocana-three-turnings',
    definition:
      'The systematic Yogācāra typology classifying *why* the Buddha uttered seemingly contradictory or non-literal statements (*neyārtha*), via four intentions (*catvāro ’bhiprāyāḥ*) and four indirect allusions (*catvāro ’bhisandhayaḥ*).',
    intuitiveAnalogy:
      'Like decoding diplomatic cables: a phrase like "I am the Buddha Śikhī" or "all dharmas are non-existent" cannot be read flatly; you must identify the specific diplomatic code (sameness, another time, another meaning, or pedagogical benefit).',
    mechanism:
      'Detailed in *Mahāyānasūtrālaṅkāra* 12.16–18 and *Mahāyānasaṃgraha* 2.28–30: the Four Intentions (*samatā*, *arthāntara*, *kālāntara*, *pudgalāśaya*) and Four Indirect Teachings (*avatāraṇa*, *lakṣaṇa*, *pratipakṣa*, *pariṇāmana*) explain away literalist paradoxes such as Pure Land instant rebirth ("another time") or "I was Buddha Vipaśyin" ("sameness of Dharmakāya").',
    nuanceAndEdgeCases:
      'Crucially, *lakṣaṇābhisandhi* (allusion to the Three Natures) is the exact device Yogācāra uses to reinterpret *Prajñāpāramitā*’s blanket denials of *svabhāva* without accusing the Buddha of falsehood.',
    argueAndTeachPlaybook:
      'Demonstrate in debate how Yogācāra preserves total canonical fidelity: the Buddha never lied, he spoke with *abhisandhi* (pedagogical allusion) calibrated to the listener’s capacity.',
    linkedConceptIds: ['yc-neyartha-nitartha-yogacara', 'yc-mahayanasamgraha-ten-topics'],
    linkedSuiteIds: ['councils-and-canonization', 'prajnaparamita-mahayana'],
    primarySource: 'Mahāyānasūtrālaṅkāra 12.16–18; Mahāyānasaṃgraha 2.28–30',
    recallAnchor: '4 Abhiprāya + 4 Abhisandhi = Yogācāra scriptural decoding matrix.',
  },

  // 2. Maitreya–Asaṅga Corpus
  {
    id: 'yc-bodhisattvabhumi-tattvartha',
    name: 'Bodhisattvabhūmi Critique of Nihilistic Śūnyatā',
    tier: 'Intermediate',
    subfield: 'maitreya-asanga-corpus',
    definition:
      'The landmark argument in *Bodhisattvabhūmi* Ch. 4 (*Tattvārtha-paṭala*) asserting that genuine emptiness requires an existing *basis* (*vastu-mātra* / *paratantra*) that is empty *of* something else (*vastu-śūnyatā*), condemning total denial of *vastu* as *durgrhīta-śūnyatā* (misapprehended emptiness).',
    intuitiveAnalogy:
      'Saying "this room is empty of elephants" is meaningful only if *the room* is there to lack elephants; if you deny the room *and* the elephants, "emptiness" collapses into incoherent total nothingness.',
    mechanism:
      'Asaṅga formulates the "locative rule" of emptiness: *yena śūnyaṃ tad asad, yatra śūnyaṃ tad sad* ("that *of which* it is empty does not exist [conceptual superimpositions/linguistic designations]; that *in which* it is empty does exist [the bare dependent *vastu*]").',
    nuanceAndEdgeCases:
      'Prāsaṅgika Mādhyamikas criticize *Tattvārtha-paṭala* as reifying an ineffable *vastu-mātra* with inherent existence; Yogācārins reply that the *vastu* is strictly dependently co-arisen and devoid of *intrinsic* nature (*utpatti-niḥsvabhāva*), merely avoiding *nāstitā* (pure non-being).',
    argueAndTeachPlaybook:
      'Contrast *Tattvārtha-paṭala* directly with Nāgārjuna’s *Mūlamadhyamakakārikā* 24.18: both warn against *durgrhīta-śūnyatā* ("wrongly grasped emptiness"), yet disagree on whether a non-verbalizable dependent *vastu* remains.',
    linkedConceptIds: ['yc-abhuta-parikalpa', 'yc-paratantra-svabhava'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'early-buddhist-praxis'],
    primarySource: 'Yogācārabhūmi, Bodhisattvabhūmi Ch. 4 (Tattvārtha-paṭala)',
    recallAnchor: 'Empty OF labels (asad), locus IN dependent vastu (sad) → Anti-nihilist rule.',
  },
  {
    id: 'yc-mahayanasamgraha-ten-topics',
    name: 'Mahāyānasaṃgraha Ten-Point Architectonic',
    tier: 'Basic',
    subfield: 'maitreya-asanga-corpus',
    definition:
      'Asaṅga’s master blueprint of Mahāyāna superiority organized around ten progressive doctrinal pillars (*daśa-mahāyāna-lakṣaṇāni*)—from *ālayavijñāna* as the basis of knowables (*jñeyāśraya*) to *trikāya* fruition (*phala*).',
    intuitiveAnalogy:
      'Like a ten-story cathedral rising from subterranean foundation (*ālaya*), through ground-floor structural framing (*trisvabhāva* and *vijñaptimātra*), upward through ethical/meditative columns (*pāramitā*, *bhūmi*, *śikṣā*), to the spire of Awakened Bodies (*trikāya*).',
    mechanism:
      'Unlike loose sūtra anthologies, *Mahāyānasaṃgraha* links ontology, psychology, ethics, and Buddhology in strict logical succession: (1) *jñeyāśraya* (*ālaya*), (2) *jñeyalakṣaṇa* (*trisvabhāva*), (3) *jñeyalakṣaṇapraveśa* (*vijñaptimātra*), (4–5) causes/cultivation of *pāramitās*, (6–8) *śīla-samādhi-prajñā*, (9) *apratisṭhita-nirvāṇa*, (10) *buddha-phala* (*trikāya*).',
    nuanceAndEdgeCases:
      'Paramārtha’s 563 CE translation spawned the Chinese Shelun school, while Xuanzang’s 649 CE retranslation subordinated *Mahāyānasaṃgraha* to Vasubandhu’s *Triṃśikā* and Dharmapāla’s *Cheng Weishi Lun* in the Faxiang curriculum.',
    argueAndTeachPlaybook:
      'Use this 10-point outline as a semester-level syllabus map to prove that Yogācāra is a *complete Mahāyāna soteriology*, never merely an epistemological theory of perception.',
    linkedConceptIds: ['yc-alayavijnana', 'yc-trisvabhava', 'yc-asraya-paravrtti'],
    linkedSuiteIds: ['prajnaparamita-mahayana', 'chinese-buddhist-schools'],
    primarySource: 'Asaṅga, Mahāyānasaṃgraha (She dasheng lun), Prologue & Chs. 1–10',
    recallAnchor: '10 Pillars: Ālaya → Trisvabhāva → Vijñaptimātra → Praxis (4–8) → Nirvāṇa & Trikāya (9–10).',
  },
  {
    id: 'yc-satadharma-taxonomy',
    name: 'One Hundred Dharmas (Śatadharma) Mahāyāna Abhidharma',
    tier: 'Intermediate',
    subfield: 'maitreya-asanga-corpus',
    definition:
      'Yogācāra’s revision of the Sarvāstivāda 75-dharma catalog into 100 analytical categories (*Abhidharmasamuccaya* / *Śatadharmaprakāśamukha*), expanding *citta* from 1 to 8, *caittas* from 46 to 51, *rūpa* to 11, *viprayukta* to 24, and *asaṃskṛta* to 6.',
    intuitiveAnalogy:
      'Like upgrading an old operating system’s process table: you keep the basic taxonomy of mind, mental factors, form, and unconditioned states, but add background kernel daemons (*ālayavijñāna* and *kliṣṭamanas*) and reclassify external "matter" as perceptual appearance (*dharmāyatana-rūpa*).',
    mechanism:
      'By folding *ālayavijñāna* and *kliṣṭamanas* into *vijñāna-skandha*, adding 51 mental factors (5 *sarvatraga*, 5 *viniyata*, 11 *kuśala*, 6 *mūla-kleśa*, 20 *upakleśa*, 4 *aniyata*), and treating *asaṃskṛta* dharmas (including *tathatā*) as 6 analytical designations, Yogācāra reconciles Abhidharma precision with *dharma-nairātmya*.',
    nuanceAndEdgeCases:
      'Note the critical anti-realist twist: whereas Sarvāstivāda held its 75 dharmas as real *dravyas* (substances), Yogācāra treats its 24 *viprayukta-saṃskāras* (and all *dharmas* as labeled entities) as *prajñapti* (nominal designations) grounded in *vijñāna-pariṇāma*.',
    argueAndTeachPlaybook:
      'Teach the "5-group formula" (8 Citta + 51 Caitta + 11 Rūpa + 24 Viprayukta + 6 Asaṃskṛta = 100) to connect Suite 07 (Sarvāstivāda 75) directly to Suite 11.',
    linkedConceptIds: ['yc-sarvatraga-mental-factors', 'yc-alayavijnana'],
    linkedSuiteIds: ['sarvastivada-vaibhasika', 'theravada-abhidhamma'],
    primarySource: 'Asaṅga, Abhidharmasamuccaya; Vasubandhu (attr.), Mahāyāna-śatadharmaprakāśamukha (T1614)',
    recallAnchor: '8 + 51 + 11 + 24 + 6 = 100 Dharmas (Upgrading Sarvāstivāda’s 75).',
  },
  {
    id: 'yc-gotra-and-bija-potency',
    name: 'Gotra (Spiritual Lineage) & Uncontaminated Seeds',
    tier: 'Advanced',
    subfield: 'maitreya-asanga-corpus',
    definition:
      'The innate causal disposition (*gotra*) within the continuum of consciousness—distinguished into *prakṛtistha-gotra* (naturally abiding uncontaminated seeds) and *samudānīta-gotra* (acquired/nourished seeds)—determining an individual’s soteriological trajectory.',
    intuitiveAnalogy:
      'Like genetic potential vs. horticultural cultivation: even with rich soil and rain (Dharma teachings), whether a plant bears oak acorns or lotus blossoms depends on its native seed-strain (*gotra*), though watering (*samudānīta*) is still indispensable.',
    mechanism:
      'Already formulated in *Bodhisattvabhūmi* Ch. 1 (*Gotra-paṭala*) and *Mahāyānasūtrālaṅkāra* Ch. 3, *gotra* explains why hearing the same sūtra produces Śrāvaka renunciation in one listener, Pratyekabuddha solitude in another, and Bodhisattva *bodhicitta* in a third—without invoking fatalistic divine grace.',
    nuanceAndEdgeCases:
      'The *Mahāyānasūtrālaṅkāra* (3.11) explicitly mentions *agotra* (those temporarily or permanently lacking nirvanic *gotra*—*icchantikas*), igniting the massive East Asian controversy against *Ekayāna* (*Lotus Sūtra* / *Tathāgatagarbha*) universal Buddhahood.',
    argueAndTeachPlaybook:
      'Contrast *gotra* as pluralistic *seed-potencies* in classical Yogācāra (*YBh*, *Faxiang*) against *gotra* as the single universal *dharmadhātu* Buddha-nature in *Ratnagotravibhāga*.',
    linkedConceptIds: ['yc-panca-gotra-schism', 'yc-bija-six-characteristics'],
    linkedSuiteIds: ['tathagatagarbha-synthesis', 'prajnaparamita-mahayana'],
    primarySource: 'Yogācārabhūmi, Bodhisattvabhūmi Ch. 1 (Gotra-paṭala); Mahāyānasūtrālaṅkāra Ch. 3',
    recallAnchor: 'Prakṛtistha (innate) + Samudānīta (nourished) → 5 Gotras vs. Ekayāna tension.',
  },
  {
    id: 'yc-dharmadharmata-distinction',
    name: 'Dharma vs. Dharmatā (Phenomena & True Nature)',
    tier: 'Advanced',
    subfield: 'maitreya-asanga-corpus',
    definition:
      'The central structural dyad of Maitreya’s *Dharmadharmatāvibhāga*, distinguishing *dharma* (the dualistic appearing of non-existent objects via *abhūta-parikalpa*) from *dharmatā* (their non-dual suchness, devoid of subject-object split), and specifying how awakening flips perspective between the two.',
    intuitiveAnalogy:
      'Like mistaking mirage-shimmer for desert water (*dharma* as delusive appearance) vs. recognizing the sheer play of heat-refracted air free of any water (*dharmatā*): you don’t destroy the sky to realize the mirage was empty.',
    mechanism:
      'In *Dharmadharmatāvibhāga*, *dharma* is characterized by dualistic appearance (*dvayāvabhāsa*), whereas *dharmatā* is *tathatā* without bifurcation. Entering *dharmatā* requires *nirvikalpa-jñāna* (non-conceptual wisdom), which achieves *āśraya-parāvṛtti* by abandoning dualistic *dharma*-apprehension while preserving phenomenal responsiveness in post-meditative wisdom (*pṛṣṭhalabdha-jñāna*).',
    nuanceAndEdgeCases:
      'Notice the subtle asymmetry: *dharma* and *dharmatā* are neither simply two separate realms nor crudely identical—like water and ice, or rope and illusory snake, *dharmatā* is the true mode of *dharma* once superimposition ceases.',
    argueAndTeachPlaybook:
      'Use *Dharmadharmatāvibhāga*’s neat two-part architecture as an accessible bridge between *Madhyāntavibhāga*’s technical *abhūta-parikalpa* and Tibetan Mahāmudrā/Dzogchen *sems* vs. *sems nyid* distinctions.',
    linkedConceptIds: ['yc-abhuta-parikalpa', 'yc-asraya-paravrtti'],
    linkedSuiteIds: ['tathagatagarbha-synthesis', 'tibetan-scholasticism'],
    primarySource: 'Maitreya–Asaṅga, Dharmadharmatāvibhāga (Chos dang chos nyid rnam par ’byed pa)',
    recallAnchor: 'Dharma = dualistic appearance (abhūta-parikalpa); Dharmatā = non-dual suchness (tathatā).',
  },

  // 3. Vasubandhu’s Vijñaptimātratā Proofs
  {
    id: 'yc-four-realist-objections',
    name: 'The Four Realist Objections (Viṃśatikā v. 2)',
    tier: 'Basic',
    subfield: 'vasubandhu-vijnaptimatra',
    definition:
      'The four decisive common-sense and realist challenges raised against *vijñaptimātra* in *Viṃśatikā* v. 2: if external objects do not exist, why are experiences constrained by (1) specific place (*deśa-niyama*), (2) specific time (*kāla-niyama*), (3) shared intersubjectivity (*santānāniyama*), and (4) causal efficacy (*kṛtyakriyā*)?',
    intuitiveAnalogy:
      'If there is no real fire out there, why does fire only burn in the fireplace (place), only when lit (time), for everyone in the room (shared), and actually boil water (efficacy)?',
    mechanism:
      'Vasubandhu answers all four without invoking external matter: (1–2) dreams have fixed place and time without external objects; (3) *pretas* (hungry ghosts) collectively hallucinate a river of pus due to shared karmic maturation (*vipāka-niyama*); (4) nocturnal emission (*svapnopaghāta*) and Avīci hell-guardians prove non-existent objects produce real physiological/karmic effects.',
    nuanceAndEdgeCases:
      'Vasubandhu does *not* say waking life *is* a private dream! Dreams prove spatial/temporal determination is possible without external matter; *pretas* and hell-guardians prove intersubjective determination and real efficacy arise from shared karmic *bījas*.',
    argueAndTeachPlaybook:
      'Always present *Viṃśatikā* vv. 2–7 as a 4-row matrix showing how each realist constraint gets its own tailored internalist counterexample (Dream → *Pretas* → Nocturnal emission → Hell-guardians).',
    linkedConceptIds: ['yc-vijnaptimatra', 'yc-karmic-consensus-preta-river'],
    linkedSuiteIds: ['sautrantika-critique', 'analytic-buddhist-philosophy'],
    primarySource: 'Vasubandhu, Viṃśatikākārikā & Vṛtti vv. 2–7',
    recallAnchor: 'Deśa, Kāla, Santānāniyama, Kṛtyakriyā → answered by Dream, Pretas, Wet Dream, Hell-Guards.',
  },
  {
    id: 'yc-karmic-consensus-preta-river',
    name: 'Karmic Consensus & Intersubjectivity (Sādhāraṇa-karma)',
    tier: 'Intermediate',
    subfield: 'vasubandhu-vijnaptimatra',
    definition:
      'Vasubandhu and Asaṅga’s explanation of shared objective reality without external physical matter: distinct mind-streams (*santāna*) whose past *karmic seeds* have matured similarly project coordinated, mutually aligned perceptual representations (*sādhāraṇa-vipāka*).',
    intuitiveAnalogy:
      'Like multiple players logged into the same multiplayer simulation whose local screens render the same mountain at the same coordinates—not because a physical mountain sits inside the server room, but because synchronized code governs every screen.',
    mechanism:
      'In *Viṃśatikā* v. 3–4 and *Mahāyānasaṃgraha* 2.14, groups of hungry ghosts (*pretas*) simultaneously see a river as pus and blood, humans see water, fish see a dwelling, and *devas* see lapis lazuli. There is no single objective essence ("water-in-itself") independent of karmic perceptual maturation.',
    nuanceAndEdgeCases:
      'Critics object that synchronized *vipāka* requires either a divine orchestrator (God) or prior intersubjective communication. Vasubandhu replies via beginningless *parasparādhipatitva* (mutual conditioning across mind-streams, v. 18) and shared past-action vows/habits, requiring no cosmic creator.',
    argueAndTeachPlaybook:
      'Use *karmic consensus* to demolish the single biggest beginner objection to Yogācāra ("If it’s mind-only, why can’t I walk through walls or turn rocks into gold?"): individual whim cannot override deeply sedimented *shared* karmic maturation.',
    linkedConceptIds: ['yc-four-realist-objections', 'yc-parasparadhipatitva'],
    linkedSuiteIds: ['sautrantika-critique', 'analytic-buddhist-philosophy'],
    primarySource: 'Vasubandhu, Viṃśatikā vv. 3–4, 18; Asaṅga, Mahāyānasaṃgraha 2.14',
    recallAnchor: 'Same river = pus (preta) / water (human) / nectar (deva) → Shared karma replaces external matter.',
  },
  {
    id: 'yc-paramanu-mereological-refutation',
    name: 'Mereological Refutation of Indivisible Atoms (Paramāṇu-khaṇḍana)',
    tier: 'Advanced',
    subfield: 'vasubandhu-vijnaptimatra',
    definition:
      'Vasubandhu’s lethal *reductio ad absurdum* in *Viṃśatikā* vv. 11–15 showing that external physical objects cannot exist as (a) one macro-whole, (b) many isolated indivisible atoms (*paramāṇu*), or (c) aggregates (*saṃhata*) of indivisible atoms.',
    intuitiveAnalogy:
      'Consider a central dimensionless point-cube surrounded by six neighbors (north, south, east, west, top, bottom): either the central point has six distinct faces—meaning it *has parts* and isn’t indivisible—or all six neighbors collapse into the exact same point, making Mount Everest the size of a single speck!',
    mechanism:
      'Against Vaiśeṣika wholes (*avayavin*) and Vaibhāṣika/Sautrāntika atomism: (1) a macro-whole cannot be perceived at once when part is occluded; (2) single *paramāṇus* are imperceptible; (3) if *paramāṇus* touch or join from six cardinal directions (*ṣaṭkena yugapad yogāt*), they possess six spatial parts (*ṣaḍaṃśatā*). If they occupy the exact same locus (*samāna-deśatva*) without parts, a mountain cannot exceed a single atom’s volume. Hence gross extended matter is conceptually incoherent.',
    nuanceAndEdgeCases:
      'Dignāga sharpens this exact argument in *Ālambanaparīkṣā* vv. 1–5 (atoms aren’t the image *ākāra*, aggregates aren’t real *dravya*); Vaibhāṣika master Saṅghabhadra tried to dodge it by asserting atoms have spatial *intervals* without touching, which Vasubandhu pre-refutes via shadow/occlusion (*chāyā-vṛti*, v. 14).',
    argueAndTeachPlaybook:
      'Walk students step-by-step through *Viṃśatikā* vv. 11–15 as a pure deductive dilemma: Yogācāra doesn’t merely *assert* idealism; it claims external realism collapses on its own mereological geometry.',
    linkedConceptIds: ['yc-vijnaptimatra', 'yc-four-realist-objections'],
    linkedSuiteIds: ['sarvastivada-vaibhasika', 'sautrantika-critique', 'pramana-epistemology'],
    primarySource: 'Vasubandhu, Viṃśatikākārikā & Vṛtti vv. 11–15',
    recallAnchor: '6-direction contact → 6 parts (contradicts indivisibility) OR same point → zero macroscopic size.',
  },
  {
    id: 'yc-parasparadhipatitva',
    name: 'Mutual Conditioning of Mind-Streams (Parasparādhipatitva)',
    tier: 'Advanced',
    subfield: 'vasubandhu-vijnaptimatra',
    definition:
      'Vasubandhu’s solution to intersubjective causal interaction (such as a teacher instructing a student, or a demon harming a victim) in *Viṃśatikā* vv. 18–20: mental representations in one stream act as governing conditions (*adhipati-pratyaya*) triggering transformations in another stream.',
    intuitiveAnalogy:
      'Like two wireless transceivers: no physical copper wire passes between them, yet a signal emitted by one consciousness induces a corresponding cognitive state—even trauma or awakening—in the other.',
    mechanism:
      'In *Viṃśatikā* v. 18, the realist asks: "If there are no external bodies or swords, how can a butcher kill sheep, or a bad teacher corrupt a disciple?" Vasubandhu replies that *vijñaptis* determine one another reciprocally (*parasparādhipatitvena*), citing the *Karmasiddhi*-style cases where rishis’ mental anger destroys whole towns or a Buddha’s compassionate *adhipati* causes listeners to experience teachings.',
    nuanceAndEdgeCases:
      'This decisively refutes the charge that Yogācāra is *solipsism* (one mind alone in the universe). Vasubandhu explicitly affirms a plurality of distinct, mutually influencing consciousness-streams (*santānāntara*), later defended formally by Dharmakīrti in *Santānāntarasiddhi*.',
    argueAndTeachPlaybook:
      'Deploy *Viṃśatikā* v. 18 whenever someone says "Yogācāra makes murder harmless or impossible because there are no real bodies": volitional intent (*cetanā*) directly disrupts the other stream’s *jīvitendriya* / *ālaya*-continuity.',
    linkedConceptIds: ['yc-karmic-consensus-preta-river', 'yc-four-realist-objections'],
    linkedSuiteIds: ['pramana-epistemology', 'early-buddhist-praxis'],
    primarySource: 'Vasubandhu, Viṃśatikākārikā & Vṛtti vv. 18–21',
    recallAnchor: 'Not solipsism: plural mind-streams affect each other via adhipati-pratyaya (governing condition).',
  },
  {
    id: 'yc-dream-waking-epistemic-asymmetry',
    name: 'Dream–Waking Asymmetry & Retrospective Awakening',
    tier: 'Intermediate',
    subfield: 'vasubandhu-vijnaptimatra',
    definition:
      'Vasubandhu’s reply in *Viṃśatikā* vv. 16–17 to the objection that we *know* external objects exist through direct perception (*pratyakṣa*) unlike dreams: just as dreamers do not realize their dream objects are mind-only until they wake up, ordinary beings do not realize waking objects are *vijñaptimātra* until supramundane awakening.',
    intuitiveAnalogy:
      'Inside a lucidless dream, pinching yourself only produces a *dream-pinch* that feels utterly physical; only upon waking does the epistemic asymmetry between "real" and "dreamt" dissolve in retrospect.',
    mechanism:
      'First (v. 16), Vasubandhu notes that by the time conceptual consciousness judges "I saw blue," the sensory instant has already vanished (echoing Sautrāntika representationalism), so direct apprehension of an external physical object is never verified. Second (v. 17), the sleeping mind is overpowered by torpor (*middha*), whereas the waking mind is overpowered by the deep sleep of beginningless false conceptualization (*vitatha-vikalpābhyāsa-vāsanā-nidrā*).',
    nuanceAndEdgeCases:
      'Notice the crucial distinction: waking experience is *more coherent and stable* than nightly dreams (because driven by deeper, shared *ālaya-bījas*), so Vasubandhu does not claim waking life is chaotic—only that its *epistemic claim to mind-independent externality* stands on the same footing as a dream prior to awakening.',
    argueAndTeachPlaybook:
      'Pair *Viṃśatikā* v. 17 with Zhuangzi’s butterfly dream or Descartes’ Dream Argument—then highlight the *soteriological twist*: Descartes invokes a non-deceiving God to restore external matter, whereas Vasubandhu uses awakening (*lokottara-jñāna*) to transcend subject-object realism altogether.',
    linkedConceptIds: ['yc-four-realist-objections', 'yc-vijnaptimatra'],
    linkedSuiteIds: ['sautrantika-critique', 'analytic-buddhist-philosophy'],
    primarySource: 'Vasubandhu, Viṃśatikākārikā & Vṛtti vv. 16–17',
    recallAnchor: 'Middha (sleep-torpor) vs. Vāsanā-nidrā (habit-slumber of ignorance): both appear real until waking.',
  },

  // 4. The Eight Consciousnesses Model
  {
    id: 'yc-bija-six-characteristics',
    name: 'Six Characteristics of Bīja (Seeds)',
    tier: 'Advanced',
    subfield: 'eight-consciousnesses',
    definition:
      'Asaṅga’s technical specification (*Mahāyānasaṃgraha* 1.23, elaborated in *Cheng Weishi Lun* Ch. 2) of the six strict criteria defining karmic seeds (*bīja*) in *ālayavijñāna* so they explain causality without violating momentariness or slipping into substantialism.',
    intuitiveAnalogy:
      'Six safety-locks preventing "karmic seed" from turning into a tiny immortal soul-pellet: each seed must constantly tick moment-to-moment, coexist with its sprout at birth, stay in one stream, keep its moral color, wait for helpers, and yield only its own species.',
    mechanism:
      'The six criteria (*bīja-ṣaḍ-lakṣaṇa*): (1) *kṣaṇikatva* (momentariness—perishes and regenerates each instant), (2) *sahabhūtva* (simultaneity with its fruit—the seed producing an active *pravṛtti-vijñāna* coexists at that instant), (3) *santānānuvṛtti* (continuous homogeneous series in *ālaya*), (4) *niyata-gotra/kula* (moral determinacy—wholesome yields wholesome, etc.), (5) *pratyayāpekṣā* (dependence on auxiliary conditions), (6) *svaphala-niyama* (attraction of its own specific result—form-seed yields form, mind-seed yields mind).',
    nuanceAndEdgeCases:
      'Notice criterion (2) *simultaneity*: while a seed reproduces *itself* as a sequential *bīja*-series over time (heterogeneous moment-to-moment), the seed’s causal production of an *active manifest dharma* (*samudācāra*) is *simultaneous* (*sahabhū*)—bypassing Sarvāstivāda past-to-present action at a distance!',
    argueAndTeachPlaybook:
      'Use the Six Characteristics to crush the caricature of *bīja* as a permanent soul-substance: criterion (1) *kṣaṇikatva* explicitly disqualifies *bījas* from being eternal *Ātman* or unconditioned *asaṃskṛta* realities.',
    linkedConceptIds: ['yc-alayavijnana', 'yc-vasana-mutual-perfuming'],
    linkedSuiteIds: ['sautrantika-critique', 'sarvastivada-vaibhasika'],
    primarySource: 'Asaṅga, Mahāyānasaṃgraha 1.23; Xuanzang, Cheng Weishi Lun Ch. 2',
    recallAnchor: 'Momentary, Simultaneous-with-fruit, Continuous, Morally fixed, Condition-dependent, Fruit-specific.',
  },
  {
    id: 'yc-vasana-mutual-perfuming',
    name: 'Triadic Mutual Perfuming (Bīja → Manifest → Vāsanā)',
    tier: 'Intermediate',
    subfield: 'eight-consciousnesses',
    definition:
      'The dynamic feedback loop (*anyonyādhipatitva* / 三法展轉因果) whereby latent seeds (*bīja*) in *ālayavijñāna* generate active *pravṛtti-vijñānas*, which simultaneously perfume (*vāsanā*) fresh or strengthened seeds back into *ālayavijñāna*.',
    intuitiveAnalogy:
      'Like a candle flame and its melted wax, or a speaker playing into a recorder that feeds back into an amplifier: each active thought both *comes from* a latent habit and *carves* that habit deeper in the very same instant.',
    mechanism:
      'In *Mahāyānasaṃgraha* 1.24–27 and *Cheng Weishi Lun* Ch. 2, *ālayavijñāna* and *pravṛtti-vijñānas* stand in mutual causality (*anyonyaphala-bhāva*) like a bundle of reeds leaning against each other (*naḍakalāpika*). Only two things can perfume *ālaya*: the *pravṛtti-vijñānas* (capable of active moral/deluded valuation) and *ālaya* itself must be *capable of being perfumed* (constant, neutral, non-resistant, intimate).',
    nuanceAndEdgeCases:
      'Why can’t *ālayavijñāna* perfume itself directly, or *pravṛtti-vijñāna* receive perfumings? Because *ālaya* is neutral and non-assertive (only receptive), whereas *pravṛtti-vijñānas* are intermittent (breaking continuity if used as storehouse).',
    argueAndTeachPlaybook:
      'Draw the 3-node simultaneous triangle on the board (*Bīja* → *Current Dharma* → *New Bīja*) to show how Yogācāra preserves karmic feedback without needing past actions to survive in a Vaibhāṣika third-time reality.',
    linkedConceptIds: ['yc-bija-six-characteristics', 'yc-alayavijnana'],
    linkedSuiteIds: ['sautrantika-critique', 'theravada-abhidhamma'],
    primarySource: 'Asaṅga, Mahāyānasaṃgraha 1.24–27; Vasubandhu, Triṃśikā v. 19; Cheng Weishi Lun Ch. 2',
    recallAnchor: 'Seed (bīja) → Active Thought (samudācāra) → Fresh Imprint (vāsanā) — simultaneous loop.',
  },
  {
    id: 'yc-sarvatraga-mental-factors',
    name: 'Concomitant Factors of Ālaya & Kliṣṭamanas',
    tier: 'Advanced',
    subfield: 'eight-consciousnesses',
    definition:
      'The precise Abhidharma inventory of mental factors (*caittas*) accompanying the 8th and 7th consciousnesses in *Triṃśikā* vv. 3–6: *ālaya* associates *only* with the five *sarvatraga* factors and *upekṣā* feeling, while *kliṣṭamanas* adds the four root self-afflictions (*kleśas*).',
    intuitiveAnalogy:
      'The 8th consciousness runs on a minimalist five-process kernel (contact, attention, neutral feeling, recognition, basic impulse) with zero emotional bias; the 7th consciousness layers an obsessive four-part ego-daemon right on top of it.',
    mechanism:
      '*Triṃśikā* v. 3–4 restricts *ālayavijñāna* to *sparśa, manaskāra, vedanā (upekṣā), saṃjñā, cetanā* because strong determinative or wholesome/unwholesome *caittas* (like *chanda*, *prajñā*, *lobha*, *dveṣa*) would prevent it from impartially holding opposite karmic seeds. *Triṃśikā* v. 6 assigns *kliṣṭamanas* the four *kleśas*: *ātma-dṛṣṭi* (belief in self), *ātma-moha* (delusion about self), *ātma-māna* (ego-pride), and *ātma-sneha* (ego-craving).',
    nuanceAndEdgeCases:
      'In *Cheng Weishi Lun* Ch. 4, Dharmapāla adds *styāna, auddhatya, aśraddhya, kausīdya, pramāda, muṣitasmṛtitā, vikṣepa, asaṃprajanya* (eight *upakleśas*) plus *dhī*/*mati* to *kliṣṭamanas*’s entourage, bringing its *caittas* to 18—a fine point distinguishing Dharmapāla from Sthiramati.',
    argueAndTeachPlaybook:
      'Ask students: "Why must *ālayavijñāna*’s *vedanā* be exclusively *upekṣā* (neutral)?" Walking through the logic reveals why Yogācāra *caitta* lists are rigorous functional architecture, not arbitrary memorization.',
    linkedConceptIds: ['yc-alayavijnana', 'yc-klistamanas'],
    linkedSuiteIds: ['theravada-abhidhamma', 'sarvastivada-vaibhasika'],
    primarySource: 'Vasubandhu, Triṃśikā vv. 3–6; Cheng Weishi Lun Ch. 3–4',
    recallAnchor: 'Ālaya = 5 Sarvatraga + Upekṣā; Kliṣṭamanas = 5 Sarvatraga + 4 Self-Kleśas.',
  },
  {
    id: 'yc-pravrtti-vijnana-waves',
    name: 'Six Pravṛtti-vijñānas & the Ocean–Waves Simile',
    tier: 'Basic',
    subfield: 'eight-consciousnesses',
    definition:
      'The six surface cognitive faculties (eye, ear, nose, tongue, body, and *manovijñāna*) arising simultaneously or sequentially from *ālayavijñāna* according to conditions, likened in *Triṃśikā* v. 15 and *Laṅkāvatāra* to waves stirred on water.',
    intuitiveAnalogy:
      'When wind hits an ocean, one wave or five waves may rise together on the surface; when the wind drops, the waves subside back into the water without the ocean itself ceasing or moving to another country.',
    mechanism:
      '*Triṃśikā* v. 15 explicitly permits multiple sensory consciousnesses to operate *simultaneously* (*saha na vā*), overturning the Vaibhāṣika/Theravāda rule that only one consciousness-moment can arise at a time. Meanwhile, *Triṃśikā* v. 16 notes five specific conditions where the 6th *manovijñāna* temporarily halts (unconscious heavens *asaṃjñika*, *asaṃjñi-samāpatti*, *nirodha-samāpatti*, dreamless sleep, and fainting), while the 8th *ālaya* continues unbroken.',
    nuanceAndEdgeCases:
      'Be careful with the ocean-wave metaphor! In *Saṃdhinirmocana* / *Triṃśikā* v. 15, the ocean is *ālaya* (conditioned storehouse); in *Laṅkāvatāra* / *Awakening of Faith*, the ocean is often identified with pure *tathāgatagarbha* stirred by the wind of ignorance.',
    argueAndTeachPlaybook:
      'Use *Triṃśikā* v. 16’s "five states of unconsciousness" as an empirical thought experiment showing *why* Buddhism needed an 8th consciousness beneath the 6th: if *manovijñāna* stops in fainting or dreamless sleep, what keeps you alive and wakes you up with your memories intact?',
    linkedConceptIds: ['yc-alayavijnana', 'yc-nirodhasamapatti-continuity'],
    linkedSuiteIds: ['theravada-abhidhamma', 'tathagatagarbha-synthesis'],
    primarySource: 'Vasubandhu, Triṃśikā vv. 8–16; Saṃdhinirmocana Sūtra Ch. 5',
    recallAnchor: 'Waves rise together or singly (saha na vā); 6th stops in 5 states, 8th keeps flowing.',
  },
  {
    id: 'yc-nirodhasamapatti-continuity',
    name: 'Nirodhasamāpatti & the Death–Rebirth Continuity Problem',
    tier: 'Advanced',
    subfield: 'eight-consciousnesses',
    definition:
      'The decisive Abhidharma problem solved by *ālayavijñāna*: how a meditator in *nirodhasamāpatti* (attainment of cessation, where all six *pravṛtti-vijñānas* and feelings/perceptions cease) remains biologically alive and later emerges with mental continuity, without invoking Vaibhāṣika *prāpti* or Sautrāntika discontinuous *citta-santāna* leaps.',
    intuitiveAnalogy:
      'Like putting a computer into deep hibernation: the screen, keyboard, and active browser tabs (*pravṛtti-vijñānas*) shut down completely, yet the SSD memory state (*ālayavijñāna*) maintains system integrity and power-readiness so the user doesn’t die or reboot as a stranger.',
    mechanism:
      'In Vasubandhu’s *Karmasiddhiprakaraṇa* and *Yogācārabhūmi* (*Viniścayasaṃgrahaṇī* Eight Proofs of Ālaya), Vaibhāṣikas claimed a subtle *manovijñāna* remained (contradicting sūtra) or appealed to unmanifest *prāpti*, while Sautrāntikas said mind arises directly from the material body (*rūpa-bīja*), risking materialism (*Lokāyata*). Yogācāra posits *ālayavijñāna* as the subtle, uninterrupted somatic-appropriating consciousness (*ādāna*) persisting throughout *nirodhasamāpatti*, deep sleep, and fetal conception (*pratisandhi*).',
    nuanceAndEdgeCases:
      'Notice the subtle *Triṃśikā* v. 7 detail: in *nirodhasamāpatti*, *kliṣṭamanas* ALSO temporarily halts alongside the six *pravṛtti-vijñānas*, leaving *ālayavijñāna* alone sustaining the physical faculties!',
    argueAndTeachPlaybook:
      'Walk through the *Karmasiddhiprakaraṇa* debate step-by-step: *ālayavijñāna* was NOT invented out of metaphysical vanity; it was engineered to solve real Abhidharma puzzles in *nirodhasamāpatti*, karmic delay, and embryonic rebirth.',
    linkedConceptIds: ['yc-alayavijnana', 'yc-adana-vijnana'],
    linkedSuiteIds: ['sarvastivada-vaibhasika', 'sautrantika-critique', 'theravada-abhidhamma'],
    primarySource: 'Vasubandhu, Karmasiddhiprakaraṇa; Yogācārabhūmi (Viniścayasaṃgrahaṇī, 8 Proofs)',
    recallAnchor: 'In Nirodhasamāpatti: 6 pravṛttis + kliṣṭamanas pause; only ālayavijñāna sustains life.',
  },

  // 5. Trisvabhāva Three Natures
  {
    id: 'yc-parikalpita-svabhava',
    name: 'Parikalpita-svabhāva (The Imagined Nature)',
    tier: 'Basic',
    subfield: 'trisvabhava-three-natures',
    definition:
      'The falsely imputed nature (*parikalpita*): independent external objects, intrinsic essences (*svabhāva*), and an autonomous grasping self superimposed by language (*abhilāpa*) and dualistic conceptualization onto dependent appearances—completely devoid of reality (*lakṣaṇa-niḥsvabhāva*).',
    intuitiveAnalogy:
      'The venomous snake imagined in a dim hallway where only a coiled hemp rope lies: the "snake" has zero independent existence, cannot bite (except via panic-induced delusion), and vanishes completely once light reveals the rope.',
    mechanism:
      'In *Triṃśikā* v. 20, *parikalpita* is defined as "whatever object (*yena yena vikalpena yad yad vastu vikalpyate*) is discriminated by whatever conceptual construction—its own-being does not exist." Crucially, it is not *false appearances* alone, but the *reified ontological interpretation* that appearances belong to mind-independent things and a real ego.',
    nuanceAndEdgeCases:
      'In *Cheng Weishi Lun* Ch. 8, Xuanzang distinguishes two components of *parikalpita*: *neng-bianji* (the conceptualizing consciousness—which itself is *paratantra*!) and *suo-bianji* (the imputed subject/object essence—which is *parikalpita* and completely non-existent). Don’t confuse the *act* of imagining (*paratantra*) with its *imagined content* (*parikalpita*)!',
    argueAndTeachPlaybook:
      'Emphasize that *parikalpita* is *not* abolished by destroying the world—it is *unreal from the start*, so you abolish it simply by *seeing through it* (*parijñā*).',
    linkedConceptIds: ['yc-trisvabhava', 'yc-paratantra-svabhava'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'pramana-epistemology'],
    primarySource: 'Vasubandhu, Triṃśikā v. 20; Saṃdhinirmocana Sūtra Ch. 6',
    recallAnchor: 'Imputed duality/essences = non-existent (lakṣaṇa-niḥsvabhāva), known and abandoned.',
  },
  {
    id: 'yc-paratantra-svabhava',
    name: 'Paratantra-svabhāva (The Other-Dependent Nature)',
    tier: 'Basic',
    subfield: 'trisvabhava-three-natures',
    definition:
      'The causally dependent nature (*paratantra*): the conditioned stream of cognitive appearances (*abhūta-parikalpa* / *vijñāna-pariṇāma*) arising strictly from conditions (*pratyayodbhava*), functioning as the hinge between delusive *saṃsāra* and liberated *nirvāṇa*.',
    intuitiveAnalogy:
      'The coiled rope itself lying in the hallway—it really is there as braided hemp fibers caused by flax and twisting, yet it is *not* a snake; it is the neutral site where either snake-delusion (*parikalpita*) or rope-clarity (*pariniṣpanna*) occurs.',
    mechanism:
      'In *Mahāyānasaṃgraha* 2.29, Asaṅga calls *paratantra* two-sided ("like gold-bearing ore"): insofar as it is grasped through *parikalpita* duality, it constitutes *saṃkleśa* (defilement); insofar as it is realized free of *parikalpita*, its very dependent flow embodies *vyavadāna* (purification).',
    nuanceAndEdgeCases:
      'Key historical split: does *paratantra* vanish completely at Buddhahood, or continue in purified form? In Xuanzang/Dharmapāla, pure *anāsrava paratantra* continues as the Four Wisdoms and *nirmāṇakāya*; in Paramārtha and some *Trisvabhāvanirdeśa* readings, dualistic *paratantra* dissolves into pure *pariniṣpanna*.',
    argueAndTeachPlaybook:
      'Teach *paratantra* as Yogācāra’s direct translation of *pratītyasamutpāda*: it affirms causal reality against nihilism while denying self-origination (*utpatti-niḥsvabhāvatā*) against eternalism.',
    linkedConceptIds: ['yc-trisvabhava', 'yc-abhuta-parikalpa', 'yc-parinispanna-svabhava'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'nagarjuna-madhyamaka'],
    primarySource: 'Vasubandhu, Triṃśikā v. 21; Asaṅga, Mahāyānasaṃgraha 2.29',
    recallAnchor: 'Dependent flow arising from conditions: hinge of both delusion (when dualized) and awakening.',
  },
  {
    id: 'yc-parinispanna-svabhava',
    name: 'Pariniṣpanna-svabhāva (The Consummate Nature)',
    tier: 'Intermediate',
    subfield: 'trisvabhava-three-natures',
    definition:
      'The consummate or perfected nature (*pariniṣpanna*): the constant, unconditioned absence (*sadā rahitatā*) of the *parikalpita* subject-object duality within *paratantra*—identical to *tathatā* (suchness) and *śūnyatā*.',
    intuitiveAnalogy:
      'The sheer snake-lessness of the rope, or the emptiness of a real elephant inside the magician’s illusion: it is not a second object floating beside the rope, nor a cosmic marble throne behind the universe.',
    mechanism:
      '*Triṃśikā* vv. 21–22 states rigorously: *niṣpannas tasya pūrveṇa sadā rahitatā tu yā / ata eva sa naivānyo nānanyaḥ paratantrataḥ* ("The consummate is *paratantra*’s perpetual state of being devoid of the first [*parikalpita*]; therefore it is neither different from nor identical with *paratantra*"). Just as impermanence is neither separate from nor identical to a pot, *pariniṣpanna* is the dharmatā of *paratantra*.',
    nuanceAndEdgeCases:
      'This verse (*Triṃśikā* v. 22) is the single strongest canonical rebuttal against accusing classical Yogācāra of Advaita Vedānta absolutism: *pariniṣpanna* is relational *non-duality* (*dvaya-abhāva*), not a monistic cosmic substance apart from dependent phenomena.',
    argueAndTeachPlaybook:
      'Have students memorize the impermanence/pot analogy (*anityatādivat*, *Triṃśikā* v. 22): just as "impermanence" isn’t a hidden second substance inside a clay pot, *pariniṣpanna* isn’t a metaphysical realm hiding behind *paratantra*.',
    linkedConceptIds: ['yc-trisvabhava', 'yc-tsn-magical-elephant'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'tathagatagarbha-synthesis'],
    primarySource: 'Vasubandhu, Triṃśikā vv. 21–22; Madhyāntavibhāga 1.1',
    recallAnchor: 'Paratantra’s permanent lack of Parikalpita — neither other than nor identical to Paratantra.',
  },
  {
    id: 'yc-tsn-magical-elephant',
    name: 'Trisvabhāvanirdeśa Magical-Elephant Analogy',
    tier: 'Intermediate',
    subfield: 'trisvabhava-three-natures',
    definition:
      'The celebrated pedagogical illustration in *Trisvabhāvanirdeśa* vv. 27–30 mapping the Three Natures onto a magician conjuring an illusory elephant from a piece of wood and a mantra.',
    intuitiveAnalogy:
      'A stage illusionist casts a spell on a wooden block so spectators panic at a charging elephant. Three things are analytically distinguishable in one scene: the real-elephant-ness they panic over (*parikalpita*), the shimmering visual shape caused by the spell (*paratantra*), and the absolute absence of any elephant in that shape (*pariniṣpanna*).',
    mechanism:
      'In TSN vv. 27–30: (1) *ākṛti-mātra* (the bare illusory elephant-appearance produced by *mantra* and wood) = *paratantra*; (2) *hasti-bhāva* (the real elephant imagined to be present) = *parikalpita*; (3) *tatrābhāvo yaḥ hastinaḥ* (the non-existence of the real elephant in that appearance) = *pariniṣpanna*. The root wood (*kāṣṭha*) represents *tathatā* / the non-conceptual basis revealed when the spell breaks (vv. 31–33).',
    nuanceAndEdgeCases:
      'TSN v. 32–33 makes a subtle yogic point: perceiving the truth happens *simultaneously* (*yugapad*)—knowing *paratantra*, abandoning *parikalpita*, and realizing *pariniṣpanna* occur in one flash of non-dual insight, just as realizing there is no elephant simultaneously stops panic and unveils the wood.',
    argueAndTeachPlaybook:
      'Use the *Trisvabhāvanirdeśa* elephant instead of the rope-snake whenever teaching advanced classes, because the rope-snake lacks an explicit third term for the *shimmering illusion* (*paratantra*) itself, whereas the magician-wood-appearance-elephant maps all layers cleanly.',
    linkedConceptIds: ['yc-trisvabhava', 'yc-parinispanna-svabhava'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'prajnaparamita-mahayana'],
    primarySource: 'Vasubandhu (attr.), Trisvabhāvanirdeśa vv. 27–34',
    recallAnchor: 'Appearance = Paratantra; Real Elephant = Parikalpita; Elephant’s Absence = Pariniṣpanna (Wood = Tathatā).',
  },
  {
    id: 'yc-grhya-grahaka-dvaya',
    name: 'Deconstruction of Subject–Object Duality (Grāhya–Grāhaka)',
    tier: 'Intermediate',
    subfield: 'trisvabhava-three-natures',
    definition:
      'The core Yogācāra therapeutic insight (*Triṃśikā* vv. 26–28, *Madhyāntavibhāga* 1.3–6) that *vijñaptimātratā* is not complete while the meditator still clings to "all this is mind-only" as an object grasped by a mental subject; both poles of *grāhya* (grasped) and *grāhaka* (grasper) must mutually collapse.',
    intuitiveAnalogy:
      'Like using one thorn to pull out another thorn and then throwing both away: first you use "mind-only" to remove external-object clinging (*grāhya*), and once external objects dissolve, the internal "grasping mind" (*grāhaka*) has nothing left to stand against and dissolves too.',
    mechanism:
      'In *Triṃśikā* v. 26–28: as long as consciousness rests in *vijñaptimātratā* with an apprehending concept ("this is mind-only"), the latent tendency toward duality (*grāha-dvaya-anuśaya*) remains active. Only when consciousness no longer apprehends *any* object (*yadā tv ālambanaṃ jñānaṃ naivopalabhate tadā*) does it abide in true *vijñaptimātratā*, because without a grasped (*grāhya*), there can be no grasper (*grāhaka*).',
    nuanceAndEdgeCases:
      '*Madhyāntavibhāga* 1.6 codifies this as a two-step yogic ladder: first, relying on *upalabdhi* (apprehension of mind-only) produces *anupalabdhi* (non-apprehension of external objects); second, relying on *anupalabdhi* of objects produces *anupalabdhi* of the apprehending mind itself!',
    argueAndTeachPlaybook:
      'Quote *Triṃśikā* vv. 27–28 to defeat the stereotype that Yogācāra stops at subjective idealism: *Triṃśikā* explicitly declares saying "all this is mind-only" and *holding onto it as an object* means you have *not yet entered* true *vijñaptimātratā*!',
    linkedConceptIds: ['yc-vijnaptimatra', 'yc-abhuta-parikalpa'],
    linkedSuiteIds: ['prajnaparamita-mahayana', 'chan-and-zen-philosophy'],
    primarySource: 'Vasubandhu, Triṃśikā vv. 26–28; Madhyāntavibhāga 1.6–7',
    recallAnchor: 'No Grāhya (grasped object) → No Grāhaka (grasping subject): v. 27 refutes "Mind-only" reification!',
  },

  // 6. Āśraya-parāvṛtti & Four Wisdoms
  {
    id: 'yc-dvidha-avarana',
    name: 'Twofold Obscuration (Kleśāvaraṇa & Jñeyāvaraṇa)',
    tier: 'Basic',
    subfield: 'asraya-paravrtti-wisdoms',
    definition:
      'The Mahāyāna–Yogācāra division of mental obstacles into *kleśāvaraṇa* (afflictive obscurations rooted in *ātma-grāha* that bind beings to *saṃsāra*) and *jñeyāvaraṇa* (cognitive/knowable obscurations rooted in *dharma-grāha* that block omniscient Buddha-wisdom).',
    intuitiveAnalogy:
      'Like waking up from a nightmare (*kleśāvaraṇa*—stopping the terror of being chased) vs. clearing the residual morning fog so you can read every fine map detail cleanly (*jñeyāvaraṇa*—gaining effortless panoramic clarity to guide others).',
    mechanism:
      'Śrāvaka and Pratyekabuddha Arhats eradicate *kleśāvaraṇa* by realizing *pudgala-nairātmya* (selflessness of persons), severing rebirth in *saṃsāra*; Bodhisattvas on the ten *bhūmis* progressively eradicate *jñeyāvaraṇa* by realizing *dharma-nairātmya* (emptiness of subject-object dharmas), achieving full *āśraya-parāvṛtti* and *apratisṭhita-nirvāṇa*.',
    nuanceAndEdgeCases:
      'Notice *Triṃśikā* v. 29 directly links the twofold obscuration to *dauṣṭhulya* (*āśrayasya parāvṛttir dvidhā dauṣṭhulya-hānitaḥ*), and *Cheng Weishi Lun* Ch. 9–10 specifies that while *kleśāvaraṇa* blocks *nirvāṇa*, *jñeyāvaraṇa* blocks *bodhi* (omniscience).',
    argueAndTeachPlaybook:
      'Show how this dual typology explains the *difference* between an Arhat and a Buddha without demeaning the Arhat’s genuine liberation from suffering.',
    linkedConceptIds: ['yc-asraya-paravrtti', 'yc-klistamanas'],
    linkedSuiteIds: ['early-sectarianism', 'prajnaparamita-mahayana'],
    primarySource: 'Vasubandhu, Triṃśikā v. 29; Xuanzang, Cheng Weishi Lun Chs. 9–10',
    recallAnchor: 'Kleśāvaraṇa (ātma-grāha → blocks Nirvāṇa) vs. Jñeyāvaraṇa (dharma-grāha → blocks Bodhi).',
  },
  {
    id: 'yc-adarsa-jnana',
    name: 'Great Mirror-like Wisdom (Mahādarśa-jñāna)',
    tier: 'Intermediate',
    subfield: 'asraya-paravrtti-wisdoms',
    definition:
      'The awakened wisdom (*ādarśa-jñāna*, 大圓鏡智) arising directly from the transformation of the eighth consciousness (*ālayavijñāna*), reflecting all phenomena impartially without grasping, attachment, or conceptual distortion.',
    intuitiveAnalogy:
      'A spotless bronze mirror: it vividly reflects mountains, lotus flowers, or storm clouds alike without craving the flowers, hating the clouds, or retaining smudges after they pass.',
    mechanism:
      'Detailed in *Mahāyānasūtrālaṅkāra* 9.68–69 and *Cheng Weishi Lun* Ch. 10: once the *āsrava* seeds and *ālayavijñāna*’s appropriation cease at the Diamond-like Samādhi (*vajropama-samādhi* at the 10th *bhūmi*), the 8th consciousness transforms into *ādarśa-jñāna*. It serves as the supporting matrix (*āśraya*) of all pure qualities (*anāsrava-dharmas*), manifesting the *Dharmakāya* and *Saṃbhogakāya* reflections.',
    nuanceAndEdgeCases:
      'Note a sharp scholastic difference: in Dharmapāla–Xuanzang, *ādarśa-jñāna* manifests only at full Buddhahood (10th *bhūmi* completion), whereas *samatā* and *pratyavekṣaṇa* first begin flashing in *darśana-mārga* (1st *bhūmi*) whenever *kliṣṭamanas* and *manovijñāna* enter non-conceptual realization.',
    argueAndTeachPlaybook:
      'Use the mirror analogy to illustrate *non-conceptual omniscience*: the mirror doesn’t have to "think about" or "grasp" an object in order to know it with total fidelity.',
    linkedConceptIds: ['yc-asraya-paravrtti', 'yc-alayavijnana'],
    linkedSuiteIds: ['tathagatagarbha-synthesis', 'chinese-buddhist-schools'],
    primarySource: 'Mahāyānasūtrālaṅkāra 9.67–69; Buddhabhūmyupadeśa; Cheng Weishi Lun Ch. 10',
    recallAnchor: '8th Ālaya → Great Mirror Wisdom (impartial, unstained reflection, root of the other 3 wisdoms).',
  },
  {
    id: 'yc-samata-jnana',
    name: 'Wisdom of Equality (Samatā-jñāna)',
    tier: 'Intermediate',
    subfield: 'asraya-paravrtti-wisdoms',
    definition:
      'The awakened wisdom (*samatā-jñāna*, 平等性智) arising from the transformation of the seventh afflicted consciousness (*kliṣṭamanas*), dissolving the barrier between self and others to manifest unconditional *mahākaruṇā* (great compassion) and *apratisṭhita-nirvāṇa*.',
    intuitiveAnalogy:
      'Removing a polarizing filter that had split one room into "my territory" and "foreign threat": suddenly every person’s suffering registers with the immediacy of your own hand touching fire.',
    mechanism:
      'Because *kliṣṭamanas* is the dedicated root of *ātma-grāha* (clinging to *ālaya* as "I"), transforming it at the First Bhūmi (initially in non-conceptual equipoise) and perfecting it at Buddhahood yields *samatā-jñāna*: seeing the fundamental *samatā* (equality of emptiness/suchness) of self and all beings, thereby anchoring *apratisṭhita-nirvāṇa* (abiding in neither *saṃsāra* nor quiescent *nirvāṇa*).',
    nuanceAndEdgeCases:
      'Why does *samatā-jñāna* arise from *kliṣṭamanas* rather than *manovijñāna*? Because *kliṣṭamanas* is specifically responsible for the *ego-other divide*; reversing ego-fixation directly produces *ego-other equality* and boundless *mahākaruṇā*.',
    argueAndTeachPlaybook:
      'Highlight the ethical genius of Yogācāra psychology: *karuṇā* (compassion) is not a sentimental mood—it is the structural output of dismantling the 7th consciousness!',
    linkedConceptIds: ['yc-klistamanas', 'yc-asraya-paravrtti'],
    linkedSuiteIds: ['prajnaparamita-mahayana', 'engaged-buddhism-ecophilosophy'],
    primarySource: 'Mahāyānasūtrālaṅkāra 9.70–71; Cheng Weishi Lun Ch. 10',
    recallAnchor: '7th Kliṣṭamanas → Samatā-jñāna (ego-grasp dismantled → unconditional Mahākaruṇā).',
  },
  {
    id: 'yc-pratyaveksana-jnana',
    name: 'Discerning Wisdom (Pratyavekṣaṇa-jñāna)',
    tier: 'Intermediate',
    subfield: 'asraya-paravrtti-wisdoms',
    definition:
      'The awakened wisdom (*pratyavekṣaṇa-jñāna*, 妙觀察智) arising from the transformation of the sixth consciousness (*manovijñāna*), penetrating both the specific (*svalakṣaṇa*) and general (*sāmānyalakṣaṇa*) features of all dharmas without conceptualization, enabling skillful Dharma-teaching.',
    intuitiveAnalogy:
      'Like a master linguist and diagnostician who instantly hears every nuance of a student’s question and speaks the exact remedy in their native idiom, without ever mistaking words for absolute realities.',
    mechanism:
      'While *ādarśa* reflects passively and *samatā* dissolves self-other boundaries, *pratyavekṣaṇa* handles articulate cognitive differentiation (*pṛṣṭhalabdha-jñāna*): it knows the capacities (*indriya*) and karmic tendencies of countless beings, commands *dhāraṇīs* and *samādhis*, cuts all doubts in the assembly, and turns the Dharma wheel (*Saṃbhogakāya* preaching).',
    nuanceAndEdgeCases:
      'Notice how Yogācāra rescues *discursive discernment* from anti-intellectualism: conceptual *vikalpa* is abandoned, yet *pure cognitive precision* (*pratyavekṣaṇa*) is retained and perfected as an essential Buddha-wisdom.',
    argueAndTeachPlaybook:
      'Use *pratyavekṣaṇa-jñāna* to counter the misconception that enlightenment in Buddhism means becoming a blank vegetable unable to distinguish a snake from a rope or tailor teachings to listeners.',
    linkedConceptIds: ['yc-asraya-paravrtti', 'yc-pravrtti-vijnana-waves'],
    linkedSuiteIds: ['pramana-epistemology', 'prajnaparamita-mahayana'],
    primarySource: 'Mahāyānasūtrālaṅkāra 9.72–73; Cheng Weishi Lun Ch. 10',
    recallAnchor: '6th Manovijñāna → Pratyavekṣaṇa-jñāna (precision discernment + turning the Dharma wheel).',
  },
  {
    id: 'yc-krtyanusthana-jnana',
    name: 'All-Accomplishing Wisdom (Kṛtyānuṣṭhāna-jñāna)',
    tier: 'Basic',
    subfield: 'asraya-paravrtti-wisdoms',
    definition:
      'The awakened wisdom (*kṛtyānuṣṭhāna-jñāna*, 成所作智) arising from the transformation of the five sensory consciousnesses (eye, ear, nose, tongue, body), spontaneously manifesting *Nirmāṇakāya* (emanation-body) deeds across worlds for the welfare of sentient beings.',
    intuitiveAnalogy:
      'Like the automatic precision of a master pianist’s hands or a wish-fulfilling jewel: the sensory apparatus no longer chases pleasant sights or flees pain, but responds effortlessly as an instrument of compassionate activity.',
    mechanism:
      'Detailed in *Mahāyānasūtrālaṅkāra* 9.74–75 and *Cheng Weishi Lun* Ch. 10: the five sense-consciousnesses previously operated only intermittently upon externalized objects; transformed at Buddhahood, they function *anābhogena* (effortlessly) across all ten directions through *Nirmāṇakāya* displays of the Three Wheels (*kāya, vāc, manas* miracles/teachings) to mature beings.',
    nuanceAndEdgeCases:
      'Important timeline distinction in *Cheng Weishi Lun* Ch. 10: because the five sensory consciousnesses depend directly on the physical sense-organs (*rūpīndriya*) transformed at the *vajropama-samādhi*, *kṛtyānuṣṭhāna-jñāna* (like *ādarśa-jñāna*) only arises at full Buddhahood, *not* on the intermediate *bhūmis*.',
    argueAndTeachPlaybook:
      'Complete the 8 → 4 mapping cleanly on one slide: 8th → Mirror (*Dharmakāya*), 7th → Equality, 6th → Discerning (*Saṃbhogakāya*), 1st–5th → All-Accomplishing (*Nirmāṇakāya*).',
    linkedConceptIds: ['yc-asraya-paravrtti', 'yc-adarsa-jnana'],
    linkedSuiteIds: ['prajnaparamita-mahayana', 'vajrayana-tantra'],
    primarySource: 'Mahāyānasūtrālaṅkāra 9.74–75; Cheng Weishi Lun Ch. 10',
    recallAnchor: '5 Sense Consciousnesses → Kṛtyānuṣṭhāna-jñāna (effortless Nirmāṇakāya activity).',
  },

  // 7. Sākāravāda vs. Nirākāravāda Schism
  {
    id: 'yc-catur-bhaga-dharmapala',
    name: 'Dharmapāla–Xuanzang Four-Part Consciousness (Catur-bhāga)',
    tier: 'Expert',
    subfield: 'sakara-vs-nirakara',
    definition:
      'Dharmapāla’s intricate epistemological architecture preserved in Xuanzang’s *Cheng Weishi Lun*, analyzing every single momentary cognition into four functionally distinct yet non-separate "divisions" (*bhāga*): *nimitta* (image), *darśana* (seeing), *svasaṃvitti* (self-witnessing), and *svasaṃvitti-saṃvitti* (witnessing of self-witnessing).',
    intuitiveAnalogy:
      'Think of measuring cloth (*nimitta* = the cloth-image), the ruler (*darśana* = the measuring gaze), the person reading the ruler (*svasaṃvitti* = reflexive awareness confirming the measurement), and the person’s own awareness confirming they accurately read the ruler (*svasaṃvitti-saṃvitti*)—all four closed in a mutually certifying loop without infinite regress!',
    mechanism:
      'Expanding Nanda’s 2-part (*nimitta* + *darśana*) and Dignāga’s 3-part (adding *svasaṃvitti*) models, Dharmapāla adds a 4th part so that the 3rd part (*svasaṃvitti*) has an epistemic verifier (*pramāṇa-phala*) just as the 2nd does—yet the 3rd and 4th mutually verify each other (*anyonyapramāṇa*), halting infinite regress (*anavasthā*). Crucially, both *nimitta* and *darśana* belong to *paratantra* (real dependent transformations), making Dharmapāla a sophisticated *Sākāra* Yogācārin.',
    nuanceAndEdgeCases:
      'In *Cheng Weishi Lun* Ch. 2, Dharmapāla distinguishes *three kinds of nimitta-bhāga* (*ālambana*): *xingjing* 性境 (direct sensory image grounded in real *bījas*), *duyingjing* 獨影境 (purely conceptual shadow-images like tortoise hair), and *daizhijing* 帶質境 (mixed/projected images like *kliṣṭamanas* mistaking *ālaya* for a self).',
    argueAndTeachPlaybook:
      'Use the cloth/ruler/reader/verification analogy (directly adapted from *Cheng Weishi Lun* Ch. 2!) to clarify why adding a 4th part *prevents* rather than *causes* infinite regress.',
    linkedConceptIds: ['yc-sakara-vs-nirakara', 'yc-sthiramati-ekabhaga'],
    linkedSuiteIds: ['pramana-epistemology', 'chinese-buddhist-schools'],
    primarySource: 'Xuanzang (comp.), Cheng Weishi Lun Ch. 2 (Ten Commentators on Triṃśikā)',
    recallAnchor: '4 Parts (Nimitta, Darśana, Svasaṃvitti, Svasaṃvitti-saṃvitti) — 3rd & 4th mutually certify!',
  },
  {
    id: 'yc-sthiramati-ekabhaga',
    name: 'Sthiramati’s Single-Part Nirākāra Interpretation (Ekabhāga)',
    tier: 'Expert',
    subfield: 'sakara-vs-nirakara',
    definition:
      'Sthiramati’s reading of Vasubandhu’s *Triṃśikā* (preserved in Sanskrit *Triṃśikābhāṣya* and recorded in *Cheng Weishi Lun* as Anhui 安慧’s "One-Part" *ekabhāga* view), holding that the subject-object division (*darśana* and *nimitta*) is purely *parikalpita* (unreal), while dependent consciousness (*paratantra*) is a single undivided self-cognizing flow (*svasaṃvitti-bhāga* only).',
    intuitiveAnalogy:
      'Like a single clear crystal ball (*svasaṃvitti*) around which colored threads create the *optical illusion* of an internal red side and blue side: the two-sided split doesn’t actually belong to the crystal’s dependent structure at all.',
    mechanism:
      'Sthiramati reads *Triṃśikā* v. 17 (*vijñāna-pariṇāmo ’yaṃ vikalpo yad vikalpyate / tena tan nāsti*) literally: both the conceptualizing bifurcation and what is bifurcated as object/subject are *abhūta-parikalpa*’s illusory superimposition; only the non-dual *svasaṃvitti* aspect of *paratantra* genuinely arises from conditions, and even *that* empties of all phenomenal *ākāras* in *lokottara-jñāna*.',
    nuanceAndEdgeCases:
      'Notice why Xuanzang’s *Cheng Weishi Lun* forcefully refutes Sthiramati: if *nimitta* and *darśana* are completely non-existent (*parikalpita*), Dharmapāla asks, how can an awakened Buddha’s non-conceptual wisdom (*ādarśa*, *pratyavekṣaṇa*) still perceive and teach conventional beings without falling into blind blankness?',
    argueAndTeachPlaybook:
      'Compare Sthiramati’s *Triṃśikābhāṣya* directly against Dharmapāla’s *Cheng Weishi Lun* on v. 17: this single exegetical fork gave birth to *Nirākāra* vs. *Sākāra* Yogācāra!',
    linkedConceptIds: ['yc-catur-bhaga-dharmapala', 'yc-satyakara-vs-alikakara'],
    linkedSuiteIds: ['tathagatagarbha-synthesis', 'tibetan-scholasticism'],
    primarySource: 'Sthiramati, Triṃśikāvijñaptibhāṣya (on vv. 1, 17–22); Cheng Weishi Lun Ch. 2',
    recallAnchor: 'Sthiramati (Ekabhāga): only Svasaṃvitti is Paratantra; Nimitta/Darśana are Parikalpita illusions.',
  },
  {
    id: 'yc-paramartha-amalavijnana',
    name: 'Paramārtha’s Ninth Consciousness (Amalavijñāna) & Shelun Synthesis',
    tier: 'Advanced',
    subfield: 'sakara-vs-nirakara',
    definition:
      'The 6th-century Indian translator-philosopher Paramārtha’s (Zhendi 真諦) distinctive synthesis in China, positing *ālayavijñāna* as an impure-pure amalgam (*zhenwang hehe* 真妄和合) that dissolves upon enlightenment to reveal a ninth immaculate consciousness (*amalavijñāna*), identified with *tathatā* and *tathāgatagarbha*.',
    intuitiveAnalogy:
      'Like muddy gold-bearing river water: *ālayavijñāna* is the swirling mixture of silt and pure water (*saṃsāra* + *tathatā*); when the silt settles out completely, what remains is pure crystal water (*amalavijñāna* / 9th consciousness), not merely cleaner mud.',
    mechanism:
      'Drawing on texts such as *Mahāyānasaṃgraha*, *Ratnagotravibhāga*, and *Jueding zang lun* (a partial rendering of *Viniścayasaṃgrahaṇī*), Paramārtha framed *paratantra* as twofold (delusive vs. pure) and introduced *amalavijñāna* as the unconditioned *pariniṣpanna* awareness. Xuanzang later traveled to India precisely to resolve the clash between Paramārtha’s Shelun school, Dilun, and Dharmapāla’s Nālandā orthodoxy.',
    nuanceAndEdgeCases:
      'Xuanzang/Kuiji strongly rejected a separate "9th consciousness" as violating Vasubandhu’s *Triṃśikā* ("three transformations / eight consciousnesses"), arguing *amala* ("stainless") is merely an adjective for the *transformed 8th consciousness* once its *ālaya*-clinging name is dropped.',
    argueAndTeachPlaybook:
      'Use Paramārtha vs. Xuanzang to explain the historical pivot of East Asian Buddhism: Paramārtha’s *amalavijñāna* flowed directly into Huayan, Tiantai, and *Awakening of Faith* (*Dasheng qixin lun*), while Xuanzang’s Faxiang remained closer to Indian Nālandā scholasticism.',
    linkedConceptIds: ['yc-sakara-vs-nirakara', 'yc-alayavijnana'],
    linkedSuiteIds: ['tathagatagarbha-synthesis', 'chinese-buddhist-schools'],
    primarySource: 'Paramārtha, Jueding zang lun (T1584) & San wuxing lun (T1617); Xuanzang, Cheng Weishi Lun Ch. 3',
    recallAnchor: 'Paramārtha: 8th Ālaya (mixed, dissolves) → 9th Amala (pure Tathatā). Xuanzang: only 8!',
  },
  {
    id: 'yc-satyakara-vs-alikakara',
    name: 'Satyākāravāda vs. Alīkākāravāda (True vs. False Aspectarians)',
    tier: 'Expert',
    subfield: 'sakara-vs-nirakara',
    definition:
      'The major late-Indian and Tibetan Yogācāra schism (8th–11th c.): *Satyākāravādins* (*rnam bden pa*, e.g., Jñānaśrīmitra, Dharmakīrti’s Yogācāra stance) maintain that phenomenal *ākāras* are genuine (*satya*) attributes of dependent consciousness, whereas *Alīkākāravādins* (*rnam rdzun pa*, e.g., Ratnākaraśānti) maintain all phenomenal *ākāras* are false (*alīka*) distortions absent from pure luminous awareness.',
    intuitiveAnalogy:
      'Look at a blue square appearing in a dream: is the "blueness" itself a real momentary texture of the mind-canvas (*Satyākāra*), or is even "blueness-and-shape" an optical smudge that vanishes completely when the canvas’s pure colorless luminosity (*prakāśa-mātra*) is seen (*Alīkākāra*)?',
    mechanism:
      'Both camps agree *no external objects exist*. They split on *how* consciousness bears images: *Satyākāravādins* argue that if *ākāras* aren’t real features of consciousness, cognition couldn’t explain specific phenomenal diversity (*citra-advaita* / variegated non-duality, or *ardhāṇḍa* half-egg / *sama-saṅkhyā* sub-schools); *Alīkākāravādins* reply that if real *ākāras* belonged to consciousness, consciousness would be composite/spatial (*sāṃśa*) and fail the same *paramāṇu* mereological test Vasubandhu used against matter!',
    nuanceAndEdgeCases:
      'Ratnākaraśānti (*Prajñāpāramitopadeśa*) pushes *Alīkākāravāda* so close to *Tathāgatagarbha* and *Madhyamaka* that later Tibetan *Gzhan stong* (*Shentong*) thinkers (Dolpopa) claim *Alīkākāra* aligns with ultimate luminous empty-of-other mind, while *Rang stong* Prāsaṅgikas criticize *both* camps for reifying *svasaṃvedana*!',
    argueAndTeachPlaybook:
      'Highlight *Alīkākāravāda*’s killer counter-argument: applying Vasubandhu’s *one-vs.-many* mereological razor *back onto mental images* (*citra-advaita* problem)—if a single undivided awareness truly possessed a variegated blue-and-yellow *ākāra*, how could one indivisible mind be both blue here and yellow there?',
    linkedConceptIds: ['yc-sthiramati-ekabhaga', 'yc-catur-bhaga-dharmapala'],
    linkedSuiteIds: ['pramana-epistemology', 'tibetan-scholasticism', 'tathagatagarbha-synthesis'],
    primarySource: 'Jñānaśrīmitra, Sākārasiddhiśāstra; Ratnākaraśānti, Prajñāpāramitopadeśa',
    recallAnchor: 'Both deny external matter; Satyākāra affirms real mental ākāras (citra-advaita); Alīkākāra deems ākāras false illusions.',
  },
  {
    id: 'yc-panca-gotra-schism',
    name: 'Five Gotras (Pañca-gotra) vs. Universal Buddhahood',
    tier: 'Advanced',
    subfield: 'sakara-vs-nirakara',
    definition:
      'Dharmapāla and Xuanzang’s rigorous defense of *pañca-gotra* (five fixed spiritual lineages—Bodhisattva, Pratyekabuddha, Śrāvaka, indeterminate, and *agotra/icchantika* permanently lacking uncontaminated Buddhahood seeds), triggering one of East Asia’s fiercest doctrinal wars against Tiantai, Huayan, and *Ekayāna* universalism.',
    intuitiveAnalogy:
      'Like an orchard where some seeds are apple, some pear, some hybrid, and some barren stones: Faxiang insists empirical diversity of spiritual capacities reflects real differences in innate *anāsrava-bījas*, whereas Ekayāna replies every sentient stone harbors a hidden Buddha-seed.',
    mechanism:
      'Grounded in *Saṃdhinirmocana* Ch. 7, *Laṅkāvatāra*, and *Mahāyānasūtrālaṅkāra* 3.11, Dharmapāla argued that uncontaminated seeds (*anāsrava-bīja*) cannot be newly perfumed from contaminated *saṃsāric* consciousness—so those lacking innate *buddha-gotra* seeds (*nir-bīja icchantika*) can never attain Buddhahood. Xuanzang’s disciple Kuiji defended this strictly, provoking Wonhyo, Fazang, and Saichō (vs. Tokuitsu) to champion *Ekayāna* (*Lotus Sūtra* / *Nirvāṇa Sūtra*).',
    nuanceAndEdgeCases:
      'Scholars note that even *Saṃdhinirmocana* Ch. 7 teaches *Ekayāna* in a *different* sense—that Śrāvakas and Bodhisattvas traverse the *same single path of purity* (*ekam eva viśuddhi-mārgam*)—showing the subtlety behind Xuanzang’s distinction between *dharma-nairātmya* and *gotra*-diversity.',
    argueAndTeachPlaybook:
      'Use the *Pañca-gotra* controversy to explain *why* Faxiang (despite imperial Tang patronage!) eventually lost institutional dominance in East Asia to Tiantai, Huayan, and Chan: East Asian soteriology overwhelmingly demanded universal Buddha-nature.',
    linkedConceptIds: ['yc-gotra-and-bija-potency', 'yc-paramartha-amalavijnana'],
    linkedSuiteIds: ['tathagatagarbha-synthesis', 'chinese-buddhist-schools'],
    primarySource: 'Xuanzang, Cheng Weishi Lun Ch. 2; Mahāyānasūtrālaṅkāra 3.11; Saichō vs. Tokuitsu debates',
    recallAnchor: 'Faxiang Pañca-gotra (some lack Buddha-seeds) vs. Ekayāna (all beings become Buddhas).',
  },
];
