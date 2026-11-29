import type { PhilosophySuite } from '../../types/philosophy.ts';

const preBuddhistMatrixSuite: PhilosophySuite = {
  id: 'pre-buddhist-matrix',
  code: '01',
  title: 'Pre-Buddhist Śramaṇa & Vedic Matrix',
  subtitle: 'Late Vedic Sacrifice, Early Upaniṣads, Ājīvikas & the Six Śramaṇa Teachers',
  group: 'Pre-Buddhism & Buddhavacana',
  guideWords: 'ĀTMAN — ŚRAMAṆA',
  summary:
    'Sixth-to-fifth-century BCE northern India forged its philosophical landscape across Vedic ritualism, Upaniṣadic ātman–Brahman monism, proto-Sāṃkhya dualism, Jain karma-physics, Ājīvika fatalism, Cārvāka materialism, and the sixty-two speculative views of the Brahmajāla and Sāmaññaphala Suttas.',
  primarySources: [
    'Ṛgveda Saṃhitā (especially Puruṣa Sūkta 10.90 & Nāsadīya Sūkta 10.129)',
    'Śatapatha Brāhmaṇa (Kāṇḍas 1, 6, 10–11 on Agnicayana & cosmic homology)',
    'Bṛhadāraṇyaka Upaniṣad (esp. Yājñavalkya–Maitreyī 2.4/4.5, Janaka court debates 3–4, & 4.4.5)',
    'Chāndogya Upaniṣad (esp. Śāṇḍilya-vidyā 3.14, Pañcāgnividyā 5.3–10, & Uddālaka Āruṇi Sad-vidyā 6.1–16)',
    'Taittirīya Upaniṣad (Pañcakośa doctrine & Brahmānandavallī 2.1–9)',
    'Kaṭha Upaniṣad (Naciketas–Yama dialogue & Ratha-kalpanā chariot hierarchy 1.3.3–11)',
    'Dīgha Nikāya 1: Brahmajāla Sutta (Taxonomy of 62 Speculative Views)',
    'Dīgha Nikāya 2: Sāmaññaphala Sutta (Ajātasattu’s report of the Six Śramaṇa Teachers)',
    'Majjhima Nikāya 26: Ariyapariyesanā Sutta (Training under Āḷāra Kālāma & Uddaka Rāmaputta)',
    'Majjhima Nikāya 56: Upāli Sutta & Majjhima Nikāya 101: Devadaha Sutta (Debates with Nigaṇṭha Jains)',
    'Ācārāṅga Sūtra (Āyāraṅga Sutta) & Sūtrakṛtāṅga (Early Śvetāmbara Jain ascetic corpus)',
    'Saṃyutta Nikāya 12.15: Kaccānagotta Sutta & 12.17: Acelakassapa Sutta (Middle Way beyond Eternalism & Annihilationism)',
  ],
  etymologyLexicon: [
    {
      term: 'Ṛta',
      transliteration: 'ऋत (ṛta)',
      tradition: 'Early & Middle Vedic',
      meaning:
        'Dynamic cosmic, sacrificial, and moral order sustaining the movement of sun, seasons, gods, and ritual speech; the precursor to both Vedic dharma and later causal regularity.',
      source: 'Ṛgveda 1.164, 4.23, 10.190',
      contrastTerm: 'Anṛta (disorder / ritual falsehood) & Dhamma (Buddhist causal-ethical law)',
      teachingCue:
        'Show how ṛta shifts from cosmic-ritual alignment maintained by priests to impersonal karmic-mental law (dhamma) in śramaṇa thought.',
    },
    {
      term: 'Yajña',
      transliteration: 'यज्ञ (yajña)',
      tradition: 'Brāhmaṇa Ritualism',
      meaning:
        'Consecrated Vedic sacrificial performance; in the Brāhmaṇas, it becomes a technical cosmic engine compelling the gods and generating an unseen future potency for the patron (yajamāna).',
      source: 'Śatapatha Brāhmaṇa 1.1–11; Tevijja Sutta (DN 13)',
      contrastTerm: 'Cetanā (intentional volition) & Prāṇāgnihotra (interiorized breath-sacrifice)',
      teachingCue:
        'Trace the meaning of "karma" from literal ritual handiwork in yajña to moral-mental intention in the Upaniṣads and Buddhism.',
    },
    {
      term: 'Ātman',
      transliteration: 'आत्मन् (ātman) / अत्तन् (attan)',
      tradition: 'Upaniṣads & Early Vedānta',
      meaning:
        'Originally "breath" or "bodily trunk," elevated in the Upaniṣads to the imperishable, autonomous, blissful inner essence identical with cosmic Brahman.',
      source: 'Bṛhadāraṇyaka Upaniṣad 2.4.5, 4.4.22; Chāndogya Upaniṣad 6.8–16',
      contrastTerm: 'Anattā (non-self) & Pudgala (person)',
      teachingCue:
        'Remind learners that the Buddha does not reject empirical personal continuity; he refutes an autonomous, permanent, controller-essence (vasavattin) matching Upaniṣadic ātman.',
    },
    {
      term: 'Brahman',
      transliteration: 'ब्रह्मन् (brahman)',
      tradition: 'Vedic–Upaniṣadic',
      meaning:
        'Initially the potent sacred formulation or ritual power of Vedic speech; in the Upaniṣads, the unconditioned ontological ground of all beings ("satyam jñānam anantam brahma").',
      source: 'Ṛgveda 10.129; Taittirīya Upaniṣad 2.1.1; Brahmajāla Sutta (DN 1)',
      contrastTerm: 'Mahā Brahmā (the deluded personal deity in DN 1 & DN 11)',
      teachingCue:
        'Distinguish neuter Upaniṣadic Brahman (impersonal Absolute) from masculine Brahmā (Sahampati / Baka), whom the Nikāyas satirize when he mistakes himself for Creator.',
    },
    {
      term: 'Śramaṇa',
      transliteration: 'श्रमण (śramaṇa) / समण (samaṇa)',
      tradition: 'Greater Magadha Renouncers',
      meaning:
        'One who "strives" or "labors" in ascetic discipline outside the Vedic household and sacrificial priesthood, seeking liberation directly through celibacy, meditation, or austerity.',
      source: 'Sāmaññaphala Sutta (DN 2); Patañjali Mahābhāṣya on Pāṇini 2.4.9',
      contrastTerm: 'Brāhmaṇa (hereditary ritualist & householder priest)',
      teachingCue:
        'Highlight that Buddhism, Jainism, Ājīvikism, and Materialism were all wings of the śramaṇa counter-culture, not offshoots of Upaniṣadic orthodoxy.',
    },
    {
      term: 'Niyati',
      transliteration: 'नियति (niyati)',
      tradition: 'Ājīvika (Makkhali Gosāla)',
      meaning:
        'Absolute cosmic determinism or fate: all suffering, purity, and eventual liberation occur by rigid pre-ordained necessity without cause (ahetu) or human exertion (viriyābhāva).',
      source: 'Sāmaññaphala Sutta (DN 2.20); Bhagavatī Sūtra 15',
      contrastTerm: 'Paṭiccasamuppāda (conditioned co-arising) & Purisakāra (human effort)',
      teachingCue:
        'Clarify that niyati is NOT extreme karma-fatalism—Gosāla explicitly denies that past moral deeds shape destiny, attributing everything to non-moral cosmic destiny.',
    },
    {
      term: 'Ucchedavāda',
      transliteration: 'उच्छेदवाद (ucchedavāda)',
      tradition: 'Ajita Kesakambalī & Lokāyata',
      meaning:
        'Doctrine of total annihilation at death: the person is solely a temporary configuration of the four material elements (mahābhūta), leaving zero post-mortem karmic residue.',
      source: 'DN 1.3.9–16; DN 2.23; Kaccānagotta Sutta (SN 12.15)',
      contrastTerm: 'Sassatavāda (eternalism) & Majjhima-paṭipadā (middle way)',
      teachingCue:
        'Show why early Buddhism treats ucchedavāda and sassatavāda as twin symptoms of assuming an underlying self (attā) that either endures or is destroyed.',
    },
    {
      term: 'Āsava / Āsrava',
      transliteration: 'आसव (āsava) / आस्रव (āsrava)',
      tradition: 'Early Jainism vs. Early Buddhism',
      meaning:
        'In Jainism, the literal inflow of subtle karmic matter sticking to the soul (jīva) via bodily, verbal, and mental action; in Buddhism, psychological "outflows/cankers" (kāma, bhava, avijjā).',
      source: 'Ācārāṅga Sūtra; Upāli Sutta (MN 56); Sabbāsava Sutta (MN 2)',
      contrastTerm: 'Nirjarā (Jain ascetic wearing away of karmic matter) vs. Āsavakkhaya (Buddhist mental purification)',
      teachingCue:
        'Use the term āsava to dramatize how the Buddha "ethicized and psychologized" an inherited Greater Magadha physicalist vocabulary.',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Map the Vedic–Upaniṣadic–Śramaṇa Triangulation',
      competency:
        'Distinguish Vedic yajña ritualism, Upaniṣadic ātman–Brahman monism, and the six non-Buddhist śramaṇa teachers reported in the Sāmaññaphala Sutta (DN 2).',
      diagnosticCheck:
        'Can accurately assign akiriyavāda, niyati, ucchedavāda, sattakāyavāda, amarāvikkhepa, and cātuyāma saṃvara to their exact proponents without conflating Gosāla and Ajita.',
    },
    {
      tier: 'Intermediate',
      focus: 'Reconstruct Causal, Ontological & Soteriological Mechanisms',
      competency:
        'Trace how karma shifted from ritual precision to karmic matter (Jain) or intentional volition (Buddhist), and how Greater Magadha urbanization reshaped ascetic epistemology.',
      diagnosticCheck:
        'Can explain why both Upaniṣadic neti-neti and Sāṃkhya puruṣa isolation still qualify as sassatavāda (eternalism) in Buddhist critique.',
    },
    {
      tier: 'Advanced',
      focus: 'Master the 62-View Taxonomy of Brahmajāla Sutta (DN 1)',
      competency:
        'Classify past-oriented (pubbantakappikā, 18) and future-oriented (aparantakappikā, 44) speculative views, including subtle hybrids like ekaccasassatavāda and diṭṭhadhammanibbāna.',
      diagnosticCheck:
        'Can explain how Great Brahmā’s creator-delusion (DN 1) arises from meditative memory distortion and why the four rūpa-jhānas can be misread as final liberation.',
    },
    {
      tier: 'Expert',
      focus: 'Critique Indological Historiography & Primary Textual Dialectics',
      competency:
        'Evaluate Bronkhorst’s Greater Magadha thesis, early vs. classical Sāṃkhya stratification, and the Buddha’s second-order diagnostic shift from ontology to vedanā–taṇhā phenomenology.',
      diagnosticCheck:
        'Can adjudicate debates in MN 56 (Upāli), MN 101 (Devadaha), and DN 1 regarding involuntary action, ascetic determinism, and why negation of ātman avoids annihilationism.',
    },
  ],
  coreConcepts: [
    {
      id: 'vedic-rta-to-yajna',
      name: 'From Ṛta to Yajña Cosmic Mechanism',
      tier: 'Basic',
      subfield: 'vedic-yajna-rta',
      definition:
        'In the early Ṛgveda, ṛta denotes the dynamic moral and cosmic order maintained through praise and harmony with the devas; by the Brāhmaṇa period, yajña (ritual sacrifice) became a self-sufficient causal technology (bandhutā) binding cosmic homologs together.',
      intuitiveAnalogy:
        'Like shifting from diplomacy with sovereign weather-gods (Ṛgveda) to operating a cosmic circuit board where exact ritual wiring guarantees results regardless of divine mood (Brāhmaṇas).',
      mechanism:
        'Through precise Sanskrit mantra, fire-altar geometry (agnicayana), and priestly substitution (bandhu), ritual action generates invisible merit-potency (iṣṭāpūrta) securing heaven (svarga) and warding off re-death (punarmṛtyu).',
      nuanceAndEdgeCases:
        'Brāhmaṇa texts already display anxiety about punarmṛtyu (dying again in heaven once ritual merit depletes), creating the conceptual opening for Upaniṣadic and śramaṇa quests for non-depleting liberation.',
      argueAndTeachPlaybook:
        'Show students that "karma" originally meant ritual labor in the sacrificial enclosure; only later did the Upaniṣads and śramaṇas generalize it to universal moral causality.',
      linkedConceptIds: ['upani-atman-brahman', 'punarmrtyu-samsara-genesis'],
      linkedSuiteIds: ['buddhavacana-nikayas', 'ambedkar-navayana-liberation'],
      primarySource: 'Ṛgveda 10.90; Śatapatha Brāhmaṇa 10.4.3 & 11.2.6',
      recallAnchor: 'Ṛta = cosmic rhythm; Brāhmaṇa yajña = ritual circuit board against punarmṛtyu.',
    },
    {
      id: 'upani-atman-brahman',
      name: 'Upaniṣadic Ātman–Brahman Identity',
      tier: 'Basic',
      subfield: 'upanisadic-atman-brahman',
      definition:
        'The foundational non-dual equation of the early prose Upaniṣads: the innermost conscious subject (ātman) is ontologically identical with the ultimate cosmic reality (Brahman), realized directly through knowledge (vidyā) rather than sacrificial works.',
      intuitiveAnalogy:
        'Uddālaka Āruṇi’s salt-in-water and clay-and-pots metaphors (Chāndogya 6): different vessels are merely names and forms (nāmarūpa) of one continuous substance.',
      mechanism:
        'By stripping away transient bodily, vital, and mental layers (neti neti, "not this, not this" in Bṛhadāraṇyaka 2.3.6), the seeker discovers the imperishable witness (draṣṭṛ) that cannot be objectified yet illuminates all cognition.',
      nuanceAndEdgeCases:
        'The Buddha accepts the Upaniṣadic critique of empty ritualism and the term nāmarūpa, yet radically inverts the metaphysics: everything examined as a candidate for ātman (five skandhas) proves impermanent and suffering-prone, so no substratum remains.',
      argueAndTeachPlaybook:
        'Against the popular misconception that "the Buddha secretly agreed with Upaniṣadic Ātman," cite SN 22.59 (Anattalakkhaṇa) and MN 22 (Alagaddūpama): a permanent, blissful self is explicitly denied as empirically unfindable and soteriologically binding.',
      linkedConceptIds: ['yajnavalkya-neti-neti', 'buddhist-middle-way-sramana'],
      linkedSuiteIds: ['buddhavacana-nikayas', 'tathagatagarbha-synthesis'],
      primarySource: 'Bṛhadāraṇyaka Upaniṣad 2.4, 3.7, 4.4; Chāndogya Upaniṣad 6.8–16',
      recallAnchor: 'Tat tvam asi & Neti neti: interiorization of sacrifice into non-dual essence.',
    },
    {
      id: 'punarmrtyu-samsara-genesis',
      name: 'Punarmṛtyu & the Genesis of Saṃsāra–Karma',
      tier: 'Intermediate',
      subfield: 'vedic-yajna-rta',
      definition:
        'The historical emergence of cyclical rebirth (saṃsāra) governed by moral-ethical action (karma), transitioning from late Brāhmaṇa fears of "re-death" in heaven to the Two Paths (devayāna vs. pitṛyāṇa) in Bṛhadāraṇyaka 6.2 and Chāndogya 5.3–10.',
      intuitiveAnalogy:
        'A finite travel voucher to paradise (yajña merit) that eventually expires, dropping the traveler back onto the terrestrial rain-and-plant cycle unless they discover a non-expiring exit visa.',
      mechanism:
        'In the Pañcāgnividyā ("Doctrine of Five Fires"), ritualists who offer only Vedic sacrifices travel the Path of the Fathers (pitṛyāṇa) to the moon and return via rain, crops, and birth, while forest-meditators practicing truth and faith escape via the Path of the Gods (devayāna).',
      nuanceAndEdgeCases:
        'Notably, the Pañcāgnividyā is taught to Brahmin Gautama by Kṣatriya king Pravāhaṇa Jaivali—evidence scholars (like Bronkhorst and Obeyesekere) cite for non-Vedic or Kṣatriya/Greater Magadha origins of rebirth.',
      argueAndTeachPlaybook:
        'Use the Bṛhadāraṇyaka 3.2.13 secret whisper between Yājñavalkya and Ārtabhāga ("they praised karma alone") to show that moral karma was still esoteric, cutting-edge doctrine in the earliest Upaniṣads.',
      linkedConceptIds: ['greater-magadha-matrix', 'upani-atman-brahman'],
      linkedSuiteIds: ['early-buddhist-praxis', 'councils-and-canonization'],
      primarySource: 'Śatapatha Brāhmaṇa 10.4.3.10; Bṛhadāraṇyaka Upaniṣad 3.2.13, 6.2; Chāndogya Upaniṣad 5.3–10',
      recallAnchor: 'Punarmṛtyu (re-death) + Pañcāgnividyā = bridge from Vedic heaven to saṃsāra.',
    },
    {
      id: 'proto-samkhya-chariot',
      name: 'Proto-Sāṃkhya Hierarchy & Kaṭha Chariot',
      tier: 'Intermediate',
      subfield: 'samkhya-yoga-proto-dualism',
      definition:
        'The pre-classical developmental stratification of cosmic and psychological principles culminating in pure witnessing spirit (puruṣa), articulated in the Kaṭha Upaniṣad chariot allegory and early yogic absorption states.',
      intuitiveAnalogy:
        'A chariot (body) pulled by wild horses (senses), guided by reins (manas), steered by a charioteer (buddhi), carrying a silent passenger (ātman/puruṣa) who never turns the wheels.',
      mechanism:
        'Kaṭha Upaniṣad 1.3.10–11 orders reality upward: senses → sense-objects → mind (manas) → intellect (buddhi) → great self (mahān ātmā) → unmanifest (avyakta) → puruṣa, inverting cosmogonic emanation into contemplative withdrawal (pratyahāra/yoga).',
      nuanceAndEdgeCases:
        'Classical Īśvarakṛṣṇa Sāṃkhya (4th c. CE) is dualistic and atheistic, whereas proto-Sāṃkhya in Kaṭha and Śvetāśvatara Upaniṣads remains loosely theistic or panentheistic and uses fluid terminology (e.g., mahān ātmā alongside avyakta).',
      argueAndTeachPlaybook:
        'Connect Kaṭha’s subtle ascent directly to MN 26 (Ariyapariyesanā Sutta), where Gotama’s teachers Āḷāra Kālāma and Uddaka Rāmaputta teach formless absorptions resembling early Sāṃkhya–Yoga.',
      linkedConceptIds: ['alara-uddaka-samapatti', 'samkhya-purusa-prakrti-dualism'],
      linkedSuiteIds: ['early-buddhist-praxis', 'theravada-abhidhamma'],
      primarySource: 'Kaṭha Upaniṣad 1.3.3–11; Śvetāśvatara Upaniṣad 1.1–12, 4.5',
      recallAnchor: 'Kaṭha chariot: Senses < Manas < Buddhi < Mahān < Avyakta < Puruṣa.',
    },
    {
      id: 'greater-magadha-matrix',
      name: 'Greater Magadha & Second Urbanization Matrix',
      tier: 'Intermediate',
      subfield: 'sramana-second-urbanization',
      definition:
        'The socio-geographical crucible east of the Kuru–Pañcāla heartland (Magadha, Kosala, Vajji) characterized by iron-age agriculture, monetized commerce, non-monarchical republics (gaṇasaṅghas), and an indigenous karmic-rebirth worldview independent of Vedic orthopraxy.',
      intuitiveAnalogy:
        'An ideological frontier of bustling trade cities and forest monasteries where Vedic hereditary birth-status meant less than ascetic charisma, rational debate, and merchant patronage.',
      mechanism:
        'Surplus agrarian wealth and urban dislocation (alienation from clan rituals, epidemic fragility, royal centralization) freed full-time renouncers (śramaṇas) from household production, enabling competitive philosophical marketplaces (kutūhalasālā, halls of debate).',
      nuanceAndEdgeCases:
        'Johannes Bronkhorst argues that rebirth and karmic retribution originated in Greater Magadha and were only gradually Brahmanized by Kuru–Pañcāla elites—challenging older views that śramaṇas were merely "Protestant" reformers inside Vedic religion.',
      argueAndTeachPlaybook:
        'Use Patañjali’s famous example of natural enemies ("śramaṇa–brāhmaṇa" like snake and mongoose) to correct the cliché that Buddhism was "reformed Hinduism."',
      linkedConceptIds: ['punarmrtyu-samsara-genesis', 'sramana-counterculture'],
      linkedSuiteIds: ['councils-and-canonization', 'ambedkar-navayana-liberation'],
      primarySource: 'Sāmaññaphala Sutta (DN 2); Mahāparinibbāna Sutta (DN 16); Patañjali Mahābhāṣya 2.4.9',
      recallAnchor: 'Greater Magadha + Urbanization + Gaṇasaṅgha = Non-Vedic Śramaṇa cradle.',
    },
    {
      id: 'makkhali-gosala-niyati',
      name: 'Makkhali Gosāla’s Ājīvika Niyati Determinism',
      tier: 'Basic',
      subfield: 'six-teachers-samannaphala',
      definition:
        'The radical fatalistic cosmology of Makkhali Gosāla, leader of the Ājīvikas, asserting that all beings are helplessly propelled through 8,400,000 great eons by destiny (niyati), circumstance (saṅgati), and inherent nature (bhāva) until automatic purification.',
      intuitiveAnalogy:
        'Unwinding a ball of string thrown down a staircase: it rolls until the thread runs out—neither faster nor slower, regardless of moral effort or ascetic vows.',
      mechanism:
        'Denying cause (ahetu), condition (appaccaya), human agency (purisakāra), and karmic efficacy, Ājīvikas practiced extreme austerity not to earn freedom, but because their niyati-scripted sixfold spiritual coloration (abhijāti) culminated in final-life renunciation.',
      nuanceAndEdgeCases:
        'A subtle paradox: Ājīvikas lived intensely austere, naked ascetic lives despite preaching fatalism, explaining their own asceticism as an inevitable final-stage symptom of cosmic maturity rather than a causal instrument.',
      argueAndTeachPlaybook:
        'Contrast Gosāla’s "purification through transmigration" (saṃsārasuddhi) with the Buddha’s sharp attack (AN 3.135): Gosāla’s hair-blanket doctrine is the worst of views precisely because it paralyzes moral striving (viriya).',
      linkedConceptIds: ['purana-kassapa-akiriyavada', 'buddhist-middle-way-sramana'],
      linkedSuiteIds: ['early-buddhist-praxis', 'analytic-buddhist-philosophy'],
      primarySource: 'Sāmaññaphala Sutta (DN 2.20); Sandaka Sutta (MN 76); Aṅguttara Nikāya 3.135',
      recallAnchor: 'Gosāla: Niyati + Saṅgati + Bhāva + 8.4M mahākappa ball of string.',
    },
    {
      id: 'ajita-kesakambali-materialism',
      name: 'Ajita Kesakambalī’s Physicalist Annihilationism',
      tier: 'Basic',
      subfield: 'six-teachers-samannaphala',
      definition:
        'The uncompromising physicalism and moral anti-realism of Ajita Kesakambalī ("of the hair-blanket"), prefiguring classical Cārvāka–Lokāyata by reducing persons to the four material elements (mahābhūtas) and denying afterlife, merit, and spiritual realization.',
      intuitiveAnalogy:
        'When a campfire burns down, heat returns to heat and ash to earth—there is no hidden fire-spirit wandering off to receive reward or punishment for how brightly it burned.',
      mechanism:
        'At death, earth returns to earth, water to water, fire to fire, wind to wind, and sense-faculties pass into space (ākāsa); four pallbearers carry the corpse to the charnel ground, leaving only dove-colored bones and ashes (bhasma).',
      nuanceAndEdgeCases:
        'Note the historical difference between Ajita Kesakambalī (austere śramaṇa wearing a coarse hair-blanket, denying both ascetic fruit and hedonic afterlife) and later urban Cārvāka hedonism ("while alive, live happily, drink ghee even on credit").',
      argueAndTeachPlaybook:
        'Show why the Buddha rejects Ajita’s view in DN 1 & SN 12.15 not merely as morally reckless, but as an unempirical metaphysical overreach claiming certainty about post-mortem non-existence.',
      linkedConceptIds: ['pakudha-sattakayavada', 'brahmajala-ucchedavada'],
      linkedSuiteIds: ['buddhavacana-nikayas', 'pramana-epistemology'],
      primarySource: 'Sāmaññaphala Sutta (DN 2.23); Pāyāsi Sutta (DN 23)',
      recallAnchor: 'Ajita: 4 mahābhūtas + ākāsa, dove-colored bones, fool & wise both annihilated.',
    },
    {
      id: 'nigantha-nataputta-catuyama',
      name: 'Nigaṇṭha Nātaputta’s Cātuyāma & Physicalist Kamma',
      tier: 'Basic',
      subfield: 'six-teachers-samannaphala',
      definition:
        'The Early Jain path of Vardhamāna Mahāvīra ("unfettered son of the Nāta clan") presented in Pāli sources as fourfold restraint (cātuyāma saṃvara) designed to halt the physical inflow (āsava) of karmic particles onto an eternal soul (jīva).',
      intuitiveAnalogy:
        'Plugging every leak in a boat (saṃvara) while bailing out old floodwater through rigorous heat-austerity (tapas/nirjarā) until the vessel floats light and rises to the summit of the cosmos.',
      mechanism:
        'Unlike Buddhist volitional karma, early Jainism treats physical, verbal, and mental action (daṇḍa) as binding actual subtle matter onto the jīva regardless of intent; liberation requires meticulous non-violence (ahiṃsā) and exhausting past karma through deliberate endurance of pain.',
      nuanceAndEdgeCases:
        'Cātuyāma saṃvara ("fourfold restraint") historically reflects Pārśvanātha’s earlier four vows (non-injury, truth, non-stealing, non-possession), onto which Mahāvīra added explicit celibacy (brahmacarya), though DN 2 uses enigmatic wordplay (sabbavāri-vārita, "curbed in all water/evil").',
      argueAndTeachPlaybook:
        'Use MN 56 (Upāli Sutta) and MN 101 (Devadaha Sutta) to highlight the sharpest philosophical disagreement in ancient India: bodily action (kāyadaṇḍa, Jain) vs. mental volition (manodaṇḍa/cetanā, Buddhist) as the decisive moral determinant.',
      linkedConceptIds: ['jain-kamma-vs-buddhist-cetana', 'sanjaya-amaravikkhepa'],
      linkedSuiteIds: ['early-buddhist-praxis', 'engaged-buddhism-ecophilosophy'],
      primarySource: 'Sāmaññaphala Sutta (DN 2.29); Upāli Sutta (MN 56); Devadaha Sutta (MN 101); Ācārāṅga Sūtra',
      recallAnchor: 'Jain Nigaṇṭha: physical āsava + tapas nirjarā + kāyadaṇḍa > manodaṇḍa.',
    },
    {
      id: 'brahmajala-sixty-two-grid',
      name: 'Brahmajāla Sutta’s 62-View Net & Craving Root',
      tier: 'Advanced',
      subfield: 'brahmajala-sixty-two-views',
      definition:
        'The comprehensive diagnostic matrix in Dīgha Nikāya 1 categorizing all sixty-two possible speculative metaphysical theories (18 on the past, 44 on the future) and tracing them not to truth or falsehood alone, but to meditative misinterpretation, faulty logic, and craving conditioned by feeling (vedanā-paccayā taṇhā).',
      intuitiveAnalogy:
        'A master fisherman’s fine-meshed net (brahma-jāla): no speculative fish, however subtle or paradoxical, can slip outside these sixty-two structural coordinates, because every metaphysical guess is cast from inside sensory/meditative feeling.',
      mechanism:
        'Eighteen past-views (4 eternalisms, 4 partial eternalisms, 4 cosmic spatial views, 4 eel-wriggling agnostics, 2 fortuitous originationists) plus forty-four future-views (16 percipient, 8 non-percipient, 8 neither-nor, 7 annihilationisms, 5 here-and-now nibbānas) all terminate in paritassita-vipphandita (restless agitation of craving).',
      nuanceAndEdgeCases:
        'Crucially, the Buddha does not merely argue against the sixty-two views on their own metaphysical terms; he performs a phenomenological genealogy showing how supernormal memory of past eons or deep jhāna bliss gets reified into eternalist ontology.',
      argueAndTeachPlaybook:
        'Draw the 18 + 44 arithmetic tree on a whiteboard so students immediately see the exhaustive combinatorial logic of the sutta.',
      linkedConceptIds: ['ekaccasassatavada-brahma-delusion', 'ditthadhammanibbana-five'],
      linkedSuiteIds: ['buddhavacana-nikayas', 'nagarjuna-madhyamaka'],
      primarySource: 'Brahmajāla Sutta (DN 1.1–3.74)',
      recallAnchor: '18 Past (4+4+4+4+2) + 44 Future (16+8+8+7+5) = 62 Diṭṭhi in the Net.',
    },
    {
      id: 'buddhist-middle-way-sramana',
      name: 'Middle Way Diagnosis Beyond Eternalism & Annihilationism',
      tier: 'Advanced',
      subfield: 'sramana-karma-epistemology',
      definition:
        'The Buddhist philosophical breakthrough resolving the deadlock between Upaniṣadic–Jain eternalism (sassatavāda / "being") and Ajita’s materialist annihilationism (ucchedavāda / "non-being") by replacing substance-ontology with conditioned co-arising (paṭiccasamuppāda).',
      intuitiveAnalogy:
        'Instead of arguing whether a flame is an eternal fire-sprite or vanishes into pure nothingness, analyze the ongoing combustion of fuel and oxygen—cease the fuel, and "extinction" occurs without destroying a persistent thing.',
      mechanism:
        'Both eternalism ("the doer and experiencer are identical") and annihilationism ("the doer and experiencer are completely different / annihilated") presuppose an entity-self (satkāya); dependent co-arising tracks causal continuity without an enduring bearer.',
      nuanceAndEdgeCases:
        'The Middle Way in SN 12.15 (Kaccānagotta) is not a lukewarm compromise between two halves of substance metaphysics—it is a category shift from "things that exist/perish" to "conditioned processes that arise and cease."',
      argueAndTeachPlaybook:
        'Show how SN 12.17 (Acelakassapa) directly answers four pre-Buddhist options on suffering (self-caused, other-caused, both, uncaused/fortuitous) with the single engine of dependent co-arising.',
      linkedConceptIds: ['upani-atman-brahman', 'ajita-kesakambali-materialism', 'makkhali-gosala-niyati'],
      linkedSuiteIds: ['buddhavacana-nikayas', 'nagarjuna-madhyamaka', 'analytic-buddhist-philosophy'],
      primarySource: 'Kaccānagotta Sutta (SN 12.15); Acelakassapa Sutta (SN 12.17)',
      recallAnchor: 'SN 12.15: Beyond atthitā (eternalism) & natthitā (annihilationism) via paṭiccasamuppāda.',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-vedic-to-upani-interiorization',
      title: 'Evolution from Cosmic Yajña to Upaniṣadic Ātman–Brahman',
      subfield: 'vedic-yajna-rta',
      arcSummary:
        'Traces how external Vedic sacrifice transformed through cosmic homology and fear of re-death into the interiorized non-dualism of the early Upaniṣads.',
      synthesisTakeaway:
        'Upaniṣadic monism preserves the Vedic quest for immortality by relocating the cosmic altar inside consciousness itself.',
      linkedConceptIds: ['vedic-rta-to-yajna', 'punarmrtyu-samsara-genesis', 'upani-atman-brahman'],
      steps: [
        {
          stepNumber: 1,
          label: 'Ṛta & Divine Reciprocity',
          thinkerOrText: 'Ṛgveda Saṃhitā (e.g., 1.164, 10.90)',
          claim:
            'Cosmic order (ṛta) and human prosperity depend on hymn and offering to personified cosmic powers (Indra, Agni, Varuṇa) and the primordial Puruṣa sacrifice.',
          transitionWhy:
            'Once Puruṣa’s dismemberment established cosmic parts as sacrificial limbs, ritualists sought systematic control over those correspondences.',
        },
        {
          stepNumber: 2,
          label: 'Brāhmaṇa Ritual Mechanics (Bandhutā)',
          thinkerOrText: 'Śatapatha Brāhmaṇa',
          claim:
            'Hidden structural homologies (bandhus) link altar bricks, chants, and limbs to cosmic realms, turning sacrifice into autonomous causal engineering.',
          transitionWhy:
            'Even perfect ritual engineering yielded finite merit in heaven, triggering terror of punarmṛtyu (re-death).',
        },
        {
          stepNumber: 3,
          label: 'Āraṇyaka Interiorization (Prāṇāgnihotra)',
          thinkerOrText: 'Bṛhadāraṇyaka 1.1 & Chāndogya 5.19–24',
          claim:
            'Forest-contemplatives reinterpret the horse sacrifice and fire-oblations as inner meditations on cosmic breath (prāṇa) and dawn-to-death temporality.',
          transitionWhy:
            'Interiorizing the sacrifice into breath and awareness posed the decisive question: what is the true inner controller behind breath itself?',
        },
        {
          stepNumber: 4,
          label: 'Ātman–Brahman Identity',
          thinkerOrText: 'Yājñavalkya & Uddālaka Āruṇi (BṛhU 2.4 / ChU 6)',
          claim:
            'True immortality comes not from external works (karman) but from recognizing the non-dual unity of inner witness (ātman) and cosmic ground (Brahman).',
          transitionWhy:
            'This monistic pinnacle set the exact substantive target ("permanent, blissful controller") that early Buddhist anattā systematically dismantled.',
        },
      ],
    },
    {
      id: 'chain-karma-ethicization',
      title: 'Threefold Trajectory of "Karma" in Pre-Buddhist India',
      subfield: 'sramana-karma-epistemology',
      arcSummary:
        'Follows the semantic and causal mutation of the word karman from physical ritual act, to Jain material-influx substance, to Buddhist volitional intention.',
      synthesisTakeaway:
        'The same Sanskrit term "karman" encodes three incompatible ontologies across Vedic, Jain, and Buddhist traditions.',
      linkedConceptIds: ['vedic-rta-to-yajna', 'nigantha-nataputta-catuyama', 'buddhist-middle-way-sramana'],
      steps: [
        {
          stepNumber: 1,
          label: 'Vedic Ritual Karman',
          thinkerOrText: 'Brāhmaṇa Priesthood',
          claim:
            'Karman signifies specialized sacrificial action whose efficacy depends on exact phonological recitation and ritual purity, not universal ethics.',
          transitionWhy:
            'Urbanization and moral questioning challenged why killing animals in sacrifice should purify while killing outside it defiles.',
        },
        {
          stepNumber: 2,
          label: 'Upaniṣadic Desire-Bound Karman',
          thinkerOrText: 'Bṛhadāraṇyaka Upaniṣad 4.4.5',
          claim:
            'As one desires (kāma), so one resolves (kratu); as one resolves, so one acts (karman); one becomes good by good action and bad by bad action.',
          transitionWhy:
            'While linking desire and rebirth, Upaniṣadic mokṣa still treated karmic ethics as subordinate to metaphysical self-knowledge.',
        },
        {
          stepNumber: 3,
          label: 'Jain Physicalist Kamma-Matter',
          thinkerOrText: 'Nigaṇṭha Nātaputta (MN 56, Ācārāṅga)',
          claim:
            'Actions of body, speech, and mind attract quasi-material karmic dust (āsava) onto the soul, binding even unintentional harm (e.g., accidental stepping on insects).',
          transitionWhy:
            'If physical impact binds regardless of intent, liberation requires motionless ascetic endurance (tapas) to burn away old karma.',
        },
        {
          stepNumber: 4,
          label: 'Buddhist Psychological Cetanā',
          thinkerOrText: 'Nibbedhika Sutta (AN 6.63) & Upāli Sutta (MN 56)',
          claim:
            '"It is volition (cetanā), monks, that I call kamma"; intentional mental states—not physical motion or ritual—determine ethical maturation.',
          transitionWhy:
            'Redefining kamma as cetanā collapses caste ritualism, renders self-torture futile, and grounds ethics in mental purification.',
        },
      ],
    },
    {
      id: 'chain-six-sramana-positions',
      title: 'Dialectical Elimination of the Six Śramaṇa Options in DN 2',
      subfield: 'six-teachers-samannaphala',
      arcSummary:
        'Maps King Ajātasattu’s philosophical tour of the six famous masters as a deliberate pedagogical foil preparing the Buddhist "visible fruit of the contemplative life."',
      synthesisTakeaway:
        'Each of the six teachers denies at least one pillar of ethical transformation—agency, causality, continuity, epistemic commitment, or intentional primacy—clearing space for the Buddhist path.',
      linkedConceptIds: ['makkhali-gosala-niyati', 'ajita-kesakambali-materialism', 'nigantha-nataputta-catuyama'],
      steps: [
        {
          stepNumber: 1,
          label: 'Moral Nihilism & Fatalism (Kassapa & Gosāla)',
          thinkerOrText: 'Pūraṇa Kassapa & Makkhali Gosāla (DN 2.17–20)',
          claim:
            'Kassapa strips action of moral consequence (akiriyavāda); Gosāla strips beings of causal agency altogether (niyati-vāda).',
          transitionWhy:
            'If action neither produces merit nor alters destiny, King Ajātasattu’s patricide carries no ethical weight—nor can asceticism bear immediate fruit.',
        },
        {
          stepNumber: 2,
          label: 'Materialism & Atomistic Eternalism (Ajita & Pakudha)',
          thinkerOrText: 'Ajita Kesakambalī & Pakudha Kaccāyana (DN 2.23–26)',
          claim:
            'Ajita dissolves the person into 4 elements at death; Pakudha isolates 7 eternal uncreated substances so that even a sword harms no one.',
          transitionWhy:
            'Both reduce lived moral experience to inert physical or eternal components untouched by ethical cultivation.',
        },
        {
          stepNumber: 3,
          label: 'Agnostic Paralysis (Sañjaya)',
          thinkerOrText: 'Sañjaya Belaṭṭhiputta (DN 2.32)',
          claim:
            'Refuses every affirmative, negative, conjunctive, and disjunctive stance on afterlife and karma to avoid doctrinal entanglement.',
          transitionWhy:
            'Called "more foolish than all" by Ajātasattu because absolute non-committal gives no practical path out of existential guilt.',
        },
        {
          stepNumber: 4,
          label: 'Ascetic Legalism vs. Graduated Buddhist Path',
          thinkerOrText: 'Nigaṇṭha Nātaputta (DN 2.29) → Gotama Buddha (DN 2.40–99)',
          claim:
            'Nigaṇṭha offers strict fourfold restraint grounded in physicalist karma, whereas the Buddha presents a psychological, verifiable ladder from sīla and jhāna to āsavakkhaya.',
          transitionWhy:
            'Ajātasattu finds in the Buddha a non-fatalistic, non-annihilationist, empirically testable fruit of renunciation in this very life.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-yajnavalkya-unseen-seer',
      title: 'Yājñavalkya’s Epistemic Regress to the Imperishable Witness',
      subfield: 'upanisadic-atman-brahman',
      proponent: 'Yājñavalkya (Bṛhadāraṇyaka Upaniṣad)',
      sourceWork: 'Bṛhadāraṇyaka Upaniṣad 3.4.2 & 3.7.23',
      premises: [
        'Every empirical object of sight, hearing, or thought is finite, mutable, and dependent on a subject-object split.',
        'One cannot see the seer of seeing, hear the hearer of hearing, or know the knower of knowing as an empirical object ("na dṛṣṭer draṣṭāraṃ paśyeḥ").',
        'Yet seeing, hearing, and knowing continuously occur across waking, dreaming, and deep sleep without vanishing when objects vanish.',
      ],
      bridgeRule:
        'Transcendental Subject Principle: Whatever is a necessary condition for all object-cognition cannot itself be one mutable object among others, and therefore must be an invariant, non-objectifiable witnessing essence (ātman).',
      conclusion:
        'The innermost ātman is an imperishable, self-luminous witness (antaryāmin) identical with non-dual Brahman.',
      steelmanVersion:
        'Phenomenological asymmetry proves that consciousness cannot be reduced to the objects appearing within it; attempting to objectify awareness only presupposes awareness again.',
      classicObjection:
        'Buddhist critique (MN 22, SN 22.59): Inferring a permanent, solitary substance-witness from the fact that awareness cannot objectify itself commits an illegitimate reification—each moment of seeing-consciousness (cakkhu-viññāṇa) arises dependently from eye, form, and contact, not from an invariant seer.',
      counterReply:
        'Advaita/Upaniṣadic rejoinder: Dependent sense-cognitions (vṛtti-jñāna) fluctuate, but the bare reflexive luminosity (sākṣin) that registers their presence and absence cannot itself be episodic without needing another witness.',
      seminarDebateMove:
        'Ask students whether the impossibility of seeing one’s own eye proves an eternal seer, or merely demonstrates a functional blind spot of self-reference.',
      teachingAnalogy:
        'A flashlight beam illuminating furniture in a dark room: you never see the beam itself as a piece of furniture, yet inferring an eternal indestructible battery from that fact goes beyond the evidence.',
    },
    {
      id: 'arg-pakudha-seven-substances',
      title: 'Pakudha Kaccāyana’s Ontological Argument Against Killing',
      subfield: 'six-teachers-samannaphala',
      proponent: 'Pakudha Kaccāyana (Sattakāyavāda)',
      sourceWork: 'Sāmaññaphala Sutta (DN 2.26)',
      premises: [
        'All reality is exhaustively composed of seven uncreated, barren, immovable, non-transforming substances (kāya): earth, water, fire, air, pleasure (sukha), pain (dukkha), and soul (jīva).',
        'Because these seven substances are eternal and self-identical, none can create, destroy, or causally alter another.',
        'When a sharp sword appears to sever a head, the blade merely passes cleanly through the spatial interstices between these seven unchanging aggregates.',
      ],
      bridgeRule:
        'Parmenidean Substance-Invariance Rule: Genuine killing or moral harm requires altering or destroying an entity’s fundamental essence; mere spatial rearrangement of eternal simples is ontologically neutral.',
      conclusion:
        'Therefore, there is neither killer nor killed, neither speaker nor hearer, and moral violence is an illusion of conventional speech.',
      steelmanVersion:
        'If fundamental physical and experiential simples are strictly conserved and indestructible, macro-level destruction is merely reconfiguration rather than ontological annihilation.',
      classicObjection:
        'Buddhist & Jain critique: Even if elemental particles are conserved, ethical harm does not consist in annihilating atoms—it consists in intentionally inflicting dukkha and disrupting a sentient organism’s psycho-physical continuum (khandha-santāna).',
      counterReply:
        'Pakudha’s hard-line reply: Pleasure and pain (sukha, dukkha) are themselves uncreated, static cosmic bodies rather than produced mental states, so no agent actually manufactures pain.',
      seminarDebateMove:
        'Compare Pakudha directly with Bhagavad Gītā 2.19 ("neither does it slay nor is it slain") and Western mereological nihilism ("no composite persons exist, only simples arranged person-wise").',
      teachingAnalogy:
        'Swinging a spatula through a jar of colored marbles: no marble is cut in half, only pushed aside—Pakudha claims life and death work the exact same way, ignoring that the living pattern of the organism is precisely what matters.',
    },
    {
      id: 'arg-buddha-anti-jain-bodily-danda',
      title: 'The Buddha’s Critique of Jain Bodily Primacy & Ascetic Exhaustion',
      subfield: 'sramana-karma-epistemology',
      proponent: 'Gotama Buddha vs. Nigaṇṭha Tapassī & Upāli',
      sourceWork: 'Upāli Sutta (MN 56) & Devadaha Sutta (MN 101)',
      premises: [
        'Nigaṇṭhas hold that bodily action (kāyadaṇḍa) is weightier than mental action (manodaṇḍa) and that past karma is burned away through present self-inflicted suffering (tapas).',
        'Under the Jain rule, someone who accidentally steps on small insects while walking mindfully incurs heavy karmic influx, whereas deliberate hatred unaccompanied by physical violence is lighter.',
        'Furthermore, if present pleasure and pain are strictly proportional to past karma (pubbekatahetu), then intense ascetic pain merely measures past sin unless one proves how present exertion causally alters future karmic maturation.',
      ],
      bridgeRule:
        'Volitional & Epistemic Verification Rule: Moral responsibility tracks deliberate mental intention (cetanā), and any causal claim about past karma requires direct verification rather than circular inference from present pain.',
      conclusion:
        'Mental volition (manokamma / cetanā) is the primary moral determinant, and liberation requires cultivating wholesome mental states and wisdom rather than physical self-mortification.',
      steelmanVersion:
        'Upāli’s Jain defense: A violent physical act (like destroying an entire town) causes vast irreversible external harm even if done recklessly, whereas a fleeting hateful thought harms no external being.',
      classicObjection:
        'Buddhist rebuttal in MN 56: Even to destroy a town requires a towering mental resolve (manodaṇḍa) of anger or cruelty; and by Jain standards, a sleeping or blindfolded person accidentally crushing insects would be a monstrous sinner.',
      counterReply:
        'Mature Jainism (post-Umāsvāti Tattvārthasūtra) refined this by distinguishing intentional (sāmparāyika) from non-intentional (īryāpatha) karmic influx to handle such edge cases.',
      seminarDebateMove:
        'Stage MN 56 in class as a live debate on strict-liability ethics (Jain) vs. mens rea / intentionalist ethics (Buddhist).',
      teachingAnalogy:
        'Judge and surgeon: both cut human flesh with steel; only mental intention separates murder from healing—yet Jainism’s early physicalist model risked treating the surgeon’s knife like the murderer’s.',
    },
  ],
  operationalAnalysis: {
    id: 'protocol-classify-prebuddhist-view',
    title: 'Diagnostic Matrix for Classifying Any Pre-Buddhist Philosophical Claim',
    subfield: 'brahmajala-sixty-two-views',
    purpose:
      'Enable rapid, zero-confusion classification of any Upaniṣadic, proto-Sāṃkhya, or Śramaṇa statement according to ontology, agency/karma, epistemology, and Brahmajāla Sutta (DN 1) taxonomy.',
    steps: [
      {
        phase: '1. Substance & Survival Check',
        operation:
          'Determine whether the view posits an eternal enduring subject/substrate (ātman/jīva/7 kāyas → sassatavāda), partial permanence (ekaccasassatavāda), or total post-mortem extinction (mahābhūta dissolution → ucchedavāda).',
        edgeCaseFailure:
          'Conflating Pakudha Kaccāyana (eternalist 7-substance pluralism) with Ajita Kesakambalī (annihilationist 4-element materialism) just because both deny karma.',
      },
      {
        phase: '2. Agency & Causality Check',
        operation:
          'Test whether suffering and liberation arise from deterministic fate (niyati → Gosāla), fortuitous non-causality (adhiccasamuppanna), bodily-material karma (Jain āsava), ritual precision (Vedic yajña), or volitional dependent arising (Buddhist cetanā).',
        edgeCaseFailure:
          'Misreading Makkhali Gosāla as a hyper-karma determinist; he explicitly rejects past-deed causality (ahetu) in favor of non-moral cosmic destiny.',
      },
      {
        phase: '3. Epistemic & Meditative Provenance Check',
        operation:
          'Identify the epistemic warrant claimed: Vedic śruti, direct yogic/past-life memory (reified in DN 1 eternalism), pure rational inference (takka), sense-perception alone (Lokāyata), or sceptical refusal (amarāvikkhepa).',
        edgeCaseFailure:
          'Treating all 62 views in DN 1 as bookish philosophy; many arise directly from misinterpreting real meditative jhāna or psychic memory experiences.',
      },
    ],
    workedCase: {
      scenario:
        'A teacher asserts: "The physical body and senses are impermanent and change constantly, so they are not the Self; however, pure consciousness/mind (citta/viññāṇa) is an uncreated, permanent essence that escapes untouched at death."',
      diagnosis:
        'Brahmajāla Sutta (DN 1.2.13–15) classifies this precisely as the fourth type of Ekaccasassatavāda (Partial Eternalism) reached through rational speculation (takkī), distinct from Upaniṣadic pure non-dualism because it splits impermanent body from an eternalized empirical mind.',
    },
    applyInDebateOrTeaching:
      'Run every unfamiliar Indian metaphysical claim through these three gates before labeling it "Hindu," "materialist," or "Buddhist"—it instantly exposes hidden hybrid views.',
  },
  wisdomOutline: [
    'The Buddha did not reform Hinduism from within; he emerged inside the non-Vedic śramaṇa debate halls of Greater Magadha.',
    'Before "karma" meant moral intention, it meant exact sacrificial handiwork in the Brāhmaṇa fire-enclosure.',
    'Every eternalist view in DN 1 mistakes a real meditative state or memory horizon for an unconditioned ontological substance.',
    'Makkhali Gosāla’s fatalism is ahetuvāda (no causal efficacy), not excessive karma—he turns the cosmos into a pre-wound clock.',
    'Pakudha Kaccāyana and Ajita Kesakambalī both deny ethical fruit from opposite poles: one makes seven substances eternal, the other reduces all four elements to ash.',
    'Early Jainism and Early Buddhism share Greater Magadha roots (āsava, nibbāna, samaṇa) yet split sharply over physical action vs. mental cetanā.',
    'Sañjaya Belaṭṭhiputta’s eel-wriggling looks like Nāgārjuna’s fourfold negation on the surface, but lacks therapeutic purpose and collapses into evasion.',
    'Dependent co-arising dissolves the deadlock between Upaniṣadic being (atthitā) and materialist non-being (natthitā) by analyzing process instead of substance.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Ritual-to-Interior Metaphor Inversion',
        subfield: 'vedic-yajna-rta',
        mechanics:
          'Both early Upaniṣads and early Buddhism retain Vedic sacrificial terminology (agni, yajña, brāhmaṇa, āhuti) while inverting its meaning from external slaughter and caste privilege to inner contemplation and ethical purity.',
        canonicalExamples: [
          'Chāndogya Upaniṣad 5.19–24 (Prāṇāgnihotra)',
          'Dhammapada Brāhmaṇavagga (Dhp 383–423)',
          'Kūṭadanta Sutta (DN 5) bloodless sacrifice',
        ],
        recognitionCue: 'Watch for Vedic priest terms reassigned by moral-psychological criteria ("not by birth is one a brāhmaṇa").',
        teachingHook: 'Ask students why the Buddha called an arahant a "true brāhmaṇa" rather than abolishing the word.',
        linkedConceptIds: ['vedic-rta-to-yajna', 'greater-magadha-matrix'],
      },
      {
        name: 'Reification of Meditative Absorption into Metaphysics',
        subfield: 'brahmajala-sixty-two-views',
        mechanics:
          'Deep contemplative experiences—such as vast past-life recollection, radiant stillness of the four rūpa-jhānas, or the stillness of asaññasattā—are repeatedly misread by pre-Buddhist ascetics as proof of an eternal creator, an immortal soul, or final nirvāṇa.',
        canonicalExamples: [
          'Great Brahmā’s delusion in DN 1.2.2–6',
          'Five forms of Diṭṭhadhammanibbāna in DN 1.3.19–25',
          'Āḷāra Kālāma & Uddaka Rāmaputta in MN 26',
        ],
        recognitionCue: 'Whenever a metaphysical claim begins with "Because in deep samādhi I beheld..." or stops at peaceful absorption.',
        teachingHook: 'Distinguish phenomenological accuracy ("I felt boundless stillness") from ontological over-inference ("therefore I am an eternal substrate").',
        linkedConceptIds: ['brahmajala-sixty-two-grid', 'proto-samkhya-chariot'],
      },
      {
        name: 'Shared Śramaṇa Vocabulary, Divergent Causal Mechanisms',
        subfield: 'sramana-karma-epistemology',
        mechanics:
          'Jains, Ājīvikas, and Buddhists share technical vocabulary—āsava, nibbāna, kamma, saṃsāra, samaṇa, thera—yet assign incompatible metaphysical mechanics to the exact same words.',
        canonicalExamples: [
          'Āsava: physical karmic particles (Jain) vs. mental cankers (Buddhist)',
          'Nibbāna: cooling/extinguishing of tapas-burnt soul (Jain) vs. cessation of craving (Buddhist)',
          'Pūraṇa/Makkhali’s "six abhijātis" vs. Buddhist moral kamma',
        ],
        recognitionCue: 'False cognates across Pāli Nikāyas and Ardhamāgadhī Āgamas.',
        teachingHook: 'Warn learners never to translate Jain or Ājīvika technical terms using Buddhist dictionaries—or vice versa.',
        linkedConceptIds: ['nigantha-nataputta-catuyama', 'greater-magadha-matrix'],
      },
      {
        name: 'Twin Extremes Presupposing a Hidden Self-Substrate',
        subfield: 'sramana-karma-epistemology',
        mechanics:
          'In Buddhist diagnosis, both Eternalism (sassatavāda) and Annihilationism (ucchedavāda) secretly depend on reifying a substantial "self" (attā) that either survives forever or gets destroyed at death.',
        canonicalExamples: [
          'Kaccānagotta Sutta (SN 12.15)',
          'Brahmajāla Sutta (DN 1.3.9–16)',
          'Alagaddūpama Sutta (MN 22)',
        ],
        recognitionCue: 'Any binary debate pitting "the soul lives forever" against "the person is obliterated at death."',
        teachingHook: 'Show why anattā does NOT imply ucchedavāda: you cannot annihilate an enduring essence that never existed as a substance in the first place.',
        linkedConceptIds: ['buddhist-middle-way-sramana', 'ajita-kesakambali-materialism'],
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'buddhavacana-nikayas',
        targetSuiteTitle: 'Buddhavacana & Nikāya–Āgama Core',
        bridgeConcept: 'Anattā & Paṭiccasamuppāda',
        structuralParallel:
          'Every characteristic of the Nikāya five skandhas and twelve nidānas is framed explicitly as a surgical counter-model to Upaniṣadic ātman and the sixty-two Brahmajāla views.',
        keyContrast:
          'Upaniṣads identify sat-cit-ānanda as eternal ground; the Nikāyas show every conditioned aggregate is anicca, dukkha, anattā.',
        teachingBridge:
          'Teach Anattalakkhaṇa Sutta (SN 22.59) immediately after Bṛhadāraṇyaka 2.4 so students hear the exact philosophical target.',
      },
      {
        targetSuiteId: 'early-buddhist-praxis',
        targetSuiteTitle: 'Early Buddhist Path, Ethics & Epistemology',
        bridgeConcept: 'Cetanā & Jhāna Beyond Āḷāra–Uddaka',
        structuralParallel:
          'Gotama’s critique of self-mortification (attakilamathānuyoga) and his redesign of formless absorptions directly answer Jain tapas and proto-Sāṃkhya samāpatti.',
        keyContrast:
          'Āḷāra and Uddaka treat formless concentration as final liberation; early Buddhism embeds jhāna as an instrumental platform for liberating insight (vipassanā).',
        teachingBridge:
          'Use MN 26 (Ariyapariyesanā) and MN 36 (Mahāsaccaka) to show why the Buddha left both formless yogins and extreme ascetics.',
      },
      {
        targetSuiteId: 'nagarjuna-madhyamaka',
        targetSuiteTitle: 'Nāgārjuna & The Madhyamaka Dialectic',
        bridgeConcept: 'Kaccānagotta Middle Way & Catuṣkoṭi vs. Amarāvikkhepa',
        structuralParallel:
          'Nāgārjuna’s Mūlamadhyamakakārikā 15.7 explicitly cites Kaccānagotta Sutta (SN 12.15), inheriting the anti-eternalist/anti-annihilationist logic forged against pre-Buddhist schools.',
        keyContrast:
          'Sañjaya Belaṭṭhiputta’s fourfold refusal is cowardly epistemological evasion (DN 2); Nāgārjuna’s catuṣkoṭi is therapeutic deconstruction of svabhāva.',
        teachingBridge:
          'Have students compare DN 2.32 (Sañjaya) side-by-side with MMK 18.8 and MN 72 (Aggivacchagotta).',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-gosala-vs-kassapa',
      trapName: 'Conflating Akiriyavāda with Niyativāda',
      subfield: 'six-teachers-samannaphala',
      severity: 'Classic',
      confusedPair: 'Pūraṇa Kassapa (akiriyavāda) vs. Makkhali Gosāla (niyati-vāda)',
      whySmartLearnersFallForIt:
        'Both deny that moral actions produce karmic fruit, and Pāli texts often group them together when criticizing non-karmic teachers.',
      exactDistinction:
        'Pūraṇa Kassapa denies moral consequence of actions (merit/demerit do not exist), whereas Makkhali Gosāla propounds a positive deterministic cosmology of 8.4 million eons driven by niyati, saṅgati, and bhāva.',
      primarySourceDisproof: 'DN 2.17 (Pūraṇa Kassapa) vs. DN 2.20 (Makkhali Gosāla).',
      quickDiagnosticTest: 'Ask: Does the passage mention 8,400,000 eons and unwinding string? If yes, it is Gosāla, not Kassapa.',
      argueToExposeIt:
        'Point out that Kassapa makes an ethical-nihilist claim ("doing evil creates no demerit"), while Gosāla offers an entire deterministic natural science of soul-coloration (abhijāti).',
    },
    {
      id: 'dist-niyati-not-hyperkarma',
      trapName: 'Mistaking Ājīvika Niyati for Hyper-Karma Determinism',
      subfield: 'six-teachers-samannaphala',
      severity: 'Lethal',
      confusedPair: 'Ājīvika Niyati (non-moral destiny) vs. Pubbekatahetuvāda (past-karma determinism)',
      whySmartLearnersFallForIt:
        'In English, "fatalism" and "karmic determinism" both sound like "everything is fixed in advance."',
      exactDistinction:
        'In Devadaha Sutta (MN 101) and AN 3.61, the Buddha distinguishes three wrong causal views separately: pubbekatahetu (past-karma determinism, linked to Nigaṇṭhas), issaranimmānahetu (divine creator), and ahetu-appaccaya (uncaused/fatalism, linked to Gosāla).',
      primarySourceDisproof: 'Aṅguttara Nikāya 3.61 (Titthāyatana Sutta); DN 2.20 ("natthi hetu, natthi paccayo").',
      quickDiagnosticTest: 'Check whether past moral deeds determine the present (Nigaṇṭha caricature) or whether moral deeds have zero causal weight (Gosāla).',
      argueToExposeIt:
        'Quote Gosāla directly in DN 2.20: beings are purified "without cause, without condition" (ahetu appaccayā)—the exact opposite of strict karmic retribution.',
    },
    {
      id: 'dist-pakudha-vs-ajita',
      trapName: 'Lumping Pakudha Kaccāyana with Ajita’s Materialism',
      subfield: 'six-teachers-samannaphala',
      severity: 'Subtle',
      confusedPair: 'Pakudha Kaccāyana (7 eternalist substances) vs. Ajita Kesakambalī (4-element annihilationism)',
      whySmartLearnersFallForIt:
        'Both begin from elementary components (earth, water, fire, air) and both conclude that moral violence fails to touch an ultimate karmic ledger.',
      exactDistinction:
        'Ajita is a four-element physicalist annihilationist (ucchedavāda: no soul, total extinction at death); Pakudha is a seven-substance eternalist (sassatavāda: he explicitly includes jīva, sukha, and dukkha as uncreated, eternal bodies).',
      primarySourceDisproof: 'DN 2.23 (Ajita) vs. DN 2.26 (Pakudha); MN 76 (Sandaka Sutta).',
      quickDiagnosticTest: 'Count the substances: 4 perishable elements = Ajita; 7 eternal uncreated substances including jīva = Pakudha.',
      argueToExposeIt:
        'Remind students that Pakudha’s inclusion of an indestructible jīva makes him an atomistic eternalist, the diametric opposite of Ajita’s mortal materialism.',
    },
    {
      id: 'dist-sanjaya-vs-buddha-avyakata',
      trapName: 'Equating Sañjaya’s Amarāvikkhepa with the Buddha’s Unanswered Questions',
      subfield: 'brahmajala-sixty-two-views',
      severity: 'Lethal',
      confusedPair: 'Sañjaya’s eel-wriggling agnosticism vs. the Buddha’s avyākata (undeclared) stance',
      whySmartLearnersFallForIt:
        'Both employ a fourfold negation structure ("neither is, nor is not, nor both, nor neither") when asked speculative questions.',
      exactDistinction:
        'Sañjaya withholds judgment indiscriminately on ethical/soteriological efficacy out of fear of error or ignorance (DN 1.2.27); the Buddha forcefully affirms moral causality and the Four Noble Truths while setting aside only unedifying metaphysical puzzles (avyākata) because their very terms presuppose a self (MN 63, MN 72).',
      primarySourceDisproof: 'DN 1.2.24–28 & DN 2.32 (Sañjaya) vs. Cūḷamāluṅkya Sutta (MN 63) & Aggivacchagotta Sutta (MN 72).',
      quickDiagnosticTest: 'Ask: Does the speaker also dodge whether good and bad deeds bear fruit? Only Sañjaya dodges ethics; the Buddha never does.',
      argueToExposeIt:
        'Contrast Sañjaya’s "I don’t say yes, no, both, or neither" on the fruits of asceticism with the Buddha’s diagnostic precision in MN 72 ("where does an extinguished fire go?").',
    },
    {
      id: 'dist-upani-brahman-vs-mahabrahma',
      trapName: 'Confusing Impersonal Upaniṣadic Brahman with Personal Mahā Brahmā',
      subfield: 'upanisadic-atman-brahman',
      severity: 'Subtle',
      confusedPair: 'Neuter Brahman (Upaniṣadic Absolute) vs. Masculine Brahmā (Nikāya cosmic deity)',
      whySmartLearnersFallForIt:
        'In English translations both frequently appear capitalized as "Brahma" or "Brahman," tempting readers to treat DN 1’s satire of Brahmā as a direct reply to Yājñavalkya.',
      exactDistinction:
        'Upaniṣadic Brahman (neuter) is non-personal, attribute-transcending ultimate reality; the Pāli Nikāyas rarely engage Advaitic neuter Brahman directly, targeting instead the masculine creator god Brahmā (DN 1, DN 11, DN 13) and the personal union-with-Brahmā (brahmasahavyatā) sought by contemporary Brahmins.',
      primarySourceDisproof: 'BṛhU 3.8.8 (neuter akṣara Brahman) vs. Brahmajāla Sutta (DN 1.2.2–6) & Tevijja Sutta (DN 13).',
      quickDiagnosticTest: 'Check grammatical gender and role: Is it an impermanent first-born god claiming "I am Maker and Father" (masculine Brahmā), or attributeless cosmic ground (neuter Brahman)?',
      argueToExposeIt:
        'Show how DN 1 explains Brahmā’s creator claim psychologically as an artifact of cyclic cosmic rebirth—a critique of personal theism, while anattā critiques substance-monism.',
    },
    {
      id: 'dist-anatta-not-ucchedavada',
      trapName: 'Misreading Anattā as Ajita’s Ucchedavāda',
      subfield: 'sramana-karma-epistemology',
      severity: 'Classic',
      confusedPair: 'Buddhist Anattā (non-self + karmic continuity) vs. Ucchedavāda (materialist annihilation)',
      whySmartLearnersFallForIt:
        'Modern secular readers hear "no self, no soul" and assume the Buddha agrees with materialist brain-death extinction.',
      exactDistinction:
        'Ucchedavāda assumes there is an existing person/self that gets wiped out at death and denies rebirth and karmic fruits; Anattā teaches that there never was a substantial self in the first place, while conditioned mental-karmic continuity (bhava/rebirth) persists until craving ceases.',
      primarySourceDisproof: 'Alagaddūpama Sutta (MN 22: "tuchā te ucchedavādī ti maṃ abbhācikkhanti") & Kaccānagotta Sutta (SN 12.15).',
      quickDiagnosticTest: 'Ask: Does the position deny post-mortem karmic continuity? If yes, it is ucchedavāda—explicitly condemned by the Buddha in MN 22.',
      argueToExposeIt:
        'Cite MN 22 directly, where the Buddha complains that critics falsely smear him as an annihilationist (venayika/ucchedavādin) for teaching the cessation of suffering.',
    },
  ],
  questions: [
    {
      id: 'q-01-001',
      number: 1,
      tier: 'Basic',
      subfield: 'vedic-yajna-rta',
      topic: 'Ṛta in the Early Vedic Worldview',
      sourceAnchor: 'Ṛgveda 1.164 & 4.23',
      stem: 'In the early Ṛgvedic hymns, what does the concept of ṛta primarily signify?',
      options: [
        'The dynamic cosmic, ritual, and moral order sustaining universe, seasons, and sacred truth',
        'Absolute deterministic fate fixed independently of gods and human prayer',
        'A purely internal meditation technique practiced outside village society',
        'The cycle of physical rebirth driven by unintentional bodily harm',
      ],
      correctIndex: 0,
      correctExplanation:
        'In the Ṛgveda, ṛta is the all-pervading cosmic, sacrificial, and moral regularity governing natural cycles, divine harmony, and truthful ritual speech.',
      teachingTakeaway: 'Ṛta is the Vedic ancestor of both dharma and cosmic-moral law, initially tied to divine and sacrificial order.',
      distractorAnalysis: {
        1: {
          trapName: 'Ājīvika anachronism',
          whyTempting: 'Both ṛta and niyati involve cosmic order.',
          refutation: 'Niyati is Makkhali Gosāla’s later deterministic fate denying ritual and prayer, whereas ṛta invites cooperative ritual alignment.',
        },
        2: {
          trapName: 'Upaniṣadic/Śramaṇa projection',
          whyTempting: 'Later Indian traditions prioritize interior meditation.',
          refutation: 'Early Ṛgvedic ṛta centers on public hymn, fire sacrifice, and cosmic phenomena rather than forest renunciation.',
        },
        3: {
          trapName: 'Jain conflation',
          whyTempting: 'Rebirth and karma later dominate Indian thought.',
          refutation: 'Saṃsāra and physical karmic influx belong to later Upaniṣadic and Greater Magadha strata, not early Ṛgvedic ṛta.',
        },
      },
    },
    {
      id: 'q-01-002',
      number: 2,
      tier: 'Basic',
      subfield: 'vedic-yajna-rta',
      topic: 'Shift of Meaning in "Karma"',
      sourceAnchor: 'Śatapatha Brāhmaṇa 1.1; Aṅguttara Nikāya 6.63',
      stem: 'In the Brāhmaṇa ritual treatises preceding the Upaniṣads, what was the primary technical meaning of karman (karma)?',
      options: [
        'Psychological intention regardless of external bodily performance',
        'Exact liturgical and sacrificial action performed by priests within the yajña enclosure',
        'Inert material dust clinging to an eternal soul during daily walking',
        'Blind cosmic chance operating without antecedent causes',
      ],
      correctIndex: 1,
      correctExplanation:
        'In Brāhmaṇa texts, karman literally means ritual work—the precisely executed sacrificial performance capable of securing heaven and warding off misfortune.',
      teachingTakeaway: 'Understanding "karma = ritual work" unlocks why the Buddha later had to specify "cetanāhaṃ bhikkhave kammaṃ vadāmi."',
      distractorAnalysis: {
        0: {
          trapName: 'Buddhist retrojection',
          whyTempting: 'Cetanā is the most famous definition of karma in Buddhism.',
          refutation: 'Redefining karma as volition (cetanā) was the Buddha’s later revolutionary shift, not Brāhmaṇa ritual usage.',
        },
        2: {
          trapName: 'Jain retrojection',
          whyTempting: 'Jainism treats karma as quasi-material substance.',
          refutation: 'Karmic dust (āsava) belongs to Greater Magadha Jainism, alien to Brāhmaṇa sacrificial mechanics.',
        },
        3: {
          trapName: 'Adhiccasamuppanna confusion',
          whyTempting: 'Students mix non-moral causation systems.',
          refutation: 'Brāhmaṇa ritual karman was hyper-causal and rule-bound, the opposite of fortuitous chance.',
        },
      },
    },
    {
      id: 'q-01-003',
      number: 3,
      tier: 'Basic',
      subfield: 'upanisadic-atman-brahman',
      topic: 'Uddālaka Āruṇi’s Sad-vidyā',
      sourceAnchor: 'Chāndogya Upaniṣad 6.8–16',
      stem: 'In Chāndogya Upaniṣad Book 6, what philosophical claim does Uddālaka Āruṇi illustrate to his son Śvetaketu using clay, gold, and salt dissolved in water?',
      options: [
        'All diverse empirical phenomena are reducible to seven uncreated material-mental atoms',
        'Empirical consciousness is an ephemeral flicker produced by four perishable elements',
        'All manifold names and forms share one real, subtle, pervasive essence ("Sat" / Ātman) identical with Śvetaketu’s true self ("tat tvam asi")',
        'Liberation is impossible through knowledge and depends purely on sacrificial cattle offerings',
      ],
      correctIndex: 2,
      correctExplanation:
        'Uddālaka teaches Śvetaketu that just as clay vessels differ only in name (vācārambhaṇaṃ vikāro nāmadheyam) while remaining clay, all beings share one pervasive Reality ("That thou art").',
      teachingTakeaway: 'Chāndogya 6 is the locus classicus of Upaniṣadic substance-monism, directly contrasting with Buddhist composite-process analysis.',
      distractorAnalysis: {
        0: {
          trapName: 'Pakudha substitution',
          whyTempting: 'Both talk about underlying fundamental reality.',
          refutation: 'Seven uncreated eternal atoms belong to Pakudha Kaccāyana, whereas Uddālaka teaches radical monism (ekam evādvitīyam).',
        },
        1: {
          trapName: 'Materialist inversion',
          whyTempting: 'Uddālaka uses physical analogies like salt and clay.',
          refutation: 'Uddālaka uses material metaphors to point to an immortal conscious essence (Sat/Ātman), not mortal materialism.',
        },
        3: {
          trapName: 'Brāhmaṇa orthodoxy confusion',
          whyTempting: 'Śvetaketu initially returned proud of his Vedic study.',
          refutation: 'Uddālaka humiliates Śvetaketu’s formal Vedic pride precisely to impart non-ritual metaphysical gnosis.',
        },
      },
    },
    {
      id: 'q-01-004',
      number: 4,
      tier: 'Basic',
      subfield: 'six-teachers-samannaphala',
      topic: 'Pūraṇa Kassapa’s Doctrine',
      sourceAnchor: 'Sāmaññaphala Sutta (DN 2.17)',
      stem: 'Which philosophical position did Pūraṇa Kassapa expound to King Ajātasattu in the Sāmaññaphala Sutta (DN 2)?',
      options: [
        'Akiriyavāda: actions like killing, stealing, generosity, and restraint produce neither demerit nor merit',
        'Niyativāda: beings are purified automatically after 8,400,000 great eons of transmigration',
        'Cātuyāma saṃvara: fourfold restraint guarding against karmic influx',
        'Amarāvikkhepa: refusing to answer yes, no, both, or neither on metaphysical claims',
      ],
      correctIndex: 0,
      correctExplanation:
        'Pūraṇa Kassapa taught akiriyavāda ("non-action" / moral inefficacy), claiming that even mutilating or sacrificing beings along the Ganges creates no evil, nor does charity create merit.',
      teachingTakeaway: 'Kassapa exemplifies pure moral nihilism in DN 2, distinct from Gosāla’s cosmological fatalism.',
      distractorAnalysis: {
        1: {
          trapName: 'Makkhali Gosāla swap',
          whyTempting: 'Both deny the power of moral action to earn liberation.',
          refutation: 'The 8,400,000 eon cosmology and niyati belong specifically to Makkhali Gosāla.',
        },
        2: {
          trapName: 'Nigaṇṭha Nātaputta swap',
          whyTempting: 'Another famous teacher in the same sutta.',
          refutation: 'Cātuyāma saṃvara is the fourfold restraint of the Jain leader Nigaṇṭha Nātaputta.',
        },
        3: {
          trapName: 'Sañjaya Belaṭṭhiputta swap',
          whyTempting: 'Also denies doctrinal commitment to merit.',
          refutation: 'Amarāvikkhepa is Sañjaya’s agnostic evasion, whereas Kassapa asserts categorically that merit and demerit do not exist.',
        },
      },
    },
    {
      id: 'q-01-005',
      number: 5,
      tier: 'Basic',
      subfield: 'six-teachers-samannaphala',
      topic: 'Makkhali Gosāla’s Ball-of-String Analogy',
      sourceAnchor: 'Sāmaññaphala Sutta (DN 2.20)',
      stem: 'When Makkhali Gosāla compares the transmigration of fools and wise persons to a ball of string unwinding as it rolls down, what is his philosophical point?',
      options: [
        'Karma accumulates sequentially like threads wrapped tightly by craving',
        'Both fools and the wise must pass inevitably through a fixed cosmic span of rebirths before suffering ends, untouched by personal effort',
        'The soul is uncreated and remains motionless while physical threads decay at death',
        'Meditative concentration can wind the string backward into past lives',
      ],
      correctIndex: 1,
      correctExplanation:
        'Gosāla argues that just as a thrown ball of string unwinds exactly to its end, both fools and wise beings reach final purification only when the fixed cycle of 8,400,000 eons expires—human effort cannot speed or slow it.',
      teachingTakeaway: 'The ball-of-string simile captures Ājīvika niyati determinism in one unforgettable image.',
      distractorAnalysis: {
        0: {
          trapName: 'Buddhist/Jain karma analogy',
          whyTempting: 'String/thread (sutta/tantu) often evokes continuity in Indian thought.',
          refutation: 'Gosāla explicitly denies that karma or craving lengthens the string; its length is fixed by niyati.',
        },
        2: {
          trapName: 'Pakudha–Ajita hybrid',
          whyTempting: 'Refers to uncreated things and death.',
          refutation: 'Gosāla affirms rebirth across millions of eons rather than death-annihilation or Pakudha’s static substances.',
        },
        3: {
          trapName: 'Abhiññā misconception',
          whyTempting: 'Meditation masters recall past lives.',
          refutation: 'Gosāla denies that any spiritual practice (tapas, sīla, or samādhi) can shorten or reverse the cosmic clock.',
        },
      },
    },
    {
      id: 'q-01-006',
      number: 6,
      tier: 'Basic',
      subfield: 'six-teachers-samannaphala',
      topic: 'Ajita Kesakambalī’s Annihilationism',
      sourceAnchor: 'Sāmaññaphala Sutta (DN 2.23)',
      stem: 'According to Ajita Kesakambalī’s speech in DN 2, what happens to a human being at death?',
      options: [
        'The four material elements disperse into cosmic element-pools, sense faculties pass into space, and both fools and the wise are utterly annihilated',
        'The subtle karmic body (sūkṣma śarīra) travels by the Path of the Fathers to the moon',
        'The seven eternal substances separate cleanly without any loss of soul-consciousness',
        'Consciousness enters an eternal, neither-percipient-nor-non-percipient heaven',
      ],
      correctIndex: 0,
      correctExplanation:
        'Ajita declares that the person is composed of four great elements (earth, water, fire, air); at death they return to their external elemental masses, senses vanish into space, and offerings yield only dove-colored bones and ashes.',
      teachingTakeaway: 'Ajita Kesakambalī provides our earliest extended portrait of ancient Indian physicalist annihilationism (ucchedavāda).',
      distractorAnalysis: {
        1: {
          trapName: 'Upaniṣadic pitṛyāṇa confusion',
          whyTempting: 'Describes a post-mortem cosmic itinerary.',
          refutation: 'The Path of the Fathers belongs to BṛhU 6.2 and ChU 5.10, affirming rebirth—exactly what Ajita rejects.',
        },
        2: {
          trapName: 'Pakudha Kaccāyana swap',
          whyTempting: 'Both invoke the four elements.',
          refutation: 'Pakudha adds pleasure, pain, and eternal jīva to make seven indestructible entities; Ajita denies any jīva or post-mortem survival.',
        },
        3: {
          trapName: 'Brahmajāla future-view confusion',
          whyTempting: 'Appears in DN 1’s taxonomy.',
          refutation: 'Nevasaññīnāsaññīvāda is an eternalist post-mortem survival view, the opposite of Ajita’s total annihilation.',
        },
      },
    },
    {
      id: 'q-01-007',
      number: 7,
      tier: 'Basic',
      subfield: 'six-teachers-samannaphala',
      topic: 'Pakudha Kaccāyana’s Seven Substances',
      sourceAnchor: 'Sāmaññaphala Sutta (DN 2.26)',
      stem: 'Which list correctly represents Pakudha Kaccāyana’s seven uncreated, immovable substances (sattakāyavāda)?',
      options: [
        'Earth, water, fire, air, space, consciousness, and emptiness',
        'Earth, water, fire, air, pleasure (sukha), pain (dukkha), and life-soul (jīva)',
        'Matter, sensation, perception, volitions, consciousness, ātman, and Brahman',
        'Puruṣa, prakṛti, buddhi, ahaṃkāra, manas, sattva, and rajas',
      ],
      correctIndex: 1,
      correctExplanation:
        'In DN 2.26, Pakudha lists exactly seven uncreated, barren, pillar-firm bodies: earth, water, fire, air, sukha (pleasure), dukkha (pain), and jīva (life/soul).',
      teachingTakeaway: 'Pakudha uniquely reifies affective qualities (pleasure and pain) alongside the four physical elements and jīva as indestructible substances.',
      distractorAnalysis: {
        0: {
          trapName: 'Buddhist dhātu confusion',
          whyTempting: 'Six elements (cha dhātuyo) in Buddhism add space and consciousness to the four mahābhūtas.',
          refutation: 'Buddhism’s six dhātus are conditioned and empty of self, whereas Pakudha’s seven include sukha, dukkha, and an eternal jīva.',
        },
        2: {
          trapName: 'Hybrid skandha trap',
          whyTempting: 'Mixes Buddhist five aggregates with Upaniṣadic terms.',
          refutation: 'No pre-Buddhist school combined the five skandhas with ātman and Brahman in this sevenfold list.',
        },
        3: {
          trapName: 'Sāṃkhya tattva trap',
          whyTempting: 'Sāṃkhya enumerates ontological principles.',
          refutation: 'These belong to Sāṃkhya’s evolutionary dualism, not Pakudha’s static seven-substance pluralism.',
        },
      },
    },
    {
      id: 'q-01-008',
      number: 8,
      tier: 'Basic',
      subfield: 'six-teachers-samannaphala',
      topic: 'Sañjaya Belaṭṭhiputta’s Method',
      sourceAnchor: 'Sāmaññaphala Sutta (DN 2.32)',
      stem: 'Why are Sañjaya Belaṭṭhiputta’s followers dubbed "eel-wrigglers" (amarāvikkhepikā) in the Pāli Nikāyas?',
      options: [
        'They practiced amphibious river-bathing austerities in Magadha',
        'Whenever questioned on afterlife, spontaneous rebirth, or karmic fruit, they systematically evaded every commitment by denying "is," "is not," "both," and "neither"',
        'They taught that consciousness glides effortlessly from body to body like an eel through reeds',
        'They were the first school to use the four-cornered logic (catuṣkoṭi) to prove emptiness (śūnyatā)',
      ],
      correctIndex: 1,
      correctExplanation:
        'Like a slippery eel slipping through one’s grasp, Sañjaya refuses to affirm, deny, jointly affirm, or jointly deny any controversial proposition ("I do not say it is so; I do not say it is otherwise...").',
      teachingTakeaway: 'Sañjaya represents radical sceptical/agnostic evasion, later echoed formally—though inverted philosophically—by Buddhist avyākata and Madhyamaka.',
      distractorAnalysis: {
        0: {
          trapName: 'Literalist etymology',
          whyTempting: 'River bathing was common among ascetics like Udaka-suddhi Brahmins.',
          refutation: '"Eel-wriggling" (amarāvikkhepa) is a metaphor for slippery verbal evasion, not aquatic ritualism.',
        },
        2: {
          trapName: 'Rebirth metaphor invention',
          whyTempting: 'Upaniṣads use metaphors like a caterpillar moving from blade to blade.',
          refutation: 'The caterpillar analogy is Bṛhadāraṇyaka 4.4.3, not Sañjaya’s eel metaphor.',
        },
        3: {
          trapName: 'Nāgārjuna anachronism',
          whyTempting: 'The fourfold formula superficially resembles catuṣkoṭi.',
          refutation: 'Sañjaya had no concept of śūnyatā; he refused stances out of epistemic uncertainty and fear of falsehood.',
        },
      },
    },
    {
      id: 'q-01-009',
      number: 9,
      tier: 'Basic',
      subfield: 'six-teachers-samannaphala',
      topic: 'Identity of Nigaṇṭha Nātaputta',
      sourceAnchor: 'Sāmaññaphala Sutta (DN 2.29); Upāli Sutta (MN 56)',
      stem: 'Who is "Nigaṇṭha Nātaputta" in the Pāli Nikāyas, and what does the epithet literally mean?',
      options: [
        'Vardhamāna Mahāvīra, the 24th Jain Tīrthaṅkara, meaning "the Unfettered One of the Jñātṛ/Nāta clan"',
        'A disciple of Yājñavalkya who founded the Vaiśeṣika atomic school',
        'The historical mentor of Makkhali Gosāla who converted to Buddhism at Vesālī',
        'An early Cārvāka logician from Takṣaśilā who rejected inference',
      ],
      correctIndex: 0,
      correctExplanation:
        'Nigaṇṭha ("free from knots/bonds") Nātaputta ("son of the Nāta/Jñātṛka clan") is the Pāli canonical name for Vardhamāna Mahāvīra, the great systematizer of Jainism.',
      teachingTakeaway: 'Remember that early Jains were called Nigaṇṭhas ("unfettered ones"), highlighting their goal of cutting karmic bondage.',
      distractorAnalysis: {
        1: {
          trapName: 'Vaiśeṣika anachronism',
          whyTempting: 'Kaṇāda taught atomism, and Jains also have pudgala atoms.',
          refutation: 'Nigaṇṭha Nātaputta is unmistakably Mahāvīra, contemporary of the Buddha.',
        },
        2: {
          trapName: 'Ājīvika inversion',
          whyTempting: 'Gosāla and Mahāvīra did travel together for six years according to Jain sources.',
          refutation: 'Gosāla split bitterly from Mahāvīra to lead the Ājīvikas; Nātaputta did not convert to Buddhism.',
        },
        3: {
          trapName: 'Epistemological conflation',
          whyTempting: 'Takṣaśilā was a learning hub.',
          refutation: 'Jains actually accepted inference, testimony, and omniscience (kevala-jñāna), unlike Cārvākas.',
        },
      },
    },
    {
      id: 'q-01-010',
      number: 10,
      tier: 'Basic',
      subfield: 'sramana-second-urbanization',
      topic: 'Meaning of Śramaṇa',
      sourceAnchor: 'Sāmaññaphala Sutta (DN 2); Mahāparinibbāna Sutta (DN 16)',
      stem: 'What united the diverse groups called śramaṇas (Pāli: samaṇas) in sixth–fifth century BCE northern India?',
      options: [
        'Uniform adherence to the authority of the four Vedas and hereditary caste duty',
        'Belief in a single creator deity who rewards animal sacrifices',
        'Renunciation of household life and rejection of Vedic ritual/priestly monopoly in pursuit of direct existential or ascetic truth',
        'Strict adherence to atheist materialism and rejection of all meditative practices',
      ],
      correctIndex: 2,
      correctExplanation:
        'Śramaṇas ("strivers")—encompassing Buddhists, Jains, Ājīvikas, sceptics, and ascetics—shared homeless renunciation, personal striving, and independence from hereditary Vedic sacrificial authority.',
      teachingTakeaway: 'Śramaṇa is an umbrella sociological and spiritual movement, not a single school.',
      distractorAnalysis: {
        0: {
          trapName: 'Brāhmaṇa confusion',
          whyTempting: 'Both brāhmaṇa and śramaṇa were respected religious classes.',
          refutation: 'Vedic authority and hereditary caste status defined the brāhmaṇa orthopraxy that śramaṇas explicitly rejected.',
        },
        1: {
          trapName: 'Theistic projection',
          whyTempting: 'Later devotional Hinduism stresses creator-bhakti.',
          refutation: 'None of the major śramaṇa traditions taught a creator deity demanding animal sacrifices.',
        },
        3: {
          trapName: 'Cārvāka reduction',
          whyTempting: 'Ajita was one of the six teachers.',
          refutation: 'Materialists were only one minority wing; Jains, Buddhists, and Ājīvikas engaged in intense ascetic or meditative praxis.',
        },
      },
    },
    {
      id: 'q-01-011',
      number: 11,
      tier: 'Basic',
      subfield: 'samkhya-yoga-proto-dualism',
      topic: 'Kaṭha Upaniṣad’s Chariot Hierarchy',
      sourceAnchor: 'Kaṭha Upaniṣad 1.3.3–11',
      stem: 'In the Kaṭha Upaniṣad’s famous chariot allegory (ratha-kalpanā), what roles correspond to the intellect (buddhi), the mind (manas), and the senses (indriya)?',
      options: [
        'Buddhi is the passenger, manas is the chariot frame, and senses are the wheels',
        'Buddhi is the charioteer, manas is the reins, and the senses are the horses',
        'Buddhi is the road, manas is the charioteer, and the senses are the whip',
        'Buddhi is the horses, manas is the passenger, and the senses are the dust',
      ],
      correctIndex: 1,
      correctExplanation:
        'In Kaṭha Upaniṣad 1.3.3–4, the body is the chariot, the ātman/puruṣa is the chariot-owner/passenger (rathin), buddhi is the charioteer (sārathi), manas is the reins (pragraha), and the senses are the horses (hayān).',
      teachingTakeaway: 'This structural separation of passive witness-passenger (puruṣa) from active cognitive driver (buddhi) is a hallmark of proto-Sāṃkhya psychology.',
      distractorAnalysis: {
        0: {
          trapName: 'Passenger inversion',
          whyTempting: 'Buddhi sounds highest in everyday psychology.',
          refutation: 'In Kaṭha and Sāṃkhya, buddhi is still a subtle material/mental instrument (charioteer), subordinate to the passenger (ātman/puruṣa).',
        },
        2: {
          trapName: 'Role scramble',
          whyTempting: 'Both manas and buddhi control impulses.',
          refutation: 'The sense-objects (arthas) are the roads, manas the reins, and buddhi the driver.',
        },
        3: {
          trapName: 'Wild-horse inversion',
          whyTempting: 'Uncontrolled thoughts feel like wild horses.',
          refutation: 'Kaṭha specifically assigns horses to the senses (indriyāṇi) and reins to manas.',
        },
      },
    },
    {
      id: 'q-01-012',
      number: 12,
      tier: 'Basic',
      subfield: 'brahmajala-sixty-two-views',
      topic: 'Structure of the 62 Views in DN 1',
      sourceAnchor: 'Brahmajāla Sutta (DN 1.1.28–3.74)',
      stem: 'How does the Brahmajāla Sutta (DN 1) divide its sixty-two speculative views (diṭṭhigatāni)?',
      options: [
        '31 Vedic orthodoxies and 31 Magadhan heresies',
        '18 theories concerning the past (pubbantakappikā) and 44 theories concerning the future (aparantakappikā)',
        '32 cosmological theories on space and 30 ethical theories on karma',
        '12 theories of self, 24 of the gods, and 26 of meditation',
      ],
      correctIndex: 1,
      correctExplanation:
        'DN 1 cleanly partitions the 62 views into 18 speculations about the past/origins (pubbantakappikā) and 44 speculations about the future/post-mortem state (aparantakappikā).',
      teachingTakeaway: '18 past + 44 future = 62 views, anchoring every speculative view in temporal clinging to "what was I?" and "what shall I become?".',
      distractorAnalysis: {
        0: {
          trapName: 'Historical guess',
          whyTempting: 'Vedic vs. Magadhan is a key theme of the era.',
          refutation: 'The sutta classifies views structurally by past vs. future orientation, not geographically.',
        },
        2: {
          trapName: 'Space/karma split',
          whyTempting: 'Spatial infinity (antānantavāda) appears in DN 1.',
          refutation: 'Antānantavāda comprises only 4 of the 18 past-views.',
        },
        3: {
          trapName: 'Arbitrary partition',
          whyTempting: 'Self, gods, and meditation all feature in DN 1.',
          refutation: 'The canonical text explicitly states 18 past-speculations and 44 future-speculations.',
        },
      },
    },
    {
      id: 'q-01-013',
      number: 13,
      tier: 'Intermediate',
      subfield: 'upanisadic-atman-brahman',
      topic: 'Yājñavalkya’s Antaryāmin & Neti Neti',
      sourceAnchor: 'Bṛhadāraṇyaka Upaniṣad 2.3.6, 3.7, 4.4.22',
      stem: 'In Yājñavalkya’s teaching in the Bṛhadāraṇyaka Upaniṣad, what is the methodological function of "neti, neti" ("not thus, not thus")?',
      options: [
        'To demonstrate that nothing exists whatsoever, prefiguring materialist nihilism',
        'To negate all finite, objective predicates applied to Ātman–Brahman because the ultimate witness cannot be captured as an empirical object',
        'To refute Uddālaka Āruṇi’s claim that Ātman and Brahman are identical',
        'To establish agnostic doubt so the seeker abandons all inquiry into reality',
      ],
      correctIndex: 1,
      correctExplanation:
        'Yājñavalkya uses neti neti apophatically: every sensory or conceptual description captures only finite nāmarūpa, whereas the unseen Seer transcends all objectification ("there is no other designation higher than this: not thus, not thus").',
      teachingTakeaway: 'Neti neti denies objective predicates in order to affirm an ineffable, hyper-real ontological Self—unlike Buddhist anattā, which denies any such Self altogether.',
      distractorAnalysis: {
        0: {
          trapName: 'Nihilist misreading',
          whyTempting: 'Repeated negation sounds like emptiness or non-existence.',
          refutation: 'BṛhU 2.3.6 follows "neti neti" immediately with "the truth of truth" (satyasya satyam)—an intensely positive ontology.',
        },
        2: {
          trapName: 'Intra-Upaniṣadic rivalry invention',
          whyTempting: 'Yājñavalkya does defeat Uddālaka in debate in BṛhU 3.7.',
          refutation: 'Yājñavalkya defeats Uddālaka by revealing the Inner Controller (antaryāmin), affirming rather than denying Ātman–Brahman unity.',
        },
        3: {
          trapName: 'Sceptical assimilation',
          whyTempting: 'Saying "not this, not that" resembles Sañjaya’s refusal.',
          refutation: 'Neti neti leads to fearless liberating knowledge (abhaya), not agnostic hesitation.',
        },
      },
    },
    {
      id: 'q-01-014',
      number: 14,
      tier: 'Intermediate',
      subfield: 'vedic-yajna-rta',
      topic: 'Punarmṛtyu and the Pañcāgnividyā',
      sourceAnchor: 'Śatapatha Brāhmaṇa 10.4.3; Bṛhadāraṇyaka Upaniṣad 6.2; Chāndogya Upaniṣad 5.3–10',
      stem: 'How does the late Brāhmaṇa problem of punarmṛtyu ("re-death") propel the emergence of the Upaniṣadic Two-Path cosmology (devayāna vs. pitṛyāṇa)?',
      options: [
        'Priests concluded that heaven obtained via sacrificial works is finite and expires, sending ritualists back down via the Path of the Fathers (pitṛyāṇa) unless they attain liberating knowledge leading up the Path of the Gods (devayāna)',
        'Sacrifices were banned by Magadhan kings, forcing Brahmins to invent heaven as compensation',
        'Punarmṛtyu meant physical annihilation in the fire-altar, inspiring Ajita Kesakambalī’s materialism',
        'Re-death applied only to śūdras and women, while kṣatriyas automatically became immortal',
      ],
      correctIndex: 0,
      correctExplanation:
        'Once Brāhmaṇa thinkers feared that even celestial worlds won by finite ritual merit must eventually wear out (punarmṛtyu), the Upaniṣads contrasted temporary return via the moon-rain cycle (pitṛyāṇa) with non-returning ascent via knowledge (devayāna).',
      teachingTakeaway: 'Punarmṛtyu is the crucial missing link explaining why Vedic ritual optimism evolved into world-weary liberation quests.',
      distractorAnalysis: {
        1: {
          trapName: 'Political fabrication',
          whyTempting: 'Magadhan kings did patronize śramaṇas.',
          refutation: 'Vedic sacrifices were never banned in the Upaniṣadic era; their insufficiency was realized from inside ritual anxiety.',
        },
        2: {
          trapName: 'Anachronistic link to Ajita',
          whyTempting: 'Death and fire appear in both.',
          refutation: 'Punarmṛtyu means dying repeatedly after temporary heaven, the exact inverse of Ajita’s single permanent extinction.',
        },
        3: {
          trapName: 'Varṇa restriction error',
          whyTempting: 'Varṇa exclusions are common in Dharmaśāstra.',
          refutation: 'Even the gods and master ritualists faced punarmṛtyu until Prajāpati taught the true agnicayana/knowledge mystery.',
        },
      },
    },
    {
      id: 'q-01-015',
      number: 15,
      tier: 'Intermediate',
      subfield: 'sramana-second-urbanization',
      topic: 'Bronkhorst’s Greater Magadha Thesis',
      sourceAnchor: 'Johannes Bronkhorst, Greater Magadha (2007); DN 2 & DN 16',
      stem: 'What central historical claim does the "Greater Magadha" hypothesis make regarding the origins of rebirth, karma, and the śramaṇa movements?',
      options: [
        'Rebirth and karmic retribution were Vedic discoveries exported eastward by Kuru–Pañcāla priests to civilize Magadha',
        'East of the Kuru–Pañcāla Vedic heartland, Greater Magadha possessed an autonomous non-Vedic culture where rebirth and karmic liberation originated and later penetrated Brahmanism',
        'Buddhism and Jainism were founded by dissatisfied Vedic priests who never left Taxila',
        'Urbanization had no connection to renunciation, which existed identically in nomadic pastoral tribes',
      ],
      correctIndex: 1,
      correctExplanation:
        'Bronkhorst argues that early Vedic texts know neither rebirth nor moral karma; these doctrines belonged to Greater Magadha (the cradle of Jainism, Ājīvikism, and Buddhism) and entered Vedic literature late via Kṣatriya-Brahmin encounters like the Pañcāgnividyā.',
      teachingTakeaway: 'Greater Magadha reframes Buddhism and Jainism as peers emerging from a shared eastern intellectual culture rather than mere daughters of Vedism.',
      distractorAnalysis: {
        0: {
          trapName: 'Direction reversal',
          whyTempting: 'The traditional Indological model assumed all Indian philosophy flowed from the Vedas.',
          refutation: 'The Greater Magadha thesis reverses that direction based on late Brāhmaṇa vs. Magadhan textual stratification.',
        },
        2: {
          trapName: 'Geographical error',
          whyTempting: 'Taxila was an important northwestern center.',
          refutation: 'Both Gotama and Mahāvīra operated overwhelmingly in Magadha, Kosala, and Vaiśālī/Vajji—eastern Greater Magadha.',
        },
        3: {
          trapName: 'Sociological erasure',
          whyTempting: 'Asceticism feels timeless.',
          refutation: 'Full-time begging mendicants (bhikkhus) structurally required agricultural surpluses, cities, and merchant-state patronage of the Second Urbanization.',
        },
      },
    },
    {
      id: 'q-01-016',
      number: 16,
      tier: 'Intermediate',
      subfield: 'samkhya-yoga-proto-dualism',
      topic: 'Āḷāra Kālāma & Uddaka Rāmaputta',
      sourceAnchor: 'Ariyapariyesanā Sutta (MN 26)',
      stem: 'What did Gotama learn from Āḷāra Kālāma and Uddaka Rāmaputta prior to his awakening, and why did he ultimately leave both?',
      options: [
        'They taught extreme fasting and breath-retention, which nearly killed him',
        'They taught the sphere of nothingness (ākiñcaññāyatana) and neither-perception-nor-non-perception (nevasaññānāsaññāyatana), which Gotama realized lead only to sublime formless rebirth rather than complete cessation of dukkha',
        'They taught Vedic animal sacrifice, which Gotama rejected on grounds of ahiṃsā',
        'They taught materialist annihilationism, leaving Gotama without any path of mental training',
      ],
      correctIndex: 1,
      correctExplanation:
        'In MN 26, Gotama quickly mastered Āḷāra’s seventh attainment (ākiñcaññāyatana) and Uddaka’s eighth attainment (nevasaññānāsaññāyatana), yet left because these peaceful meditative spheres do not issue in disenchantment, cessation, and nibbāna.',
      teachingTakeaway: 'Formless samādhi without liberating wisdom (paññā) temporarily suspends gross suffering without uprooting latent craving (anusaya).',
      distractorAnalysis: {
        0: {
          trapName: 'Conflating teachers with self-mortification',
          whyTempting: 'Gotama did practice near-fatal fasting and breath-retention before awakening.',
          refutation: 'Those austerities occurred later at Uruvelā (MN 36), after he had already left Āḷāra and Uddaka.',
        },
        2: {
          trapName: 'Vedic ritual confusion',
          whyTempting: 'Brahmin sages also lived in forests.',
          refutation: 'Āḷāra and Uddaka taught advanced non-ritual contemplative absorptions (samāpatti), often linked to proto-Sāṃkhya–Yoga streams.',
        },
        3: {
          trapName: 'Materialist swap',
          whyTempting: '"Nothingness" (ākiñcañña) sounds like nihilism.',
          refutation: 'Ākiñcaññāyatana is an ultra-refined formless meditative sphere leading to prolonged celestial rebirth, not physicalist annihilation.',
        },
      },
    },
    {
      id: 'q-01-017',
      number: 17,
      tier: 'Intermediate',
      subfield: 'six-teachers-samannaphala',
      topic: 'Jain Cātuyāma Saṃvara in DN 2',
      sourceAnchor: 'Sāmaññaphala Sutta (DN 2.29); Uttarādhyayana & Ācārāṅga',
      stem: 'How does modern Indology explain the puzzling Pāli phrase "cātuyāma saṃvara" ("fourfold restraint") attributed to Nigaṇṭha Nātaputta in DN 2?',
      options: [
        'It refers to the four Buddhist jhānas borrowed without acknowledgment by Jains',
        'It likely reflects the older four-vow ascetic discipline of Pārśvanātha (the 23rd Tīrthaṅkara)—non-violence, truth, non-stealing, and non-possession—prior to or alongside Mahāvīra’s addition of explicit celibacy',
        'It refers to four Vedic sacrifices performed silently in four seasons',
        'It denotes four political laws enacted by King Bimbisāra of Magadha',
      ],
      correctIndex: 1,
      correctExplanation:
        'Jain canonical texts themselves (e.g., Uttarādhyayana 23) distinguish Pārśvanātha’s cāujjāma (fourfold restraint) from Mahāvīra’s five great vows (pañcamahāvrata, adding brahmacarya), showing why Pāli memories preserve the older fourfold formula.',
      teachingTakeaway: 'Knowing the Pārśvanātha–Mahāvīra four-to-five vow transition solves a famous textual riddle in DN 2.29.',
      distractorAnalysis: {
        0: {
          trapName: 'Direction error',
          whyTempting: 'There are four jhānas and four restraints.',
          refutation: 'Pārśvanātha’s fourfold code predates Buddhism and concerns ethical/physical restraint (vāri-vārita), not meditative absorptions.',
        },
        2: {
          trapName: 'Vedic confusion',
          whyTempting: 'Cāturmāsya were four-monthly Vedic sacrifices.',
          refutation: 'Nigaṇṭhas vehemently opposed Vedic sacrifice; cātuyāma refers to ascetic non-harming.',
        },
        3: {
          trapName: 'Royal edict fabrication',
          whyTempting: 'Bimbisāra and Ajātasattu appear throughout DN 2.',
          refutation: 'Saṃvara is strictly an ascetic spiritual discipline, not state legislation.',
        },
      },
    },
    {
      id: 'q-01-018',
      number: 18,
      tier: 'Intermediate',
      subfield: 'sramana-karma-epistemology',
      topic: 'Jain Āsava vs. Buddhist Āsava',
      sourceAnchor: 'Ācārāṅga Sūtra; MN 56; MN 2 (Sabbāsava Sutta)',
      stem: 'What is the crucial ontological contrast between the Jain concept of āsava/āsrava and the early Buddhist concept of āsava?',
      options: [
        'Jains treat āsava as divine grace pouring down from Brahmā, whereas Buddhists treat it as demon possession',
        'Jains treat āsava as subtle physical karmic matter flowing into and adhering to the soul (jīva), whereas Buddhists treat āsava as purely psychological mental outflows/taints (kāma, bhava, avijjā)',
        'Buddhists treat āsava as physical dust needing fasting, whereas Jains treat it as unwholesome mental volition',
        'Both traditions agree āsava is permanently indestructible and cannot be stopped',
      ],
      correctIndex: 1,
      correctExplanation:
        'In Jainism, action creates a literal influx (āsrava) of subtle material karmic particles onto the luminous jīva; Buddhism adapts the same technical word to denote psychological "cankers/inflows" of sensual craving, becoming, and ignorance.',
      teachingTakeaway: 'Never read Jain physicalist terminology through Buddhist psychological lenses—or vice versa.',
      distractorAnalysis: {
        0: {
          trapName: 'Theistic misreading',
          whyTempting: 'Grace metaphors also use "inflow/pouring."',
          refutation: 'Neither Jainism nor Buddhism attributes āsava to Brahmā’s grace; both regard it as bondage to be stopped.',
        },
        2: {
          trapName: 'Exact reversal',
          whyTempting: 'Remembering the split without checking which side holds which.',
          refutation: 'It is Jainism that holds physical karmic dust and Buddhism that psychologizes it into mental taints.',
        },
        3: {
          trapName: 'Fatalist trap',
          whyTempting: 'Sounds like Gosāla’s helplessness.',
          refutation: 'Both Jainism (saṃvara + nirjarā) and Buddhism (āsavakkhaya) make ending the āsavas the very definition of liberation.',
        },
      },
    },
    {
      id: 'q-01-019',
      number: 19,
      tier: 'Intermediate',
      subfield: 'brahmajala-sixty-two-views',
      topic: 'Great Brahmā’s Creator Delusion',
      sourceAnchor: 'Brahmajāla Sutta (DN 1.2.2–6); Kevaddha Sutta (DN 11)',
      stem: 'How does the Brahmajāla Sutta (DN 1) explain the origin of the widespread belief in an eternal, all-creating God (Mahā Brahmā)?',
      options: [
        'Brahmā genuinely creates matter out of nothing, though he forgets how he did it',
        'After cosmic contraction, a lone luminous being is reborn first in an empty Brahmā-palace, wishes for companions, and when other beings happen to descend from higher realms by their own karma, both he and one later human meditator (who recalls only that rebirth) falsely conclude Brahmā created them',
        'Vedic priests invented Brahmā consciously as a political hoax during the Second Urbanization',
        'Brahmā is an eternal non-dual principle identical with Upaniṣadic neti-neti Brahman',
      ],
      correctIndex: 1,
      correctExplanation:
        'DN 1 offers a striking psychological-cosmological genealogy of theism: the first-born deity mistakes chronological priority plus coincidence of wishing for omnipotent creation, and a later human yogin with limited past-life memory corroborates the myth as eternal truth.',
      teachingTakeaway: 'DN 1 classifies creator-theism as a type of ekaccasassatavāda ("partial eternalism")—Brahmā is eternalized while creatures appear impermanent.',
      distractorAnalysis: {
        0: {
          trapName: 'Partial concession error',
          whyTempting: 'Brahmā really does exist in Buddhist cosmology.',
          refutation: 'While Mahā Brahmā exists as a long-lived deva, DN 1 denies he creates anything whatsoever; even his appearance of priority is karmic.',
        },
        2: {
          trapName: 'Cārvāka cynicism',
          whyTempting: 'Cārvākas later accused priests of inventing scriptures for fees.',
          refutation: 'The Buddha attributes the error to genuine, though limited, meditative perception and cognitive bias—not cynical fraud.',
        },
        3: {
          trapName: 'Brahman/Brahmā conflation',
          whyTempting: 'Similar names in English.',
          refutation: 'DN 1’s Mahā Brahmā is a localized, lonely personal deity subject to eventual rebirth, not Upaniṣadic neuter Brahman.',
        },
      },
    },
    {
      id: 'q-01-020',
      number: 20,
      tier: 'Intermediate',
      subfield: 'sramana-karma-epistemology',
      topic: 'MN 56 Upāli Sutta: Kāyadaṇḍa vs. Manodaṇḍa',
      sourceAnchor: 'Upāli Sutta (MN 56)',
      stem: 'In the Upāli Sutta (MN 56), how does the Buddha refute the Jain claim that physical action (kāyadaṇḍa) is morally weightier than mental action (manodaṇḍa)?',
      options: [
        'He concedes that physical action is weightier for householders, while mental action is weightier only for monks',
        'He leads Dīghatapassī and Upāli through concrete cases—such as cold-water hygiene or accidental stepping on insects while walking mindfully—showing that even by Jain values, an intentional act of malice (manodaṇḍa) outweighs inadvertent physical contact',
        'He argues that physical bodies are unreal illusions created by Māyā',
        'He claims no physical action ever leaves any karmic trace unless performed inside a Vedic temple',
      ],
      correctIndex: 1,
      correctExplanation:
        'Using Socratic questioning, the Buddha presses Upāli on whether a Nigaṇṭha walking mindfully who accidentally crushes small creatures commits a grave fault; Upāli admits unintentional harm is minor, conceding that mental volition governs moral gravity.',
      teachingTakeaway: 'MN 56 dramatizes the transition from strict physical-liability karma to mens rea intentional ethics.',
      distractorAnalysis: {
        0: {
          trapName: 'Two-tier compromise',
          whyTempting: 'Buddhism does have different Vinaya rules for monks and laypeople.',
          refutation: 'On the fundamental hierarchy of karma (cetanā), MN 56 asserts universal priority of manodaṇḍa without exception.',
        },
        2: {
          trapName: 'Later Yogācāra/Advaita anachronism',
          whyTempting: 'Māyā illusionism appears in later Indian thought.',
          refutation: 'Early Buddhism treats physical actions as real and serious, while locating moral weight in their motivating mind.',
        },
        3: {
          trapName: 'Ritual locus fallacy',
          whyTempting: 'Links action to sacred space.',
          refutation: 'Neither Buddhists nor Jains tied karma to Vedic temples.',
        },
      },
    },
    {
      id: 'q-01-021',
      number: 21,
      tier: 'Intermediate',
      subfield: 'brahmajala-sixty-two-views',
      topic: 'Diṭṭhadhammanibbānavāda (Five Here-and-Now Nibbānas)',
      sourceAnchor: 'Brahmajāla Sutta (DN 1.3.19–25)',
      stem: 'What are the five views classified under diṭṭhadhammanibbānavāda ("nibbāna in this very life") in the Brahmajāla Sutta (DN 1)?',
      options: [
        'Five stages of Jain fasting culminating in voluntary starvation (sallekhanā)',
        'One view identifying full sensory indulgence (pañcakāmaguṇa) as supreme nibbāna, plus four views mistaking each of the four rūpa-jhānas for final liberation',
        'Five Vedic hymns guaranteeing instant immortality upon recitation',
        'Five levels of Buddhist stream-entry and arahantship recognized in early Magadha',
      ],
      correctIndex: 1,
      correctExplanation:
        'DN 1.3.19–25 identifies five false "here-and-now nibbānas": (1) unrestrained indulgence in the five sensual strands, and (2–5) reifying the bliss or equanimity of the first, second, third, or fourth rūpa-jhāna as ultimate liberation.',
      teachingTakeaway: 'Even sublime jhānic equanimity becomes a speculative trap (diṭṭhi) if mistaken for the unconditioned extinction of craving.',
      distractorAnalysis: {
        0: {
          trapName: 'Jain ascetic misattribution',
          whyTempting: 'Sallekhanā is a famous here-and-now end of life.',
          refutation: 'DN 1’s five views explicitly comprise sensual hedonism plus the four progressive rūpa-jhānas.',
        },
        2: {
          trapName: 'Mantra efficacy myth',
          whyTempting: 'Vedic literature boasts of hymn power.',
          refutation: 'Diṭṭhadhammanibbāna deals with experiential states (sensual pleasure and four jhānas), not Vedic mantras.',
        },
        3: {
          trapName: 'Orthodox conflation',
          whyTempting: 'Buddhism itself prizes "nibbāna here and now" (sandiṭṭhika).',
          refutation: 'The Buddha criticizes these five as counterfeit versions of immediate nibbāna because they remain conditioned and unstable.',
        },
      },
    },
    {
      id: 'q-01-022',
      number: 22,
      tier: 'Intermediate',
      subfield: 'sramana-karma-epistemology',
      topic: 'Kaccānagotta Sutta & the Middle Way',
      sourceAnchor: 'Kaccānagotta Sutta (SN 12.15)',
      stem: 'In the Kaccānagotta Sutta (SN 12.15), what are the two metaphysical extremes ("all exists" vs. "nothing exists") between which the Tathāgata teaches the Middle Way?',
      options: [
        'Vedic polytheism and Upaniṣadic monism',
        'Eternalism (sassatavāda / atthitā: an enduring substance persists) and Annihilationism (ucchedavāda / natthitā: complete extinction at death)',
        'Extreme bodily fasting and moderate householder dieting',
        'Belief in rebirth and belief in divine grace',
      ],
      correctIndex: 1,
      correctExplanation:
        'When Kaccānagotta asks what "Right View" is, the Buddha replies that the world relies on two polarities—existence (atthitā, leading to eternalism) and non-existence (natthitā, leading to annihilationism)—and transcends both by seeing dependent origination and cessation.',
      teachingTakeaway: 'Whereas the First Sermon defines the Middle Way ethically (sensual indulgence vs. self-torture), SN 12.15 defines it ontologically (eternalism vs. annihilationism).',
      distractorAnalysis: {
        0: {
          trapName: 'Wrong historical pair',
          whyTempting: 'Polytheism and monism are major Vedic themes.',
          refutation: 'SN 12.15 specifically names atthitā and natthitā in connection with arising and ceasing via paṭiccasamuppāda.',
        },
        2: {
          trapName: 'First Sermon substitution',
          whyTempting: 'Dhammacakkappavattana Sutta (SN 56.11) uses the same phrase "majjhima-paṭipadā."',
          refutation: 'SN 56.11 contrasts behavioral extremes (hedonism vs. self-mortification); SN 12.15 contrasts ontological extremes (being vs. non-being).',
        },
        3: {
          trapName: 'Grace anachronism',
          whyTempting: 'Grace vs. karma appears in later bhakti debates.',
          refutation: 'Grace is not the subject of Kaccānagotta’s question on "Right View."',
        },
      },
    },
    {
      id: 'q-01-023',
      number: 23,
      tier: 'Basic',
      subfield: 'upanisadic-atman-brahman',
      topic: 'Taittirīya Pañcakośa Model',
      sourceAnchor: 'Taittirīya Upaniṣad 2.1–5',
      stem: 'In the Taittirīya Upaniṣad, what is the sequence of the five concentric sheaths (pañcakośa) peeled back to realize Brahman-Ātman?',
      options: [
        'Food (annamaya), vital breath (prāṇamaya), mind (manomaya), discernment (vijñānamaya), and bliss (ānandamaya)',
        'Earth, water, fire, air, and space',
        'Form, feeling, perception, formations, and consciousness',
        'Waking, dreaming, deep sleep, turīya, and mokṣa',
      ],
      correctIndex: 0,
      correctExplanation:
        'Taittirīya Upaniṣad 2.1–5 maps five nested selves/sheaths from grossest to subtlest: annamaya → prāṇamaya → manomaya → vijñānamaya → ānandamaya.',
      teachingTakeaway: 'Notice the structural parallel (and ultimate metaphysical contrast) between Upaniṣadic pañcakośa (hiding an inner Ātman) and Buddhist pañcakkhandha (revealing no inner core).',
      distractorAnalysis: {
        1: {
          trapName: 'Mahābhūta confusion',
          whyTempting: 'Also a fivefold physicalist/cosmological list.',
          refutation: 'The five great elements are cosmological constituents, not the concentric psychological sheaths of Taittirīya 2.',
        },
        2: {
          trapName: 'Buddhist skandha substitution',
          whyTempting: 'Fivefold person-analysis containing vijñāna/viññāṇa.',
          refutation: 'The five skandhas belong to Buddhism and leave no core self underneath, unlike Taittirīya’s nested layers.',
        },
        3: {
          trapName: 'Māṇḍūkya avasthā trap',
          whyTempting: 'Famous Upaniṣadic psychology of states.',
          refutation: 'The four states (waking, dreaming, deep sleep, turīya) characterize the Māṇḍūkya Upaniṣad, not the five kośas of Taittirīya.',
        },
      },
    },
    {
      id: 'q-01-024',
      number: 24,
      tier: 'Basic',
      subfield: 'sramana-second-urbanization',
      topic: 'Social Transformations of the Second Urbanization',
      sourceAnchor: 'DN 2; DN 16; SN 3 (Kosala Saṃyutta)',
      stem: 'Which socio-economic shift most directly enabled the proliferation of competing śramaṇa communities in the sixth–fifth centuries BCE?',
      options: [
        'Collapse of long-distance trade and universal return to isolated forest villages',
        'Iron-cleared Gangetic agriculture, coinage, merchant guilds (seṭṭhis), and urbanized kingdoms capable of supporting non-productive mendicants and public debate halls',
        'Imperial unification of all India under the Gupta dynasty',
        'Abolition of monastic begging by Mauryan police',
      ],
      correctIndex: 1,
      correctExplanation:
        'The Second Urbanization produced agrarian surpluses, monetized trade, urban merchant patrons (like Anāthapiṇḍika), and competing states (Magadha, Kosala) that materially sustained large wandering śramaṇa orders.',
      teachingTakeaway: 'Philosophy and political economy converged: you cannot have full-time alms-seeking philosophers without reliable economic surplus.',
      distractorAnalysis: {
        0: {
          trapName: 'Historical reversal',
          whyTempting: 'The Vedic age had more pastoral mobility.',
          refutation: 'The sixth–fifth centuries BCE saw booming urban expansion (Rājagaha, Sāvatthī, Vesālī, Kosambī), not urban collapse.',
        },
        2: {
          trapName: 'Chronological error (~900 years off)',
          whyTempting: 'Gupta empire is famous as a Golden Age.',
          refutation: 'The Guptas ruled c. 320–550 CE, roughly 800–900 years after the early śramaṇa era.',
        },
        3: {
          trapName: 'Anachronistic state policy',
          whyTempting: 'Aśoka later regulated the Saṅgha.',
          refutation: 'The Mauryas arose centuries later and actually patronized both Buddhists and Ājīvikas.',
        },
      },
    },
    {
      id: 'q-01-025',
      number: 25,
      tier: 'Intermediate',
      subfield: 'vedic-yajna-rta',
      topic: 'Nāsadīya Sūkta’s Cosmological Scepticism',
      sourceAnchor: 'Ṛgveda 10.129 (Nāsadīya Sūkta)',
      stem: 'Why is the late Ṛgvedic Nāsadīya Sūkta ("Hymn of Creation," RV 10.129) philosophically pivotal for understanding pre-Buddhist Indian thought?',
      options: [
        'It definitively proves the twelve links of dependent co-arising',
        'It transcends anthropomorphic myth by opening with "neither non-being nor being existed then" and ending with epistemic humility—even the highest overseer in heaven may not know',
        'It prescribes non-violence (ahiṃsā) toward all insects as the highest Vedic duty',
        'It declares that the four castes were eternally fixed from Puruṣa’s body',
      ],
      correctIndex: 1,
      correctExplanation:
        'RV 10.129 moves from mythic creation to abstract ontological questioning ("nāsad āsīn no sad āsīt tadānīm") and closes by questioning whether even the supreme cosmic overseer knows how creation arose—planting the seed of philosophical inquiry and scepticism.',
      teachingTakeaway: 'Even inside the Ṛgveda’s tenth maṇḍala, poets began questioning dogmatic creation myths and contrasting sat vs. asat.',
      distractorAnalysis: {
        0: {
          trapName: 'Buddhist projection',
          whyTempting: 'Buddhist dependent origination also avoids sat/asat extremes.',
          refutation: 'RV 10.129 speaks of cosmic desire (kāma) and "That One" (tad ekam) breathing without wind, not the twelve nidānas.',
        },
        2: {
          trapName: 'Jain/Buddhist ethics back-projection',
          whyTempting: 'Non-violence later becomes foundational.',
          refutation: 'RV 10.129 is purely cosmogonic-speculative and contains no discussion of ahiṃsā.',
        },
        3: {
          trapName: 'Puruṣa Sūkta mix-up',
          whyTempting: 'Both hymns are in Ṛgveda Book 10.',
          refutation: 'The origin of the four varṇas from Puruṣa’s body appears in RV 10.90 (Puruṣa Sūkta), not RV 10.129.',
        },
      },
    },
    {
      id: 'q-01-026',
      number: 26,
      tier: 'Intermediate',
      subfield: 'samkhya-yoga-proto-dualism',
      topic: 'Śvetāśvatara Upaniṣad’s Tricolored She-Goat',
      sourceAnchor: 'Śvetāśvatara Upaniṣad 4.5',
      stem: 'In Śvetāśvatara Upaniṣad 4.5, what do the "one red, white, and black she-goat" (ajā) and the two he-goats represent in early Sāṃkhya–Vedānta evolution?',
      options: [
        'Three animal victims required in the royal Aśvamedha sacrifice',
        'Prakṛti (unborn material nature composed of red rajas, white sattva, and black tamas), enjoyed by the bound soul (puruṣa) and abandoned by the liberated soul',
        'Three stages of Makkhali Gosāla’s sixfold color-class scheme',
        'The three poisons of greed, hatred, and delusion in early Buddhism',
      ],
      correctIndex: 1,
      correctExplanation:
        'Śvetāśvatara 4.5 uses a brilliant pun on ajā ("she-goat" / "unborn"): the tri-colored prakṛti (red = rajas, white = sattva, black = tamas) produces manifold offspring; one unborn male (bound puruṣa) clings to her while the wise one leaves her behind.',
      teachingTakeaway: 'This single verse witnesses the crystallization of the triguṇa (sattva-rajas-tamas) schema before classical Sāṃkhyakārikā.',
      distractorAnalysis: {
        0: {
          trapName: 'Literal ritualism',
          whyTempting: 'Vedic altars did use tri-colored animal victims.',
          refutation: 'Śvetāśvatara explicitly turns the goat image into an ontological allegory of unborn prakṛti and dual puruṣas.',
        },
        2: {
          trapName: 'Ājīvika abhijāti confusion',
          whyTempting: 'Ājīvikas also used color schemes (including white, red, black) for soul-classes.',
          refutation: 'Ājīvikas had six abhijātis (black, blue, red, yellow, white, supremely white), unrelated to Śvetāśvatara’s tri-colored prakṛti.',
        },
        3: {
          trapName: 'Buddhist tri-poison trap',
          whyTempting: 'Threefold moral-psychological categorization.',
          refutation: 'Greed, hatred, and delusion (lobha, dosa, moha) are ethical-cognitive defilements, not ontological guṇa strands of prakṛti.',
        },
      },
    },
    {
      id: 'q-01-027',
      number: 27,
      tier: 'Advanced',
      subfield: 'brahmajala-sixty-two-views',
      topic: 'Four Types of Sassatavāda (Eternalism) in DN 1',
      sourceAnchor: 'Brahmajāla Sutta (DN 1.1.30–36)',
      stem: 'How are the four subtypes of absolute eternalism (sassatavāda) distinguished from one another in the Brahmajāla Sutta (DN 1)?',
      options: [
        'By whether the eternal self is spherical, pyramidal, atomic, or infinite in spatial shape',
        'Three arise from direct yogic recollection of increasingly vast numbers of past cosmic cycles (up to 10, 40, or more eons), and the fourth arises solely from rational inference (takka-pariyāhata)',
        'By whether the theorist worships Indra, Agni, Varuṇa, or Rudra',
        'Three are taught by householders and one is taught by forest monkeys',
      ],
      correctIndex: 1,
      correctExplanation:
        'DN 1.1.30–36 traces the first three eternalisms to genuine meditative recollection of past lives (100,000 births; 10 cosmic contractions/expansions; 40 contractions/expansions), while the fourth arrives at the exact same eternalist dogma via speculative reasoning (takkī, vīmaṃsī).',
      teachingTakeaway: 'Notice the Buddha’s epistemic nuance: even extraordinary meditative memory yields metaphysical illusion if one mistakes "as far back as I remember" for "beginningless eternity."',
      distractorAnalysis: {
        0: {
          trapName: 'Soul-shape confusion',
          whyTempting: 'Later DN 1 sections (saññīvāda) do list shapes and colors of the post-mortem self.',
          refutation: 'Shapes of the self appear in the 16 saññīvāda future-views, whereas the 4 sassatavāda past-views differ by epistemic source/horizon.',
        },
        2: {
          trapName: 'Vedic deity distraction',
          whyTempting: 'Vedic gods appear in Tevijja Sutta.',
          refutation: 'Sassatavāda in DN 1 is an impersonal metaphysical claim ("self and world are eternal, barren as a mountain peak"), not sectarian worship.',
        },
        3: {
          trapName: 'Caricature option',
          whyTempting: 'None—clearly a foil.',
          refutation: 'All four proponents in DN 1 are earnest śramaṇas and brāhmaṇas.',
        },
      },
    },
    {
      id: 'q-01-028',
      number: 28,
      tier: 'Advanced',
      subfield: 'brahmajala-sixty-two-views',
      topic: 'Adhiccasamuppannavāda (Fortuitous Origination)',
      sourceAnchor: 'Brahmajāla Sutta (DN 1.2.29–34)',
      stem: 'How does the Brahmajāla Sutta account for the emergence of the first subtype of adhiccasamuppannavāda ("arising by chance / without cause")?',
      options: [
        'A yogin watches lightning strike dry grass and concludes all things occur randomly',
        'A being formerly in the Non-Percipient Realm (Asaññasattā) passes away upon the arising of a single perception, falls into the human realm, develops meditative recall up to that first perception—and remembering nothing before it, concludes "previously I did not exist, now I came to be from nothing"',
        'A royal court debater copies Ajita Kesakambalī’s materialism for political amusement',
        'A Vedic priest forgets the opening verse of the Agni-hymn and invents randomness',
      ],
      correctIndex: 1,
      correctExplanation:
        'In DN 1.2.29–32, a meditator recalls past existence backward precisely to the moment of leaving the unconscious Asaññasattā heaven (when perception first arose); unable to recall the unconscious gap before it, he infers he popped into existence out of pure non-being without a cause.',
      teachingTakeaway: 'Once again, DN 1 explains a philosophical view (fortuitous origination) as an artifact of incomplete contemplative memory.',
      distractorAnalysis: {
        0: {
          trapName: 'Everyday empiricism guess',
          whyTempting: 'Sounds like primitive naturalism.',
          refutation: 'DN 1 explicitly roots the first adhiccasamuppannavāda in past-life meditative memory colliding with the Asaññasattā blank wall.',
        },
        2: {
          trapName: 'Conflating with Ajita',
          whyTempting: 'Both deny moral causation.',
          refutation: 'Ajita teaches post-mortem annihilation of elements (ucchedavāda), not ex-nihilo origination of a self.',
        },
        3: {
          trapName: 'Ritual joke trap',
          whyTempting: 'Plays on priestly error.',
          refutation: 'The text is strictly a psychological diagnosis of meditative recollection.',
        },
      },
    },
    {
      id: 'q-01-029',
      number: 29,
      tier: 'Advanced',
      subfield: 'six-teachers-samannaphala',
      topic: 'Ājīvika Six Abhijātis (Color-Classes)',
      sourceAnchor: 'Aṅguttara Nikāya 6.57 (Chabhijāti Sutta); Mahābhārata/Jain parallels',
      stem: 'In Pūraṇa Kassapa and Makkhali Gosāla’s Ājīvika typology reported in AN 6.57, which highest "color-class" (abhijāti) is reserved for Nanda Vaccha, Kisa Saṅkicca, and Makkhali Gosāla himself?',
      options: [
        'Green (harita) — reserved for householders supporting the Order',
        'Pure/Supremely White (paramasukka) — above the ordinary white (sukka) of lay Ājīvika followers and red of single-cloth Nigaṇṭhas',
        'Dark Blue (nīla) — reserved for Buddhist bhikkhus who allow mild robes',
        'Golden (suvaṇṇa) — reserved for kṣatriya kings who build stūpas',
      ],
      correctIndex: 1,
      correctExplanation:
        'AN 6.57 preserves the sixfold Ājīvika abhijāti hierarchy: black (butchers/hunters), blue (bhikkhus living with thorns/compromises), red (single-cloth Nigaṇṭhas), yellow (white-clad lay followers of naked ascetics), white (male/female Ājīvika ascetics), and supremely white (paramasukka: Nanda Vaccha, Kisa Saṅkicca, and Makkhali Gosāla).',
      teachingTakeaway: 'Despite preaching fatalism, Ājīvikas maintained a fierce spiritual elitism classifying rival śramaṇa groups below their own "supremely white" masters.',
      distractorAnalysis: {
        0: {
          trapName: 'Color fabrication',
          whyTempting: 'Green sounds benign and natural.',
          refutation: 'Green (harita) is not one of the six canonical Ājīvika abhijātis; the fourth is yellow/ochre (halidda).',
        },
        2: {
          trapName: 'Hierarchy inversion',
          whyTempting: 'Dark blue (nīla) does appear in the Ājīvika list!',
          refutation: 'In Ājīvika polemic, dark blue is a *low* category assigned contemptuously to monks (like Buddhists) whom Ājīvikas accused of laxity.',
        },
        3: {
          trapName: 'Stūpa anachronism',
          whyTempting: 'Kings did build stūpas later.',
          refutation: 'Gold is not in the six-color schema, and stūpa-cult patronage came after the Buddha.',
        },
      },
    },
    {
      id: 'q-01-030',
      number: 30,
      tier: 'Advanced',
      subfield: 'sramana-karma-epistemology',
      topic: 'Devadaha Sutta Critique of Pubbekatahetuvāda',
      sourceAnchor: 'Devadaha Sutta (MN 101)',
      stem: 'In the Devadaha Sutta (MN 101), what epistemic dilemma does the Buddha pose to Nigaṇṭha ascetics who claim all present pleasure and pain are caused solely by past deeds (pubbekatahetu)?',
      options: [
        'Because they do not even know whether they existed in the past, what evil deeds they committed, or how much karmic debt remains burned off, attributing present suffering purely to past karma rests on mere faith and speculative assumption rather than direct knowledge',
        'Because the Vedas never mention past lives, any belief in past karma contradicts scriptural authority',
        'Because past deeds evaporate instantly at death, present pain can only come from planetary alignment',
        'Because all Nigaṇṭhas secretly enjoyed luxurious meals at night, their pain was fraudulent',
      ],
      correctIndex: 0,
      correctExplanation:
        'In MN 101, the Buddha shows that the Nigaṇṭhas lack direct knowledge of five facts (whether they existed, what exact evil they did, how it was done, how much suffering is worn away, and how much remains)—therefore their painful self-mortification lacks verifiable causal grounding, unlike the Buddhist practice of observing present mental states abandon unwholesomeness.',
      teachingTakeaway: 'MN 101 contrasts unverifiable past-karma fatalism with empirically observable present mental cultivation (diṭṭhadhammika verification).',
      distractorAnalysis: {
        1: {
          trapName: 'Vedic authority fallacy',
          whyTempting: 'Early Vedas lack karma-rebirth.',
          refutation: 'The Buddha never relies on Vedic śruti to critique the Jains; he uses epistemic and phenomenological tests.',
        },
        2: {
          trapName: 'Materialist astrological hybrid',
          whyTempting: 'Rejects past-life karma.',
          refutation: 'The Buddha affirms that past kamma is *one* conditioning factor among others (cf. Sīvaka Sutta SN 36.21), rejecting only single-cause determinism.',
        },
        3: {
          trapName: 'Ad hominem invention',
          whyTempting: 'Polemical texts sometimes allege hypocrisy.',
          refutation: 'MN 101 respects that the Nigaṇṭhas genuinely endure intense pain; its critique is logical and soteriological, not an accusation of fraud.',
        },
      },
    },
    {
      id: 'q-01-031',
      number: 31,
      tier: 'Advanced',
      subfield: 'sramana-second-urbanization',
      topic: 'Assalāyana Sutta Critique of Vedic Varṇa',
      sourceAnchor: 'Assalāyana Sutta (MN 93); Vāseṭṭha Sutta (MN 98 / Sn 3.9)',
      stem: 'Which empirical counterexample does the Buddha cite in the Assalāyana Sutta (MN 93) to dismantle the Brahmin claim to universal, biologically innate superiority over other varṇas?',
      options: [
        'He quotes secret passages from the Atharvaveda proving all humans have golden souls',
        'He notes that in neighboring Yona and Kamboja only two social classes (masters and slaves) exist and are reversible, and that fire kindled by an outcaste’s sticks burns identically to fire kindled by a Brahmin’s',
        'He proves that Magadhan kings possessed divine royal blood superior to priestly lineage',
        'He argues that caste was invented by Makkhali Gosāla as part of his niyati doctrine',
      ],
      correctIndex: 1,
      correctExplanation:
        'In MN 93, the Buddha combines cross-cultural sociology (in Yona and Kamboja, masters can become slaves and vice versa), biological parity (human mothers of every caste conceive and nurse alike), and physical-moral tests (fire from an outcaste’s wood has the same heat and light as from a Brahmin’s) to refute caste essentialism.',
      teachingTakeaway: 'Early Buddhism dismantled Vedic varṇa essentialism using empirical observation, cross-cultural relativism, and moral-functional criteria.',
      distractorAnalysis: {
        0: {
          trapName: 'Scriptural dependence trap',
          whyTempting: 'Appealing to hidden Vedic verses.',
          refutation: 'The Buddha does not appeal to Atharvaveda authority; he uses observable biological and cultural counterexamples.',
        },
        2: {
          trapName: 'Kṣatriya supremacist misreading',
          whyTempting: 'Buddhist texts sometimes list khattiya before brāhmaṇa.',
          refutation: 'Even when prioritizing khattiya in conventional political lineage (DN 3), MN 93 and MN 98 declare moral conduct—not birth—defines nobility.',
        },
        3: {
          trapName: 'Ājīvika misattribution',
          whyTempting: 'Ājīvikas had a deterministic hierarchy.',
          refutation: 'Varṇa mythology originates in Puruṣa Sūkta (RV 10.90), never Makkhali Gosāla.',
        },
      },
    },
    {
      id: 'q-01-032',
      number: 32,
      tier: 'Advanced',
      subfield: 'upanisadic-atman-brahman',
      topic: 'Alagaddūpama Sutta Critique of Six View-Grounds',
      sourceAnchor: 'Alagaddūpama Sutta (MN 22)',
      stem: 'In MN 22 (Alagaddūpama Sutta), how does the Buddha directly target the Upaniṣadic thesis "this world is the Self; after death I shall be permanent, eternal, unchangeable"?',
      options: [
        'He admits the Upaniṣadic Self exists inside the heart-cavity (hṛdaya) but forbids monks from mentioning it',
        'He exposes it as a total fool’s teaching (kevalo paripūro bāladhammo): if one cannot pinpoint an eternal self anywhere inside or outside the five aggregates that does not entail sorrow and anxiety, clinging to "This I am" creates the very suffering one seeks to escape',
        'He claims the Upaniṣadic Self is true for Brahmins while anattā applies only to merchants and artisans',
        'He declares that Ātman and Anattā are identical verbal labels for nirvāṇa',
      ],
      correctIndex: 1,
      correctExplanation:
        'In MN 22.25–27, the Buddha quotes an unmistakably Upaniṣadic-sounding formula ("so loko so attā, so pecca bhavissāmi nicco dhuvo sassato") and explicitly condemns it as a "wholly and completely foolish doctrine" because no unchanging, sorrow-free self-doctrine (attavādupādāna) can be held without producing anguish.',
      teachingTakeaway: 'MN 22 offers the clearest canonical disproof of the claim that Buddhism silently endorsed Upaniṣadic Ātman.',
      distractorAnalysis: {
        0: {
          trapName: 'Perennialist crypto-Vedānta',
          whyTempting: 'Popular neo-Vedāntic writers claim the Buddha "merely stayed silent about the true Ātman."',
          refutation: 'MN 22 does not stay silent—it explicitly quotes the permanent-world-self thesis and calls it complete folly.',
        },
        2: {
          trapName: 'Relativized dharma',
          whyTempting: 'Upāya in late Mahāyāna adapts teachings.',
          refutation: 'Anattā is a universal mark of all dhammas (sabbe dhammā anattā), never restricted by social class.',
        },
        3: {
          trapName: 'Late syncretism error',
          whyTempting: 'Tathāgatagarbha texts later play with Mahātman metaphors.',
          refutation: 'Within the early Nikāya stratum (MN 22), attā-clinging and anattā are strictly incompatible.',
        },
      },
    },
    {
      id: 'q-01-033',
      number: 33,
      tier: 'Expert',
      subfield: 'brahmajala-sixty-two-views',
      topic: 'Phenomenological Root of All 62 Views',
      sourceAnchor: 'Brahmajāla Sutta (DN 1.3.32–74)',
      stem: 'At the climax of the Brahmajāla Sutta (DN 1), why does the Buddha refrain from refuting each of the sixty-two theories with sixty-two separate metaphysical counter-proofs, instead delivering a single structural refrain?',
      options: [
        'Because he agrees with Sañjaya Belaṭṭhiputta that human reason can never know anything at all',
        'Because he demonstrates that all sixty-two views—even mutually contradictory ones—arise conditionally from sensory contact (phassa) and feeling (vedanā), generating restless agitation of craving (paritassita-vipphandita) in those who do not know feeling’s arising, passing away, gratification, danger, and escape',
        'Because the sixty-two views were mathematically proven to be undecidable axioms by Magadhan logicians',
        'Because the sutta was truncated during the First Council at Rājagaha',
      ],
      correctIndex: 1,
      correctExplanation:
        'In DN 1.3.32–74, the Buddha shifts from first-order metaphysical combat to second-order phenomenological diagnosis: without contact (phassa) and feeling (vedanā), none of those sixty-two theorist-camps can exist; seeing feeling’s five aspects liberates the Tathāgata without clinging.',
      teachingTakeaway: 'This is the therapeutic genius of DN 1: expose the affective engine (phassa → vedanā → taṇhā → diṭṭhi) beneath speculative metaphysics rather than trading syllogisms forever.',
      distractorAnalysis: {
        0: {
          trapName: 'Agnostic conflation',
          whyTempting: 'Refraining from metaphysical battles looks like scepticism.',
          refutation: 'The Buddha declares unequivocally "this the Tathāgata knows" (tam tathāgato pajānāti)—claims of radical epistemic insight into phassa and vedanā.',
        },
        2: {
          trapName: 'Modern logic anachronism',
          whyTempting: 'Gödelian undecidability sounds intellectually glamorous.',
          refutation: 'The sutta’s argument is causal-phenomenological (vedanā-paccayā), not formal undecidability.',
        },
        3: {
          trapName: 'Textual corruption excuse',
          whyTempting: 'Ancient texts sometimes suffered redaction.',
          refutation: 'The structural refrain repeated across all 62 views is the deliberate literary and philosophical climax of DN 1.',
        },
      },
    },
    {
      id: 'q-01-034',
      number: 34,
      tier: 'Expert',
      subfield: 'six-teachers-samannaphala',
      topic: 'Cross-Textual Juxtaposition of the Six Teachers in DN 2 vs. MN 76',
      sourceAnchor: 'Sāmaññaphala Sutta (DN 2) & Sandaka Sutta (MN 76)',
      stem: 'How does Ānanda’s critique in the Sandaka Sutta (MN 76) systematically categorize the non-Buddhist teachers (corresponding closely to Ajita, Kassapa, Gosāla, and Pakudha) differently from King Ajātasattu’s narrative in DN 2?',
      options: [
        'MN 76 praises all four as valid preliminary stages toward stream-entry',
        'MN 76 groups them as four "anti-spiritual paths" (abrahmacariyavāsā)—annihilationism, non-actionism, non-causality/fatalism, and eternalist seven-body pluralism—each rendering the holy life meaningless, followed by four "unsatisfactory paths" (anassāsikāni) including omniscience claims and eel-wriggling',
        'MN 76 attributes all four doctrines exclusively to Brahmā-worshipping Vedic priests',
        'MN 76 replaces Nigaṇṭha Nātaputta with Yājñavalkya',
      ],
      correctIndex: 1,
      correctExplanation:
        'In MN 76, Ānanda draws a razor-sharp two-tier taxonomy: the first four doctrines (corresponding to Ajita, Pūraṇa, Gosāla, and Pakudha) are abrahmacariyavāsā (philosophies undercutting the very possibility of moral transformation), while four further schools—omniscience-claimants (Jains), traditionalists, pure rationalists, and eel-wrigglers (Sañjaya)—are anassāsikāni (unreliable/comfortless).',
      teachingTakeaway: 'Pairing DN 2 with MN 76 reveals how the early Saṅgha transformed historical rivals into a systematic philosophical typology.',
      distractorAnalysis: {
        0: {
          trapName: 'Inclusivist misreading',
          whyTempting: 'Some later texts treat rival paths as lower vehicles.',
          refutation: 'MN 76 explicitly judges the first four as making spiritual practice impossible (abrahmacariyavāsa).',
        },
        2: {
          trapName: 'Brāhmaṇa conflation',
          whyTempting: 'Traditionalists (anussavikā) appear in the second group of four.',
          refutation: 'Only one of the second group (scriptural traditionalists) aligns with Vedic revelation; the first four are śramaṇa doctrines.',
        },
        3: {
          trapName: 'Thinker swap',
          whyTempting: 'Yājñavalkya is famous in Upaniṣads.',
          refutation: 'Yājñavalkya is never named in the Pāli Nikāyas; the omniscience-claimants in MN 76 reflect the Jain kevalin ideal.',
        },
      },
    },
    {
      id: 'q-01-035',
      number: 35,
      tier: 'Expert',
      subfield: 'sramana-karma-epistemology',
      topic: 'Titthāyatana Sutta (AN 3.61) Threefold Causal Determinism Critique',
      sourceAnchor: 'Titthāyatana Sutta (AN 3.61)',
      stem: 'In the Titthāyatana Sutta (AN 3.61), why does the Buddha apply the exact same pragmatic-moral reductio against (1) past-karma determinism (pubbekatahetu), (2) divine-creator determinism (issaranimmānahetu), and (3) non-causality (ahetu-appaccaya)?',
      options: [
        'Because all three views equally make every action right or wrong purely by divine decree',
        'Because if present pleasure, pain, and agency are totally fixed by past karma, God’s will, or blind non-causality, then murderers, thieves, and liars act solely through those determinants—eliminating any rational basis for present moral effort (chanda) and restraint',
        'Because the Buddha rejected all causation whatsoever in favor of momentary miracles',
        'Because all three views were taught by the same single teacher under three pseudonyms',
      ],
      correctIndex: 1,
      correctExplanation:
        'AN 3.61 shows that whether one blames past karma exclusively, a supreme creator, or blind chance/fate, the practical ethical consequence is identical: moral initiative ("this ought to be done, this ought not to be done") collapses, leaving the practitioner helpless.',
      teachingTakeaway: 'Early Buddhist kamma is explicitly *non-deterministic*: past kamma conditions present experience, alongside current intentional agency (viriya) and non-karmic natural factors.',
      distractorAnalysis: {
        0: {
          trapName: 'Divine command reduction',
          whyTempting: 'Issaranimmānahetu is the second view.',
          refutation: 'Only one of the three views invokes God; the first and third do not.',
        },
        2: {
          trapName: 'Rejection of causality error',
          whyTempting: 'Attacking three causal theories sounds anti-causal.',
          refutation: 'Immediately after refuting these three closed determinisms, AN 3.61 teaches the Middle Way of open, multi-conditional dependent co-arising.',
        },
        3: {
          trapName: 'Conflation of schools',
          whyTempting: 'Early Buddhism criticizes all three together.',
          refutation: 'The three targets correspond to distinct rival worldviews: strict karmic determinism (Jain/popular), theism (Vedic/Brahmā), and non-causality/fatalism (Gosāla).',
        },
      },
    },
    {
      id: 'q-01-036',
      number: 36,
      tier: 'Expert',
      subfield: 'upanisadic-atman-brahman',
      topic: 'Bṛhadāraṇyaka 4.4.5 vs. Buddhist Saṅkhāra–Viññāṇa',
      sourceAnchor: 'Bṛhadāraṇyaka Upaniṣad 4.4.3–6; SN 12.15; MN 38',
      stem: 'When comparing Yājñavalkya’s rebirth simile of the caterpillar (tṛṇajalāyukā) in Bṛhadāraṇyaka 4.4.3 with the Buddhist critique of Sāti’s view in the Mahātaṇhāsaṅkhaya Sutta (MN 38), what exact distinction emerges?',
      options: [
        'Yājñavalkya insists nothing travels from body to body, whereas MN 38 insists an immortal consciousness-substance crosses over intact',
        'Yājñavalkya portrays a substantive self (ātman) drawing itself together like a caterpillar stepping from blade to blade, whereas MN 38 condemns the claim that "this same consciousness (viññāṇa) runs on and transmigrates without change," insisting consciousness arises strictly from conditions',
        'Both texts agree identically that viññāṇa is an eternal golden thread connecting lives',
        'Bṛhadāraṇyaka 4.4 denies rebirth entirely, while MN 38 affirms it',
      ],
      correctIndex: 1,
      correctExplanation:
        'In BṛhU 4.4.3, the self is likened to a caterpillar reaching for a new grass-blade before releasing the old, carrying karmic shape while remaining an enduring essence; in MN 38, the Buddha severely rebukes monk Sāti for claiming "this very same viññāṇa runs on unchanged," asserting that consciousness is always conditionally generated (like fire from wood, grass, or dung).',
      teachingTakeaway: 'MN 38 shows the Buddha patrolling his own Saṅgha against the infiltration of Upaniṣadic-style substance-consciousness.',
      distractorAnalysis: {
        0: {
          trapName: 'Exact textual inversion',
          whyTempting: 'Both texts discuss rebirth mechanics.',
          refutation: 'It is Yājñavalkya who has a persistent self migrating like a caterpillar, and the Buddha in MN 38 who rejects an unchanging migrating consciousness.',
        },
        2: {
          trapName: 'Syncretic harmonization',
          whyTempting: 'Rebirth continuity appears in both traditions.',
          refutation: 'MN 38 calls Sāti a "misguided man" (moghapurisa) precisely for holding the unchanging-transmigrator view.',
        },
        3: {
          trapName: 'Rebirth denial error',
          whyTempting: 'Later BṛhU 4.4.6 describes the liberated sage whose breaths do not depart.',
          refutation: 'BṛhU 4.4.3–5 vividly describes rebirth for the non-liberated person before verse 6 contrasts the liberated knower of Brahman.',
        },
      },
    },
    {
      id: 'q-01-037',
      number: 37,
      tier: 'Basic',
      subfield: 'vedic-yajna-rta',
      topic: 'Puruṣa Sūkta & Social Hierarchy',
      sourceAnchor: 'Ṛgveda 10.90; Aggañña Sutta (DN 27)',
      stem: 'Why do early Buddhist dialogues like the Aggañña Sutta (DN 27) satirize the Puruṣa Sūkta (Ṛgveda 10.90) myth of Brahmins emerging from Brahmā’s mouth?',
      options: [
        'To replace it with a divine revelation stating Buddhists emerged from Brahmā’s crown',
        'To counter Brahmin claims of divinely ordained ontological superiority by showing that all castes are born naturally from human mothers and that social roles arose historically through conventional division of labor and greed',
        'To endorse the Puruṣa Sūkta literally for householders while exempting monastics',
        'To prove that śūdras alone possess Buddha-nature',
      ],
      correctIndex: 1,
      correctExplanation:
        'In DN 27, the Buddha mocks Brahmin pride ("you are seen emerging from Brahmin women’s wombs, not Brahmā’s mouth!") and replaces cosmogonic caste essentialism with an evolutionary, conventional genealogy of property, kingship, and social stratification.',
      teachingTakeaway: 'DN 27 is a brilliant early Buddhist social-contract counter-myth to Vedic Puruṣa-varṇa ideology.',
      distractorAnalysis: {
        0: {
          trapName: 'Counter-myth literalism',
          whyTempting: 'DN 27 does say monks are "born from Dhamma’s mouth" (dhammaja).',
          refutation: 'That phrase in DN 27 is an ironic, purely metaphorical inversion of biological birth-claims, not a rival genetic myth.',
        },
        2: {
          trapName: 'Householder concession trap',
          whyTempting: 'Social roles continued in practice.',
          refutation: 'The Buddha explicitly rejects the ontological truth of the Puruṣa birth-myth for all people, not just monks.',
        },
        3: {
          trapName: 'Late Mahāyāna anachronism',
          whyTempting: 'Buddha-nature is egalitarian.',
          refutation: 'Buddha-nature (tathāgatagarbha) develops centuries later and applies to all sentient beings, not one caste.',
        },
      },
    },
    {
      id: 'q-01-038',
      number: 38,
      tier: 'Basic',
      subfield: 'upanisadic-atman-brahman',
      topic: 'Kaṭha Upaniṣad: Naciketas and Death',
      sourceAnchor: 'Kaṭha Upaniṣad 1.1–2',
      stem: 'In the Kaṭha Upaniṣad, what third boon does young Naciketas refuse to trade for wealth, long life, or heavenly pleasures when questioning Yama (Death)?',
      options: [
        'The secret mantra for defeating rival Magadhan kingdoms',
        'Knowledge of whether the Ātman persists or does not persist after a person’s death',
        'Immunity from the physical effects of old age on the gross body',
        'The exact mathematical length of Makkhali Gosāla’s 8,400,000 eons',
      ],
      correctIndex: 1,
      correctExplanation:
        'Naciketas asks Yama to resolve the great philosophical dispute of the age: "Some say it exists after death, others say it does not"—refusing all material bribes until Yama teaches the indestructible Ātman.',
      teachingTakeaway: 'Naciketas’ third boon proves that the post-mortem survival debate (eternalism vs. annihilationism) was already the burning existential crisis before the Buddha.',
      distractorAnalysis: {
        0: {
          trapName: 'Political distraction',
          whyTempting: 'Yama offers Naciketas kingdoms and sovereignty.',
          refutation: 'Sovereignty was one of Yama’s *temptations* that Naciketas heroically rejected.',
        },
        2: {
          trapName: 'Bodily immortality error',
          whyTempting: 'Yama offers centuries of life.',
          refutation: 'Naciketas specifically notes that physical longevity still ends in death and wants knowledge of what transcends death.',
        },
        3: {
          trapName: 'Ājīvika cross-contamination',
          whyTempting: 'Both concern post-mortem duration.',
          refutation: 'Kaṭha Upaniṣad has no mention of Makkhali Gosāla’s numerical cosmic cycles.',
        },
      },
    },
    {
      id: 'q-01-039',
      number: 39,
      tier: 'Intermediate',
      subfield: 'six-teachers-samannaphala',
      topic: 'Why Ajātasattu Visited the Six Teachers',
      sourceAnchor: 'Sāmaññaphala Sutta (DN 2.1–40)',
      stem: 'What personal crisis drives King Ajātasattu of Magadha in DN 2 to seek out the six teachers and finally the Buddha, asking for a "visible fruit of the contemplative life" (sandiṭṭhika sāmaññaphala)?',
      options: [
        'He suffered an incurable skin disease and sought a medical miracle',
        'Tormented by guilt and sleeplessness after murdering his father King Bimbisāra for the throne, he desperately wanted to know whether renunciation yields tangible, verifiable benefit in this very life',
        'He was preparing to convert Magadha to the Vedic horse sacrifice',
        'He had lost a debate to King Pasenadi of Kosala and wanted better rhetoric',
      ],
      correctIndex: 1,
      correctExplanation:
        'At the end of DN 2, Ajātasattu confesses his patricide of Bimbisāra; his haunting question about whether the contemplative life bears visible present fruit reveals his yearning for moral transformation and peace—which Kassapa, Gosāla, Ajita, Pakudha, and Sañjaya utterly fail to answer.',
      teachingTakeaway: 'The dramatic frame of DN 2 is not an idle survey of opinions: Ajātasattu’s patricide raises the stakes of whether ethics and mental transformation are real.',
      distractorAnalysis: {
        0: {
          trapName: 'Biographical mix-up',
          whyTempting: 'Jīvaka the physician introduces Ajātasattu to the Buddha in DN 2!',
          refutation: 'Jīvaka recommends the Buddha as a spiritual physician for Ajātasattu’s restless mind, not for a skin disease.',
        },
        2: {
          trapName: 'Vedic inversion',
          whyTempting: 'Ancient kings often performed Aśvamedha.',
          refutation: 'DN 2 opens on a serene full-moon night in Jīvaka’s mango grove, with Ajātasattu explicitly seeking out śramaṇa masters.',
        },
        3: {
          trapName: 'Debate-trophy error',
          whyTempting: 'Pasenadi and Ajātasattu did fight wars in the Nikāyas.',
          refutation: 'Ajātasattu’s motive in DN 2 is existential remorse and spiritual longing, confessed tearfully at the sutta’s end.',
        },
      },
    },
    {
      id: 'q-01-040',
      number: 40,
      tier: 'Intermediate',
      subfield: 'brahmajala-sixty-two-views',
      topic: 'Ekaccasassatavāda (Partial Eternalism) Subtypes',
      sourceAnchor: 'Brahmajāla Sutta (DN 1.2.1–15)',
      stem: 'In addition to Mahā Brahmā’s creator-delusion, which of the following is classified in DN 1 as one of the four forms of Partial Eternalism (ekaccasassatavāda)?',
      options: [
        'A speculative logician (takkī) who concludes that eye, ear, nose, tongue, and body are impermanent, whereas mind/consciousness (citta/mano/viññāṇa) is a permanent, eternal self',
        'An ascetic who asserts that nothing whatsoever exists after the cremation pyre',
        'A meditator who claims the cosmos is simultaneously finite in north–south and infinite in east–west directions',
        'A sceptic who refuses to state whether partially eternal things exist',
      ],
      correctIndex: 0,
      correctExplanation:
        'The fourth type of ekaccasassatavāda in DN 1.2.13–15 is a pure reasoner who concedes the impermanence of physical sense-organs while reifying mental consciousness (citta/mano/viññāṇa) as an eternal soul.',
      teachingTakeaway: 'Notice how acutely DN 1 anticipates dualistic mind-body eternalisms—treating even mind-only eternalism as a partial-eternalist trap.',
      distractorAnalysis: {
        1: {
          trapName: 'Ucchedavāda confusion',
          whyTempting: 'Appears in DN 1.',
          refutation: 'Total post-mortem extinction is ucchedavāda, not partial eternalism.',
        },
        2: {
          trapName: 'Antānantavāda confusion',
          whyTempting: 'Another 4-part category in the 18 past-views.',
          refutation: 'Finite/infinite spatial dimensions constitute the third subtype of antānantavāda.',
        },
        3: {
          trapName: 'Amarāvikkhepa confusion',
          whyTempting: 'Follows right after antānantavāda in DN 1.',
          refutation: 'Refusing all four positions is eel-wriggling, not partial eternalism.',
        },
      },
    },
    {
      id: 'q-01-041',
      number: 41,
      tier: 'Intermediate',
      subfield: 'samkhya-yoga-proto-dualism',
      topic: 'Sāṃkhya Separation of Puruṣa and Prakṛti',
      sourceAnchor: 'Kaṭha Upaniṣad 1.3; Śvetāśvatara 1 & 4; Mahābhārata Mokṣadharma',
      stem: 'In Sāṃkhya dualistic soteriology, how does liberation (kaivalya) take place if puruṣa (consciousness) is already eternally pure and uninvolved?',
      options: [
        'Puruṣa physically destroys prakṛti with ascetic heat until no matter remains in the universe',
        'Puruṣa absorbs itself into an all-creating Brahmā through animal sacrifice',
        'Through discriminative discernment (viveka-khyāti), buddhi recognizes that all activity, suffering, and change belong solely to prakṛti and never to the witnessing puruṣa, breaking their false misidentification',
        'Puruṣa splits into seven eternal atoms that float to the top of space',
      ],
      correctIndex: 2,
      correctExplanation:
        'Because puruṣa never literally gets bound or transformed, bondage is merely misidentification (aviveka) between witness-consciousness and buddhi/prakṛti; discriminating them cleanly leaves puruṣa isolated in kaivalya.',
      teachingTakeaway: 'Sāṃkhya’s liberation is epistemic-discriminative isolation (kaivalya), explaining why later Buddhist Yogācāra and Abhidharma felt compelled to critique non-acting puruṣa-dualism.',
      distractorAnalysis: {
        0: {
          trapName: 'Jain tapas projection',
          whyTempting: 'Both seek freedom from material entanglement.',
          refutation: 'Destroying karmic matter via heat belongs to Jainism; Sāṃkhya holds prakṛti is eternal and indestructible, merely withdrawing from the liberated puruṣa.',
        },
        1: {
          trapName: 'Vedic ritual confusion',
          whyTempting: 'Brahmin priests sought Brahmā’s world.',
          refutation: 'Sāṃkhya explicitly criticizes Vedic sacrifice as impure and temporary.',
        },
        3: {
          trapName: 'Pakudha–Jain hybrid',
          whyTempting: 'Jains say the liberated jīva rises to the cosmos’ summit (siddha-loka).',
          refutation: 'Seven eternal substances are Pakudha’s, and spatial ascent belongs to Jainism, not Sāṃkhya kaivalya.',
        },
      },
    },
    {
      id: 'q-01-042',
      number: 42,
      tier: 'Advanced',
      subfield: 'brahmajala-sixty-two-views',
      topic: 'Seven Strata of Annihilationism (Ucchedavāda)',
      sourceAnchor: 'Brahmajāla Sutta (DN 1.3.9–16)',
      stem: 'Why does the Brahmajāla Sutta enumerate *seven* distinct varieties of annihilationism (ucchedavāda) rather than only crude physical materialism?',
      options: [
        'Because each of the seven planetary gods taught a different materialist school',
        'Because annihilationists can identify the "self" with progressively subtler strata—gross four-element body, divine sensual self, mind-made self, or any of the four formless spheres (infinite space up to neither-perception-nor-non-perception)—and still assert that whichever subtle self they posit is utterly cut off at death',
        'Because Pakudha Kaccāyana’s seven substances can each be denied separately',
        'Because the Buddha adapted seven stages of Vedic altar construction',
      ],
      correctIndex: 1,
      correctExplanation:
        'In DN 1.3.9–16, the Buddha shows immense philosophical sophistication: you do not have to be a gross four-element materialist (like Ajita) to be an annihilationist; even a meditator positing a subtle mind-made or formless self who thinks "at body-breakup this subtle self is annihilated" falls into ucchedavāda.',
      teachingTakeaway: 'Ucchedavāda is defined structurally by "Posit Self X → Assert X ceases totally at death," across seven ascending levels of subtlety.',
      distractorAnalysis: {
        0: {
          trapName: 'Astrological invention',
          whyTempting: 'The number seven matches classical planets.',
          refutation: 'DN 1 makes no mention of planetary deities teaching materialism.',
        },
        2: {
          trapName: 'Numeric coincidence trap',
          whyTempting: 'Pakudha also has a sevenfold list.',
          refutation: 'Pakudha’s seven substances are eternalist; DN 1’s seven annihilationisms ascend through gross body, kāma-deva, rūpa-manomaya, and four arūpa levels.',
        },
        3: {
          trapName: 'Vedic altar trap',
          whyTempting: 'Śatapatha Brāhmaṇa has layered altar bricks.',
          refutation: 'The seven levels mirror Buddhist cosmology/jhāna strata (gross, divine, mind-made, and four formless realms), not altar layers.',
        },
      },
    },
    {
      id: 'q-01-043',
      number: 43,
      tier: 'Advanced',
      subfield: 'sramana-karma-epistemology',
      topic: 'Lokāyata Epistemology: Rejection of Anumāna',
      sourceAnchor: 'DN 23 (Pāyāsi Sutta); later Sarvadarśanasaṃgraha echoes',
      stem: 'In the Pāyāsi Sutta (DN 23), how does the materialist chieftain Pāyāsi attempt to disprove rebirth, and what methodological flaw does the monk Kumāra Kassapa expose?',
      options: [
        'Pāyāsi weighs dying criminals before and after death and seals them in jars to show no soul escapes; Kumāra Kassapa points out that invisibility to coarse sense-scales does not prove non-existence, just as subtle fire in wood or dreams cannot be weighed',
        'Pāyāsi quotes Upaniṣads to disprove rebirth; Kumāra Kassapa counters with the Puruṣa Sūkta',
        'Pāyāsi proves inference (anumāna) is superior to perception; Kumāra Kassapa defends pure sense-empiricism',
        'Pāyāsi tests meditative jhāna and fails; Kumāra Kassapa demonstrates levitation',
      ],
      correctIndex: 0,
      correctExplanation:
        'Pāyāsi’s macabre empirical "experiments" (weighing corpses, sealing dying prisoners in leather/earthen jars, demanding dead relatives return with news) assume anything real must register on gross physical scales; Kumāra Kassapa uses vivid parables (the sleeping man’s dreams, the blind man denying colors, hidden fire-sticks) to show the fallacy of reducing reality to coarse observation.',
      teachingTakeaway: 'DN 23 is our richest early Buddhist dialogue dismantling naive physicalist empiricism via reductio ad absurdum.',
      distractorAnalysis: {
        1: {
          trapName: 'Vedic text swap',
          whyTempting: 'Dialogue between skeptics and priests.',
          refutation: 'Pāyāsi relies on crude experimental empiricism, not Vedic or Upaniṣadic scripture.',
        },
        2: {
          trapName: 'Epistemological reversal',
          whyTempting: 'Inference vs. perception is the classic Cārvāka debate.',
          refutation: 'Materialists (Pāyāsi/Cārvāka) championed coarse sense-perception (pratyakṣa) and rejected non-perceptual inference, not the reverse.',
        },
        3: {
          trapName: 'Miracle-contest error',
          whyTempting: 'Other suttas feature iddhi contests.',
          refutation: 'Kumāra Kassapa persuades Pāyāsi strictly through incisive counter-analogies and logic.',
        },
      },
    },
    {
      id: 'q-01-044',
      number: 44,
      tier: 'Expert',
      subfield: 'upanisadic-atman-brahman',
      topic: 'Buddhist Adaptation of Upaniṣadic Nāmarūpa',
      sourceAnchor: 'Bṛhadāraṇyaka Upaniṣad 1.4.7; Chāndogya 6.3.2; Mahānidāna Sutta (DN 15)',
      stem: 'How does the early Buddhist dependent-origination link of nāmarūpa ("name-and-form") transform its pre-Buddhist Upaniṣadic usage?',
      options: [
        'Both traditions define nāmarūpa identically as the illusory veil hiding an eternal creator god Viṣṇu',
        'In the Upaniṣads, nāmarūpa is the differentiated manifestation of an underlying eternal Ātman–Brahman (like clay shapes); in the Nikāyas (e.g., DN 15), nāmarūpa and consciousness (viññāṇa) mutually condition one another like two leaning bundles of reeds with no underlying Ātman',
        'Upaniṣads restrict nāmarūpa to mental states, whereas Buddhism restricts it to physical stones and trees',
        'Buddhism drops "nāma" completely and retains only "rūpa"',
      ],
      correctIndex: 1,
      correctExplanation:
        'In BṛhU 1.4.7 and ChU 6.3.2, Brahman enters the universe to differentiate itself into name-and-form (nāmarūpa); early Buddhism takes over the compound nāmarūpa (psychic factors + physical body) and hooks it into reciprocal dependence with viññāṇa (DN 15, SN 12.67), eliminating any monistic substratum behind it.',
      teachingTakeaway: 'Tracing nāmarūpa from Chāndogya 6 to Mahānidāna (DN 15) shows how Buddhism repurposed Upaniṣadic vocabulary to express non-substantial mutual conditioning.',
      distractorAnalysis: {
        0: {
          trapName: 'Later sectarian Vaiṣṇava anachronism',
          whyTempting: 'Māyā/nāmarūpa is common in later Purāṇic Vedānta.',
          refutation: 'Neither early Upaniṣads nor early Nikāyas attribute nāmarūpa to Viṣṇu’s veil.',
        },
        2: {
          trapName: 'Definitional error',
          whyTempting: 'Rūpa does mean physical form.',
          refutation: 'In early Buddhism, nāma explicitly denotes mental factors (vedanā, saññā, cetanā, phassa, manasikāra) and rūpa denotes the four elements and derived materiality.',
        },
        3: {
          trapName: 'Factual omission error',
          whyTempting: 'Rūpa is the first skandha.',
          refutation: 'Nāmarūpa remains the fourth nidāna throughout the entire twelvefold formula.',
        },
      },
    },
    {
      id: 'q-01-045',
      number: 45,
      tier: 'Expert',
      subfield: 'six-teachers-samannaphala',
      topic: 'Anekāntavāda Seeds in Early Jainism vs. Buddhist Vibhajjavāda',
      sourceAnchor: 'Bhagavatī Sūtra; Sūtrakṛtāṅga; MN 99 (Subha Sutta)',
      stem: 'How does the early Jain method of qualified predication (syādvāda / "from a certain standpoint, it is...") differ structurally from the Buddha’s vibhajjavāda ("analytical distinction")?',
      options: [
        'Jain non-one-sidedness (anekāntavāda) asserts that a real substance (e.g., the jīva) genuinely possesses simultaneous permanent and changing facets depending on standpoint, whereas Buddhist vibhajjavāda rejects permanent substance altogether and distinguishes empirical/conventional vs. conditioned-process claims',
        'Jainism bans all affirmative claims, whereas Buddhism insists every question has a one-word yes/no answer',
        'Buddhist vibhajjavāda originated as a branch of Ajita Kesakambalī’s materialism',
        'Both traditions agree that an eternal self exists from the ultimate standpoint and does not exist from the conventional standpoint',
      ],
      correctIndex: 0,
      correctExplanation:
        'Early Jain logic resolves paradoxes (like whether the soul is eternal or changing) by treating reality as substantively multifaceted (eternal as substance/dravya, changing as modes/paryāya); Buddhist vibhajjavāda ("distinguishing by analysis") refuses blanket answers in order to separate conditioned mental/causal patterns without positing an eternal dravya.',
      teachingTakeaway: 'Both Jains and Buddhists reject dogmatic one-sided generalizations, yet Jains preserve an eternal substance-soul while Buddhists analyze everything into dependent processes.',
      distractorAnalysis: {
        1: {
          trapName: 'Reversal of vibhajjavāda',
          whyTempting: 'Simple labels feel clear.',
          refutation: 'In MN 99 and AN 4.42, the Buddha explicitly identifies himself as a vibhajjavādin—one who *refuses* blanket yes/no answers to complex questions.',
        },
        2: {
          trapName: 'Genealogical error',
          whyTempting: 'Both are non-Vedic.',
          refutation: 'Vibhajjavāda is the Buddha’s own analytical method, having nothing to do with Ajita’s materialism.',
        },
        3: {
          trapName: 'Substance projection',
          whyTempting: 'Sounds like a neat Two Truths formula.',
          refutation: 'Buddhism never grants an eternal self at the ultimate level—quite the opposite: "self" is merely conventional, while ultimate dhammas are selfless.',
        },
      },
    },
    {
      id: 'q-01-046',
      number: 46,
      tier: 'Basic',
      subfield: 'vedic-yajna-rta',
      topic: 'Dhammapada’s Redefinition of "Brāhmaṇa"',
      sourceAnchor: 'Dhammapada 393 (Brāhmaṇavagga); Vāseṭṭha Sutta (MN 98)',
      stem: 'What famous verse from the Dhammapada encapsulates the early Buddhist ethical redefinition of the Vedic title "Brāhmaṇa"?',
      options: [
        '"Only one who memorizes all three Vedas by heart and tends the sacred fire is a Brāhmaṇa"',
        '"Not by matted hair, nor by lineage, nor by birth is one a Brāhmaṇa; in whom there is truth and Dhamma, he is pure, he is a Brāhmaṇa"',
        '"Whoever renounces all moral restraint as illusory is the highest Brāhmaṇa"',
        '"Only one who pays priests to perform a hundred horse sacrifices attains Brahmā"',
      ],
      correctIndex: 1,
      correctExplanation:
        'Dhammapada 393 ("Na jaṭāhi na gottena na jaccā hoti brāhmaṇo / yamhi saccañ ca dhammo ca so sucī so ca brāhmaṇo") strips "Brāhmaṇa" of both ascetic hair-badges and hereditary birth, redefining it by inner truth and ethical purity.',
      teachingTakeaway: 'Notice the double critique: neither Brahmin lineage (jāti) nor external śramaṇa badges (jaṭā) make one spiritually noble.',
      distractorAnalysis: {
        0: {
          trapName: 'Orthodox Tevijja position',
          whyTempting: 'Matches traditional Brahmin training.',
          refutation: 'In DN 13 (Tevijja Sutta), the Buddha mocks memorizers of the three Vedas as a "line of blind men."',
        },
        2: {
          trapName: 'Kassapa antinomianism',
          whyTempting: 'Sounds radically transcendent.',
          refutation: 'Dhammapada 393 explicitly anchors nobility in truth (sacca) and Dhamma, never antinomianism.',
        },
        3: {
          trapName: 'Brāhmaṇa merit-buying',
          whyTempting: 'Common epic/ritual ideal.',
          refutation: 'Dhammapada 106–107 declares paying homage to a single awakened person far exceeds a hundred years of fire-sacrifice.',
        },
      },
    },
    {
      id: 'q-01-047',
      number: 47,
      tier: 'Intermediate',
      subfield: 'brahmajala-sixty-two-views',
      topic: 'Four Types of Amarāvikkhepa (Eel-Wriggling) in DN 1',
      sourceAnchor: 'Brahmajāla Sutta (DN 1.2.24–28)',
      stem: 'In the Brahmajāla Sutta (DN 1), what psychological motive drives the *first three* subtypes of eel-wriggling sceptics (amarāvikkhepikā), as distinguished from the fourth (attributed to Sañjaya’s dullness)?',
      options: [
        'Fear of committing falsehood (musāvāda-bhayā), fear of clinging/attachment (upādāna-bhayā), and fear of being cross-examined in debate by skilled thinkers (anuyoga-bhayā)',
        'Greed for royal patronage, ambition for military command, and love of Vedic poetry',
        'Fear of physical pain, fear of cold water, and fear of losing eyesight',
        'Desire to prove the existence of seven eternal substances',
      ],
      correctIndex: 0,
      correctExplanation:
        'DN 1.2.24–28 meticulously distinguishes four motives behind agnostic evasion: (1) fear of lying through ignorance, (2) fear that asserting a view breeds clinging/aversion, (3) fear of public humiliation in debate, and (4) sheer stupidity and dullness (manda-momuhattā, mirrored in Sañjaya’s caricature).',
      teachingTakeaway: 'Not all ancient Indian scepticism came from intellectual laziness—type 2 (fear of attachment to views) closely mirrors an intuitive ethical caution, though still trapped in evasion.',
      distractorAnalysis: {
        1: {
          trapName: 'Worldly motive invention',
          whyTempting: 'Debaters did seek royal favor.',
          refutation: 'DN 1 explicitly grounds types 1–3 in existential/epistemic fears (lying, clinging, interrogation), not military or poetic ambitions.',
        },
        2: {
          trapName: 'Ascetic comfort trap',
          whyTempting: 'Sceptics avoided extreme austerities.',
          refutation: 'The four causes in DN 1 are purely cognitive and ethical fears regarding speech and debate.',
        },
        3: {
          trapName: 'Pakudha conflation',
          whyTempting: 'Another of the six teachers.',
          refutation: 'Sceptics refuse to assert any substance doctrine at all.',
        },
      },
    },
    {
      id: 'q-01-048',
      number: 48,
      tier: 'Intermediate',
      subfield: 'sramana-second-urbanization',
      topic: 'Gaṇasaṅgha Republics & Saṅgha Governance',
      sourceAnchor: 'Mahāparinibbāna Sutta (DN 16.1–4); Vinaya Mahāvagga',
      stem: 'How did the political organization of non-monarchical oligarchic republics (gaṇasaṅghas) like the Vajjis and Śākyas influence the structure of early śramaṇa orders, especially the Buddhist Saṅgha?',
      options: [
        'They forbade monastic assemblies so only solitary hermits could wander',
        'They supplied the institutional template of consensus-oriented assembly debates (saṅgha), voting rules (salākā), quorum requirements, and collective rule without a hereditary monarch',
        'They enforced mandatory Vedic sacrifice for all republican citizens',
        'They gave the Buddha absolute royal veto power over every local community',
      ],
      correctIndex: 1,
      correctExplanation:
        'The very word "saṅgha" originally designated tribal-republican assemblies (gaṇasaṅgha); in DN 16, the Buddha explicitly models monastic harmony (meeting frequently, resolving disputes by consensus, honoring elders) on the seven "conditions of non-decline" (aparihāniya-dhammā) of the Vajjian confederacy.',
      teachingTakeaway: 'Monastic constitutionalism in the Vinaya is deeply indebted to the pre-imperial republican politics of Greater Magadha.',
      distractorAnalysis: {
        0: {
          trapName: 'Rhinoceros-horn generalization',
          whyTempting: 'Solitary wandering (khaggavisāṇa) was an early strand.',
          refutation: 'The Vajjis and Śākyas directly inspired organized communal assemblies (saṅghakamma), not bans on assembly.',
        },
        2: {
          trapName: 'Brahmanical projection',
          whyTempting: 'Later Smṛtis prescribe royal orthodoxy.',
          refutation: 'Gaṇasaṅghas of the eastern foothills were famously cool toward orthodox Kuru–Pañcāla Brahmanism.',
        },
        3: {
          trapName: 'Monarchical misreading',
          whyTempting: 'Students assume the founder acted like a pope or king.',
          refutation: 'In DN 16, the Buddha refuses to appoint a personal successor, insisting the Dhamma-Vinaya and collective Saṅgha govern by procedural law.',
        },
      },
    },
    {
      id: 'q-01-049',
      number: 49,
      tier: 'Expert',
      subfield: 'samkhya-yoga-proto-dualism',
      topic: 'Uddaka Rāmaputta vs. Rāma’s Attainment',
      sourceAnchor: 'Ariyapariyesanā Sutta (MN 26)',
      stem: 'According to a subtle detail in the Ariyapariyesanā Sutta (MN 26), what was the institutional and spiritual difference between Āḷāra Kālāma and Uddaka Rāmaputta regarding the doctrines they taught Gotama?',
      options: [
        'Āḷāra claimed to have directly realized his own teaching ("the sphere of nothingness"), whereas Uddaka presented the higher attainment ("neither-perception-nor-non-perception") as realized by his late father Rāma, placing Gotama as co-teacher once Gotama personally realized it',
        'Uddaka was a Jain naked ascetic, whereas Āḷāra was a Vedic fire-priest',
        'Āḷāra taught only female disciples, whereas Uddaka taught only kings',
        'Uddaka rejected meditation completely in favor of grammatical analysis',
      ],
      correctIndex: 0,
      correctExplanation:
        'A famously subtle detail in MN 26: Āḷāra Kālāma himself had directly realized ākiñcaññāyatana ("I dwell having realized this myself"); Uddaka Rāmaputta, by contrast, spoke in the third person of his deceased father/teacher Rāma ("Rāma used to say..."), and upon seeing Gotama directly realize Rāma’s state, Uddaka placed Gotama in the teacher’s seat over himself!',
      teachingTakeaway: 'This detail explains why the Buddha later refers specifically to "Rāma’s Dhamma" and treats direct personal realization—not pedigree—as decisive.',
      distractorAnalysis: {
        1: {
          trapName: 'Teacher identity scramble',
          whyTempting: 'Gotama met many ascetics.',
          refutation: 'Both Āḷāra and Uddaka taught progressive formless meditative absorptions, not Jainism or Vedic fire-ritual.',
        },
        2: {
          trapName: 'Demographic fabrication',
          whyTempting: 'Pure distractor.',
          refutation: 'MN 26 describes large male/ascetic followings (gaṇa) around both teachers without gender or royal exclusivity.',
        },
        3: {
          trapName: 'Paninian confusion',
          whyTempting: 'Grammar was a major śāstra.',
          refutation: 'Uddaka’s entire focus in MN 26 is the summit of formless concentration (nevasaññānāsaññāyatana).',
        },
      },
    },
    {
      id: 'q-01-050',
      number: 50,
      tier: 'Expert',
      subfield: 'brahmajala-sixty-two-views',
      topic: 'Thirty-Two Post-Mortem Self Views (Saññī, Asaññī, Nevasaññī)',
      sourceAnchor: 'Brahmajāla Sutta (DN 1.3.1–8)',
      stem: 'In DN 1’s 44 future-oriented views, the first 32 posit an indestructible post-mortem self that is either percipient (16 saññīvāda), non-percipient (8 asaññīvāda), or neither-percipient-nor-non-percipient (8 nevasaññīnāsaññīvāda). Why does the percipient list have 16 combinations while the other two each have only 8?',
      options: [
        'Because percipient theorists disagreed over whether the self survives for 8 or 16 eons',
        'Because in addition to the 4 form-status pairs (material, immaterial, both, neither) and 4 spatial-extent pairs (finite, infinite, both, neither) shared by all three camps (= 8 each), the percipient camp adds 4 modes of perception-unity/diversity and 4 grades of hedonic feeling (= +8, totaling 16)',
        'Because early copyists lost 8 varieties from the non-percipient and neither-nor sections',
        'Because 16 equals the number of Vedic gods while 8 equals the Noble Eightfold Path',
      ],
      correctIndex: 1,
      correctExplanation:
        'DN 1’s combinatorial symmetry is exact: every post-mortem survival camp splits along 4 material/immaterial predicates + 4 finite/infinite predicates (= 8); only the percipient (saññī) camp can further split by perception-types (ekattasaññī, nānattasaññī, parittasaññī, appamāṇasaññī = 4) and feeling-hedonics (ekantasukhī, ekantadukkhī, sukhadukkhī, adukkhamasukhī = 4), yielding 8 + 4 + 4 = 16!',
      teachingTakeaway: 'Mastering the 8 vs. 16 combinatorial grid turns the most intimidating section of DN 1 into pure crystalline logic.',
      distractorAnalysis: {
        0: {
          trapName: 'Duration guess',
          whyTempting: 'Numbers of eons appear in sassatavāda.',
          refutation: 'All three camps assume the self survives intact (arogo paraṃ maraṇā); they differ on predicate combinations, not eon-counts.',
        },
        2: {
          trapName: 'Scribal-loss assumption',
          whyTempting: 'Asymmetry often looks like manuscript damage.',
          refutation: 'A non-percipient self logically *cannot* have four kinds of perception or four kinds of hedonic feeling—the asymmetry is strictly logical, not accidental!',
        },
        3: {
          trapName: 'Arbitrary numerology',
          whyTempting: 'Eightfold Path is a familiar Buddhist 8.',
          refutation: 'The numbers 8 and 16 arise organically from multiplying the 4-fold tetralemmas across applicable vs. inapplicable faculties.',
        },
      },
    },
  ],
};

export default preBuddhistMatrixSuite;
