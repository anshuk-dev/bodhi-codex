import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-proto-chan-liru-to-east-mountain',
    title: 'Bodhidharma’s Two Entrances to Hongren’s East Mountain Community',
    subfield: 'proto-chan-east-mountain',
    arcSummary:
      'Traces how early sixth-century itinerant ascetics (*dhyāna* practitioners) evolved into settled East Mountain monastic contemplation centered on *shouxin* and *Vajracchedikā* non-abiding.',
    synthesisTakeaway:
      'Early Chan did not spring out of a vacuum as anti-monastic anarchy; it developed through disciplined mountain communities harmonizing *Laṅkāvatāra* mind-purity with *Diamond Sūtra* non-attachment.',
    linkedConceptIds: ['erru-sixing', 'bi-guan-wall-gazing', 'east-mountain-shouxin', 'lankavatara-to-diamond-shift'],
    steps: [
      {
        stepNumber: 1,
        label: 'Two Entrances and Four Practices',
        thinkerOrText: 'Bodhidharma / Tanlin (Erru sixing lun, 6th c.)',
        claim: 'Combines contemplative *biguan* ("wall-gazing" into shared true nature) with four patient karmic practices in everyday adversity.',
        transitionWhy: 'Provides the foundational bridge between unconditioned principle (*li*) and embodied ethical conduct (*xing*).',
      },
      {
        stepNumber: 2,
        label: 'Non-Choosing Faith in Mind',
        thinkerOrText: 'Sengcan (attr., Xinxin ming)',
        claim: 'Diagnoses all inner friction as *jianze* (dualistic preference) rather than external obstacle.',
        transitionWhy: 'Shifts contemplative emphasis from enduring karmic hardship to dissolving subject–object preference immediately.',
      },
      {
        stepNumber: 3,
        label: 'Daoxin & Hongren’s Settled East Mountain Sangha',
        thinkerOrText: 'Daoxin (Rudao anxin) & Hongren (Xiuxin yaolun, 7th c.)',
        claim: 'Institutionalizes *yixing sanmei* and *shouxin* ("guarding the original mind") in a permanent self-supporting Huangmei community.',
        transitionWhy: 'Large monastic enrollment demands accessible diagnostic practices—yet "guarding" mind risks reifying a dualistic watcher.',
      },
      {
        stepNumber: 4,
        label: 'Pivot to Diamond Sūtra Non-Abiding',
        thinkerOrText: 'Hongren → Huineng transition (Platform Sūtra)',
        claim: 'Incorporates *Vajracchedikā* ("give rise to a mind abiding nowhere") to dissolve residual attachment to "guarding" an inner object.',
        transitionWhy: 'Sets the stage for the explosive Northern–Southern debate over mirror-polishing vs. no-mirror.',
      },
    ],
  },
  {
    id: 'chain-hongzhou-dialectical-maturation',
    title: 'Hongzhou Maturation: Mazu → Baizhang → Huangbo → Zhaozhou',
    subfield: 'hongzhou-iconoclasm',
    arcSummary:
      'Follows three generations of Tang Hongzhou masters as they articulated, guarded ethically, philosophically refined, and distilled encounter pedagogy.',
    synthesisTakeaway:
      'Hongzhou iconoclasm balanced radical immediacy ("Mind is Buddha") with dialectical self-negation ("Neither mind nor Buddha"), ethical clarity (*bumei yinguo*), and everyday simplicity.',
    linkedConceptIds: ['hongzhou-ordinary-mind', 'mazu-feixin-feifo', 'baizhang-wild-fox', 'huangbo-one-mind-wuxin', 'zhaozhou-mu-cypress'],
    steps: [
      {
        stepNumber: 1,
        label: 'Mazu’s Affirmative Shock & Reversal',
        thinkerOrText: 'Mazu Daoyi (709–788)',
        claim: 'Proclaims *jixin jifo* ("Mind is Buddha") and *pingchangxin* ("ordinary mind"), then negates reification with *feixin feifo* ("neither mind nor Buddha").',
        transitionWhy: 'Leaves disciples needing clear institutional guardrails against antinomian drift.',
      },
      {
        stepNumber: 2,
        label: 'Baizhang’s Work Ethos & Moral Accountability',
        thinkerOrText: 'Baizhang Huaihai (720–814)',
        claim: 'Grounds daily bodily labor ("no work, no food") and corrects *buluo yinguo* ("exempt from karma") to *bumei yinguo* ("not blind to karma").',
        transitionWhy: 'Ensures Hongzhou immediacy upholds communal ethics rather than self-indulgence.',
      },
      {
        stepNumber: 3,
        label: 'Huangbo’s One Mind Epistemology',
        thinkerOrText: 'Huangbo Xiyun (d. 850, Chuanxin fayao)',
        claim: 'Clarifies that One Mind (*yixin*) is realized exclusively by *wuxin* ("ceasing conceptual projection"), never by seeking external Buddhas.',
        transitionWhy: 'Prepares both Linji’s explosive shouts and Zhaozhou’s disarmingly quiet everyday dialogues.',
      },
      {
        stepNumber: 4,
        label: 'Zhaozhou’s Everyday Encounter Condensation',
        thinkerOrText: 'Zhaozhou Congshen (778–897, Zhaozhou lu)',
        claim: 'Distills non-duality into terse everyday gestures ("wash your bowl," "cypress tree," "Wu!") that short-circuit conceptual speculation.',
        transitionWhy: 'Supplies the single most famous *huatou* ("Wu!") for Song-dynasty *kanhua* practice.',
      },
    ],
  },
  {
    id: 'chain-linji-vs-caodong-styles',
    title: 'Two Tang Architectural Styles: Linji’s Siliujian vs. Caodong’s Five Ranks',
    subfield: 'linji-caodong-polarity',
    arcSummary:
      'Compares the diverging rhetorical and pedagogical strategies of the Linji and Caodong traditions from late Tang encounter masters into later East Asian training.',
    synthesisTakeaway:
      'Linji smashes conceptual subject–object duality through live crisis, whereas Caodong harmonizes Absolute (*zheng*) and Relative (*pian*) through shifting perspectival poise—yet both converge on non-dual responsiveness.',
    linkedConceptIds: ['linji-true-person-no-rank', 'linji-siliujian-four-considerations', 'shitou-cantongqi', 'dongshan-five-ranks', 'baojing-sanmei-suchness'],
    steps: [
      {
        stepNumber: 1,
        label: 'Linji’s Sovereign Subjectivity at the Sense-Gates',
        thinkerOrText: 'Linji Yixuan (Linji lu)',
        claim: 'Points directly to the "True Person of No Rank" (*wuyi zhenren*) and strips external dependence ("kill the Buddha").',
        transitionWhy: 'Requires calibrated diagnostic moves so students do not reify subjectivity itself.',
      },
      {
        stepNumber: 2,
        label: 'Linji’s Four Shouts & Four Considerations',
        thinkerOrText: 'Linji Yixuan (Siliujian & Sihe)',
        claim: 'Deploys *siliujian* (snatching person, environment, both, or neither) and *sibinzhu* to shatter dualistic clinging on the spot.',
        transitionWhy: 'Contrasts sharply with Shitou–Dongshan’s gentle relational choreography.',
      },
      {
        stepNumber: 3,
        label: 'Shitou’s Harmony of Light and Darkness',
        thinkerOrText: 'Shitou Xiqian (Cantongqi)',
        claim: 'Establishes that differentiation ("light") and emptiness ("darkness") co-arise inseparably like steps in walking.',
        transitionWhy: 'Provides the philosophical foundation for Dongshan’s Five Ranks.',
      },
      {
        stepNumber: 4,
        label: 'Dongshan & Caoshan’s Five Ranks (Wuwei)',
        thinkerOrText: 'Dongshan Liangjie & Caoshan Benji (Baojing sanmei)',
        claim: 'Traces five perspectives of *zheng* (Lord/Absolute) and *pian* (Vassal/Relative) culminating in effortless integration (*jianzhong dao*).',
        transitionWhy: 'Inspires both Song Caodong *mozhao* and—ironically—Hakuin’s advanced Rinzai *kōan* curriculum.',
      },
    ],
  },
  {
    id: 'chain-song-kanhua-vs-mozhao-dialectic',
    title: 'The Song Contemplative Watershed: Dahui’s Kanhua vs. Hongzhi’s Mozhao',
    subfield: 'song-kanhua-mozhao',
    arcSummary:
      'Maps how the Song canonization of Tang dialogues split into two major contemplative methodologies—explosive *huatou* inquiry vs. panoramic silent illumination—whose tension shaped Korea and Japan.',
    synthesisTakeaway:
      'Dahui’s *kanhua* and Hongzhi’s *mozhao* are twin therapeutic corrections against opposite failures: *kanhua* fights tranquilized stupor, while *mozhao* fights frantic conceptual striving.',
    linkedConceptIds: ['song-yulu-gongan-anthologies', 'live-word-vs-dead-word', 'kanhua-huatou-great-doubt', 'mozhao-silent-illumination', 'dahui-xiechan-critique'],
    steps: [
      {
        stepNumber: 1,
        label: 'Literary Chan Crisis (Wenzi Chan)',
        thinkerOrText: 'Biyan lu (1125) & Literati Song Culture',
        claim: 'Masterpieces like *Blue Cliff Record* foster poetic admiration and memorized capping phrases instead of inner breakthrough.',
        transitionWhy: 'Prompts Dahui to burn *Biyan lu* blocks and seek a sharper, non-literary method.',
      },
      {
        stepNumber: 2,
        label: 'Dahui’s Huatou & Great Doubt',
        thinkerOrText: 'Dahui Zonggao (Dahui yulu)',
        claim: 'Condenses the kōan to a single non-conceptual *huatou* ("Wu!") that ignites Great Doubt (*dayiqing*) until awakening explodes.',
        transitionWhy: 'Attacks passive Caodong-leaning imitators as "heretical silent illumination" (*xiechan*).',
      },
      {
        stepNumber: 3,
        label: 'Hongzhi’s Luminous Silent Illumination',
        thinkerOrText: 'Hongzhi Zhengjue (Mozhao ming & Congrong lu)',
        claim: 'Defends serene non-discursive stillness (*mo*) united inseparably with vivid panoramic clarity (*zhao*), rejecting "dead-tree" dullness.',
        transitionWhy: 'Reveals that true Caodong practice is luminous presence, not blank stupor.',
      },
      {
        stepNumber: 4,
        label: 'Transregional Legacy in Korea & Japan',
        thinkerOrText: 'Chinul (Korea) & Dōgen / Hakuin (Japan)',
        claim: 'Chinul integrates Dahui’s *kanhua* into Korea’s *Seon* summit; Dōgen radicalizes *mozhao* into *shikantaza*, while Hakuin revives *kanhua* Great Doubt.',
        transitionWhy: 'Demonstrates that Song China’s twin poles remain the structural axis of East Asian Zen.',
      },
    ],
  },
  {
    id: 'chain-korean-seon-unification',
    title: 'From Gusan Seonmun Fragmentation to Chinul & Hyujŏng’s Korean Seon',
    subfield: 'korean-seon-chinul',
    arcSummary:
      'Traces how Korean Buddhism resolved the fierce medieval split between textual *Gyo* and meditative *Seon* into an enduring integrative curriculum.',
    synthesisTakeaway:
      'Korean *Seon* did not conquer *Gyo* by burning books; Chinul incorporated *Hwaeom* faith-vision inside *tono chŏmsu* while crowning *kanhwa hwadu* as the final conceptual razor.',
    linkedConceptIds: ['gusan-seonmun-gyo-conflict', 'chinul-tono-chomsu', 'chinul-hwaeom-seon-bridge', 'chinul-kanhwa-conversion', 'hyujeong-seon-gyo-synthesis'],
    steps: [
      {
        stepNumber: 1,
        label: 'Nine Mountains & Gyo Hostility',
        thinkerOrText: 'Gusan Seonmun vs. Goryeo Hwaeom/Beopsang',
        claim: 'Tang-imported *Seon* lineages and royal doctrinal academies clash over words vs. direct transmission.',
        transitionWhy: 'Uicheon’s *Cheontae* tries *Gyo*-led unity, yet *Seon* resists subordination.',
      },
      {
        stepNumber: 2,
        label: 'Suseon Reform & Tono Chŏmsu',
        thinkerOrText: 'Bojo Chinul (Susim-gyŏl, 1190–1205)',
        claim: 'Establishes *tono chŏmsu* (sudden *haeo* insight + gradual clearing of *sŭpki* via *chŏnghye ssangsu*).',
        transitionWhy: 'Still leaves doctrinal *Hwaeom* scholars suspicious of *Seon*’s scriptural grounding.',
      },
      {
        stepNumber: 3,
        label: 'Hwaeom–Seon Bridge & Kanhwa Shortcut',
        thinkerOrText: 'Chinul (Wŏndon sŏngbul-lon & Kanhwa gyŏrŭi-ron)',
        claim: 'Pairs Li Tongxuan’s sudden *Hwaeom* faith (*Wŏndon*) with Dahui’s *hwadu* to sever subtle *ŭiji* intellectualism (*chŭngo*).',
        transitionWhy: 'Creates Korea’s balanced Three Gates (*samjong mun*).',
      },
      {
        stepNumber: 4,
        label: 'Joseon Curricular Consolidation',
        thinkerOrText: 'Sŏsan Hyujŏng (Sŏn’ga kwigam, 1564)',
        claim: 'Codifies "Study *Gyo* (Buddha’s words) to clarify principles, then discard *Gyo* to enter *Seon* *hwadu* (Buddha’s mind)."',
        transitionWhy: 'Establishes the enduring Jogye monastic framework still practiced in Korea today.',
      },
    ],
  },
  {
    id: 'chain-japanese-zen-dogen-arc',
    title: 'Dōgen’s Philosophical Architecture: Tendai Doubt → Shushō-ittō → Uji & Busshō',
    subfield: 'japanese-zen-dogen',
    arcSummary:
      'Follows Dōgen’s intellectual journey from his teenage Mount Hiei aporia through Tiantong Rujing’s *shinjin datsuraku* into the ontological innovations of *Shōbōgenzō*.',
    synthesisTakeaway:
      'Every major concept in Dōgen—*shikantaza*, *genjōkōan*, *uji*, *busshō*, *kattō*—flows systematically from resolving the Tendai *hongaku* contradiction between innate awakening and practice.',
    linkedConceptIds: ['dogen-shusho-itto', 'dogen-shinjin-datsuraku-kattō', 'dogen-genjokoan', 'dogen-uji-being-time', 'dogen-bussho-shitsuu'],
    steps: [
      {
        stepNumber: 1,
        label: 'The Mount Hiei Hongaku Aporia',
        thinkerOrText: 'Young Dōgen in Tendai Japan (c. 1213–1217)',
        claim: 'Asks: "If both exoteric and esoteric teachings affirm innate original enlightenment (*hongaku*), why did all Buddhas leave home and strive in practice?"',
        transitionWhy: 'Drives Dōgen across the sea to Song China seeking authentic non-instrumental praxis.',
      },
      {
        stepNumber: 2,
        label: 'Shinjin Datsuraku & Shushō-ittō',
        thinkerOrText: 'Tiantong Rujing (1225) & Dōgen (Bendōwa, 1231)',
        claim: 'Awakens to "casting off body-mind" (*shinjin datsuraku*) and defines *shikantaza* as the non-dual unity of practice and verification (*shushō-ittō*).',
        transitionWhy: 'Demands an account of how everyday phenomena and time operate when means and end are identical.',
      },
      {
        stepNumber: 3,
        label: 'Genjōkōan & Uji (Presencing & Being-Time)',
        thinkerOrText: 'Shōbōgenzō "Genjōkōan" (1233) & "Uji" (1240)',
        claim: 'Demonstrates that forgetting the self lets myriad dharmas verify one’s life, and each moment (*jūhōi*) *is* complete Being-Time (*uji*).',
        transitionWhy: 'Prompts a final ontological overhaul of traditional Buddha-nature language.',
      },
      {
        stepNumber: 4,
        label: 'Shitsuu Busshō & Kattō',
        thinkerOrText: 'Shōbōgenzō "Busshō" (1241) & "Kattō" (1243)',
        claim: 'Re-reads Buddha-nature as "all impermanent existence *is* Buddha-nature" (*shitsuu*) and rehabilitates entangled words (*kattō*) as living transmission.',
        transitionWhy: 'Establishes Japan’s deepest philosophical Zen corpus, later central to Kyoto School dialogues.',
      },
    ],
  },
  {
    id: 'chain-tokugawa-zen-revival',
    title: 'Edo/Tokugawa Zen Polarities: Bankei’s Unborn vs. Hakuin’s Kōan System',
    subfield: 'japanese-zen-dogen',
    arcSummary:
      'Compares the two major Edo-period Rinzai responses to institutional stagnation and Pure Land syncretism—Bankei’s colloquial Unborn immediacy and Hakuin’s rigorous kōan-and-post-satori discipline.',
    synthesisTakeaway:
      'While Bankei’s "Unborn" echoed Tang Hongzhou’s effortless immediacy for ordinary villagers, Hakuin’s standardized *kōan* and *gogo no shugyō* curriculum won institutional longevity by preventing premature complacency.',
    linkedConceptIds: ['hongzhou-ordinary-mind', 'kanhua-huatou-great-doubt', 'hakuin-koan-taigi-gogo'],
    steps: [
      {
        stepNumber: 1,
        label: 'Edo Rinzai Stagnation & Nenbutsu-Zen',
        thinkerOrText: 'Early Tokugawa Zen Monasteries (17th c.)',
        claim: 'State parish registration (*danka*) turns many Zen temples into funerary bureaus blending *nenbutsu* chanting with lax discipline.',
        transitionWhy: 'Sparks sharp reform movements seeking genuine awakening.',
      },
      {
        stepNumber: 2,
        label: 'Bankei’s Vernacular Unborn (Fushō)',
        thinkerOrText: 'Bankei Yōtaku (1622–1693)',
        claim: 'Rejects obscure Chinese kōans and harsh ascetic forcing, pointing directly to the Unborn Buddha-Mind functioning clearly in everyday perception.',
        transitionWhy: 'Inspires thousands of laypeople, yet dies out institutionally for lack of a durable training structure.',
      },
      {
        stepNumber: 3,
        label: 'Hakuin’s One Hand & Great Doubt',
        thinkerOrText: 'Hakuin Ekaku (Orategama, 18th c.)',
        claim: 'Creates "What is the sound of one hand clapping?" to ignite Great Doubt (*taigi*), attacking both sleepy *zazen* and cheap *nenbutsu*-Zen.',
        transitionWhy: 'Insists that initial *kenshō* is only half the battle.',
      },
      {
        stepNumber: 4,
        label: 'Post-Satori Cultivation (Gogo no Shugyō)',
        thinkerOrText: 'Hakuin & Successors (Tōrei, Inzan, Takujū)',
        claim: 'Systematizes graded kōan tiers (including Dongshan’s Five Ranks) to refine *kenshō* into lifelong compassionate action.',
        transitionWhy: 'Forms the institutional curriculum of all modern Japanese Rinzai monasteries.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-shenhui-sudden-orthodoxy',
    title: 'Shenhui’s Argument Against Northern "Mirror-Wiping" Gradualism',
    subfield: 'platform-sutra-sudden-gradual',
    proponent: 'Heze Shenhui',
    sourceWork: 'Puti Damo nanzong ding shifei lun (732 CE Huatai Polemic)',
    premises: [
      '1. Northern Chan practices such as "freezing mind to enter concentration" (*ningxin ruding*) and "resting mind to view purity" (*zhuxin kanjing*) posit an active observer watching an internal pure object.',
      '2. Any method built on subject–object duality (*neng-kan* vs. *suo-kan*) belongs to conditioned, fabricated mental activity (*youwei*).',
      '3. Conditioned fabrication cannot bring forth unconditioned *prajñā* (*wuwei*); rather, direct non-conceptual recognition of innate *lingzhi* ("numinous awareness") is required.',
    ],
    bridgeRule:
      'A practice that structurally reinforces dualistic effort cannot erase duality; only sudden non-dual insight (*dunwu*) drops the dualistic frame immediately.',
    conclusion:
      'Therefore, Northern "gradual" mind-watching keeps practitioners bound in conditioned duality, whereas Southern *dunwu* realizes awakening instantaneously.',
    steelmanVersion:
      'Shenhui doesn’t oppose ethical discipline; he diagnoses a specific phenomenological trap—hyper-vigilant self-monitoring that keeps the ego alive as the "purifier."',
    classicObjection:
      'Northern Chan defenders (and later Zongmi/Kamalaśīla): Shenxiu’s *Guanxin lun* used "mirror-wiping" merely as a pedagogical metaphor for vigilance against greed, not as an ontological dualism, and sudden rhetoric without gradual remedies invites moral laxity.',
    counterReply:
      'Even as a metaphor, Shenhui replies, mirror-wiping misleads beginners into reifying enlightenment as a clean future prize rather than recognizing *lingzhi* here and now—a point Zongmi later balanced by retaining sudden *dunwu* while restoring *jianxiu* cultivation.',
    seminarDebateMove:
      'Ask the gradualist: "At what exact percentage of dust-removal does gradual wiping suddenly flip into non-dual Buddhahood?"',
    teachingAnalogy:
      'Trying to fall asleep by aggressively monitoring yourself to verify whether you’ve fallen asleep yet: the monitoring *itself* prevents the state you seek.',
  },
  {
    id: 'arg-zongmi-dunwu-jianxiu',
    title: 'Zongmi’s Synthesis Argument for Sudden Awakening + Gradual Cultivation',
    subfield: 'platform-sutra-sudden-gradual',
    proponent: 'Guifeng Zongmi',
    sourceWork: 'Chan yuan zhuquanji duxu (T2015)',
    premises: [
      '1. Because true Buddha-nature (*zhenxin* / *lingzhi*) is unconditioned and indivisible, recognizing it cannot be partial—awakening (*wu*) must be sudden (*dun*).',
      '2. However, deep-rooted karmic habits (*xíqì* / *vāsanā*) accumulated over countless lifetimes do not vanish instantly upon a single cognitive-experiential breakthrough.',
      '3. Relying exclusively on suddenness without subsequent cultivation leaves destructive habits intact (Hongzhou’s risk); relying exclusively on gradualism without sudden recognition mistakes artificial polishing for true nature (Northern risk).',
    ],
    bridgeRule:
      'Ontological recognition (*wu*) operates in an indivisible flash, whereas psychological–behavioral de-conditioning (*xiu*) operates across chronological time.',
    conclusion:
      'Therefore, the complete path must be *dunwu jianxiu*—Sudden Awakening followed by Gradual Cultivation.',
    steelmanVersion:
      'Zongmi rescues both schools’ valid insights: he grants Southern Chan full suddenness in insight and grants Northern/East Asian ethical tradition full seriousness in lifelong habit transformation.',
    classicObjection:
      'Radical Hongzhou / Dōgen objection: Splitting awakening (*wu*) from cultivation (*xiu*) reintroduces dualism—turning *jianxiu* back into an instrumental pursuit after an isolated "experience."',
    counterReply:
      'Zongmi (and Chinul after him) replies that post-awakening cultivation is *non-dual* cultivation (*wuxiu zhi xiu*): you cultivate *from* awakened insight rather than *toward* an unknown goal, melting remaining ice in the warmth of the already-seen sun.',
    seminarDebateMove:
      'Use the "sun and frost" distinction: seeing the sun rise is instantaneous (*dun*), yet melting morning frost across the whole valley unfolds over hours (*jian*).',
    teachingAnalogy:
      'Realizing instantly that smoking is poisoning you (*sudden awakening*), followed by months of gradually overcoming physical nicotine cravings (*gradual cultivation*).',
  },
  {
    id: 'arg-baizhang-bumei-causality',
    title: 'Baizhang’s Argument Against Antinomian Exemption (*Buluo* vs. *Bumei Yinguo*)',
    subfield: 'hongzhou-iconoclasm',
    proponent: 'Baizhang Huaihai',
    sourceWork: 'Wumenguan Case 2 (Baizhang’s Wild Fox)',
    premises: [
      '1. Claiming an awakened sage "does not fall into causality" (*buluo yinguo*) posits awakening as a transcendent escape hatch outside interdependent cause and effect (*pratītyasamutpāda*).',
      '2. Under Mahāyāna Madhyamaka, emptiness (*śūnyatā*) is identical with dependent origination (*pratītyasamutpāda*), not an exemption from it.',
      '3. Denying moral causality turns non-duality into spiritual arrogance and blinds the practitioner to the real consequences of actions.',
    ],
    bridgeRule:
      'Awakening never cancels *pratītyasamutpāda*; it reveals cause and effect transparently without egoic distortion.',
    conclusion:
      'Therefore, the authentic Chan position is *bumei yinguo* ("not blind/obscured to causality")—freely acting *within* moral causality, never claiming exemption from it.',
    steelmanVersion:
      'Even the strongest non-dual realization of emptiness deepens rather than dissolves ethical precision: seeing there is no isolated self makes the suffering of others *more* vivid, not less real.',
    classicObjection:
      'Radical emptiness objection (echoed in Wumen’s verse): Doesn’t *bumei yinguo* still sound like the sage is bound by karmic fate (*pāratantrya*) rather than liberated?',
    counterReply:
      'In *Shōbōgenzō* "Daishugyō," Dōgen explicitly resolves this: *buluo* and *bumei* are not fatalistic chains—to be "not blind to causality" is to own every causal act freely as Buddha-activity itself, whereas claiming *buluo* denies causality altogether.',
    seminarDebateMove:
      'Ask an antinomian speaker: "If awakening exempts you from causality, why did the Buddha still suffer a backache and carefully teach *śīla* until age eighty?"',
    teachingAnalogy:
      'A master tightrope walker does not become immune to gravity (*buluo*); rather, they have total, unclouded sensitivity to gravity (*bumei*).',
  },
  {
    id: 'arg-linji-siliujian-diagnostic',
    title: 'Linji’s Diagnostic Dialectic Against Symmetric Attachment (*Siliujian*)',
    subfield: 'linji-caodong-polarity',
    proponent: 'Linji Yixuan',
    sourceWork: 'Linji lu (T1985, §1)',
    premises: [
      '1. Conceptual delusion arises along two complementary poles: clinging to an autonomous inner seeker/subject (*ren*, person) or clinging to external objects/dharmas (*jing*, environment).',
      '2. Applying a fixed, unchanging verbal formula (e.g., always saying "Mind is Buddha" or always saying "Nothing exists") fails whenever the listener clings to the opposite pole.',
      '3. A master must diagnose which pole holds the student captive and strip away person (*duoren*), environment (*duojing*), both (*renjing juduo*), or neither (*renjing jubuduo*) accordingly.',
    ],
    bridgeRule:
      'Therapeutic language in Chan is strictly relational and asymmetrical: truth-speaking requires counteracting the exact imbalance present in the listener.',
    conclusion:
      'Therefore, Linji’s Four Considerations (*siliujian*) constitute a complete four-quadrant soteriological method rather than arbitrary iconoclasm.',
    steelmanVersion:
      'Linji formalizes *upāya* (skillful means) into an exact epistemological matrix covering all four possible combinations of subject–object clinging.',
    classicObjection:
      'Why add the fourth quadrant (*renjing jubuduo*, "snatching neither person nor environment") if the goal is dismantling subject–object duality?',
    counterReply:
      'Because *renjing juduo* (snatching both) still risks turning emptiness into a sterile void; the fourth quadrant restores free, unattached conventional functioning where both subject and world shine without delusion.',
    seminarDebateMove:
      'Point out that *siliujian* moves from one-sided cures (1 & 2) through absolute negation (3) to non-dual return (4)—mirroring *saṃsāra* negated and restored as *nirvāṇa*.',
    teachingAnalogy:
      'A physical therapist doesn’t always pull the arm left or always pull it right; treatment depends on which muscle is locked in spasm—and health means moving freely both ways.',
  },
  {
    id: 'arg-dongshan-pian-zheng',
    title: 'Dongshan’s Five Ranks Argument Against One-Sided Emptiness or Realism',
    subfield: 'linji-caodong-polarity',
    proponent: 'Dongshan Liangjie & Caoshan Benji',
    sourceWork: 'Dongshan yulu; Baojing sanmei',
    premises: [
      '1. Resting exclusively in *zheng* (the Straight/Absolute/Emptiness) collapses into quietistic indifference that ignores suffering particulars (*pian*).',
      '2. Immersing exclusively in *pian* (the Crooked/Relative/Particulars) traps consciousness in ordinary fragmented dualism.',
      '3. Realized wisdom requires traversing mutual perspectival shifts—seeing particulars emerge from emptiness (*zhengzhong pian*), seeing emptiness within particulars (*pianzhong zheng*), and acting spontaneously within both (*jianzhong dao*).',
    ],
    bridgeRule:
      'Absolute and Relative are not two spatial layers; they are inseparable dimensions of every concrete event, fully grasped only through dynamic reciprocal integration.',
    conclusion:
      'Therefore, Dongshan’s Five Ranks preserve non-duality without erasing either cosmic unity or empirical responsibility.',
    steelmanVersion:
      'Dongshan turns Nāgārjuna’s "Two Truths" and Huayan’s *li–shi wuai* into a five-phase lived contemplative phenomenology.',
    classicObjection:
      'Doesn’t labeling five "ranks" (*wuwei*) reintroduce gradualist hierarchy into sudden Chan?',
    counterReply:
      'Caodong commentators repeatedly clarify that *wuwei* are not sequential merit-badges where Rank 1 disappears at Rank 5; they are five facets of one jewel (*baojing*), rotated as pedagogical stances.',
    seminarDebateMove:
      'Compare Ranks 1–2 (*zhengzhong pian* / *pianzhong zheng*) directly to the *Heart Sūtra*’s "Emptiness is form; form is emptiness"—showing Rank 5 (*jianzhong dao*) lives both effortlessly.',
    teachingAnalogy:
      'White light (*zheng*) and the rainbow spectrum (*pian*): you don’t destroy the prism to get light, nor lose light inside colors.',
  },
  {
    id: 'arg-dahui-huatou-anti-literary',
    title: 'Dahui’s Argument for Kanhua Huatou Against Literary Chan (Wenzi Chan)',
    subfield: 'song-kanhua-mozhao',
    proponent: 'Dahui Zonggao',
    sourceWork: 'Dahui Pujue chanshi yulu (T1998A)',
    premises: [
      '1. Analyzing kōans as poetic or philosophical literature (*wenzi chan* / *huayi*) operates purely inside conceptual discrimination (*shiqing*), strengthening the ego’s analytical pride.',
      '2. Only when all familiar rational, scriptural, and poetic escape routes are blocked can habitual consciousness exhaust itself.',
      '3. Fixing unbroken attention on a single non-conceptual *huatou* ("Wu!") concentrates every scattered doubt into one Great Doubt (*dayiqing*), forcing a breakthrough beyond intellect.',
    ],
    bridgeRule:
      'What conceptual intellect creates, conceptual commentary cannot dismantle; only non-conceptual existential pressure (*dayiqing*) collapses the conceptual frame.',
    conclusion:
      'Therefore, practitioners must abandon literary *huayi* analysis and hold exclusively to the raw *huatou* in *kanhua* meditation.',
    steelmanVersion:
      'Dahui recognizes that high intellect is the hardest obstacle in Song literati culture—not because thinking is evil, but because cleverness mimics awakening while leaving ego intact.',
    classicObjection:
      'Caodong / Hongzhi critique: Doesn’t obsessing aggressively over a *huatou* to force an explosion turn meditation into tense striving and dualistic seeking (*qiuxin*)?',
    counterReply:
      'Dahui replies that for complacent or restless minds, using a sharp wedge ("Wu!") to drive out ten thousand scattered delusions is an indispensable *upāya*—and once the wooden wedge drops away, Great Doubt itself vanishes in effortless ease.',
    seminarDebateMove:
      'Ask: "Why did Dahui burn his *own master’s* *Blue Cliff Record*?" Only someone convinced that intellectual elegance had become a narcotic would take so drastic a step.',
    teachingAnalogy:
      'Using a thorn to dig out another thorn embedded in your skin—once the first thorn comes out, you throw away both thorns.',
  },
  {
    id: 'arg-hongzhi-mozhao-defense',
    title: 'Hongzhi’s Defense of Luminous Silent Illumination Against "Dead-Tree" Quietism',
    subfield: 'song-kanhua-mozhao',
    proponent: 'Hongzhi Zhengjue',
    sourceWork: 'Mozhao ming & Hongzhi chanshi guanglu (T2001)',
    premises: [
      '1. True *mo* ("silence") is not sensory numbness or suppression of awareness; it is the unfabricated stillness where conceptual grasping ceases.',
      '2. Because non-grasping awareness is inherently radiant (*zhao*), silence and panoramic illumination co-arise simultaneously without needing artificial *huatou* agitation.',
      '3. Only when meditation turns dull and forgetful—losing *zhao*—does sitting degrade into "dead-tree Chan" (*kumu*).',
    ],
    bridgeRule:
      'Non-dual clarity (*zhao*) does not need to be violently provoked by conceptual crisis when serene non-clinging (*mo*) allows innate luminosity to shine unimpeded.',
    conclusion:
      'Therefore, authentic *mozhao* is neither passive stupor nor escapism, but alert, non-dual presence capable of spontaneous compassionate response.',
    steelmanVersion:
      'Hongzhi upholds the classic Caodong trust in intrinsic Buddha-awareness (*zhao*) freed from aggressive ego-driven "seeking an explosion."',
    classicObjection:
      'Dahui’s counter-charge: Without a decisive awakening crisis (*wu*), ordinary practitioners subtly flatter their calm relaxation states as "silent illumination" while remaining fundamentally deluded.',
    counterReply:
      'Hongzhi’s sermons explicitly warn against "empty-headed emptiness" and "blankness inside a ghost cave," demanding penetrating *prajñā* discernment—showing that *both* methods guard against fake calm, merely using different entry gates.',
    seminarDebateMove:
      'Check if a student confuses *mo* with *drowsiness*: if *zhao* (vivid panoramic knowing of every sound, breath, and thought) is absent, Hongzhi himself disqualifies it.',
    teachingAnalogy:
      'You don’t need to throw rocks into a muddy bucket to make it clear (*kanhua* crisis); if you simply stop stirring it (*mo*), the silt settles and the moon reflects cleanly (*zhao*).',
  },
  {
    id: 'arg-chinul-kanhwa-hwadu',
    title: 'Chinul’s Argument Why Hwaeom–Tono Chŏmsu Needs Kanhwa to Sever Ŭiji',
    subfield: 'korean-seon-chinul',
    proponent: 'Bojo Chinul',
    sourceWork: 'Kanhwa gyŏrŭi-ron (Resolving Doubts About Observing the Hwadu)',
    premises: [
      '1. *Hwaeom* doctrine (via Li Tongxuan) and *tono chŏmsu* grant authentic *haeo* (understanding-awakening), proving one’s mind is already Buddha.',
      '2. Yet knowing doctrinally or conceptually that "my mind is Buddha" leaves intact a subtle cognitive subject–object attachment called *ŭiji* ("explanatory understanding").',
      '3. Investigating a non-conceptual *hwadu* ("live word," *hwalgu*) gives *ŭiji* zero conceptual footing, burning away explanatory clinging directly into direct *chŭngo* realization.',
    ],
    bridgeRule:
      'Doctrinal clarity cures ignorance of our potential (*haeo*), whereas *kanhwa*’s non-conceptual razor cures attachment to our own clarity (*ŭiji*).',
    conclusion:
      'Therefore, *kanhwa seon* does not contradict *Hwaeom* or *tono chŏmsu*; it serves as their crowning "shortcut gate" (*kyŏngjŏl mun*) for realizing *chŭngo*.',
    steelmanVersion:
      'Chinul produces a unified multi-aptitude soteriology: beginners build confidence via *Hwaeom* + *chŏnghye ssangsu*, while sharp practitioners cut through residual intellect via *hwadu*.',
    classicObjection:
      'If *hwadu* cuts off *ŭiji* faster, why didn’t Chinul tell everyone to skip *Hwaeom* and *tono chŏmsu* altogether?',
    counterReply:
      'Chinul explains in *Kanhwa gyŏrŭi-ron* that jumping blindly into *hwadu* without prior faith and understanding leaves lower-capacity students confused or trapped in dry frustration—just as Hyujŏng later kept *Gyo* as preparation before *Seon*.',
    seminarDebateMove:
      'Ask: "Why is Chinul’s *Kanhwa gyŏrŭi-ron* arguably the most balanced defense of *kōan* practice in East Asian history?" Because it validates *both* doctrinal understanding *and* its transcendence.',
    teachingAnalogy:
      'Scaffolding (*Hwaeom* / *haeo*) lets you climb safely up the cathedral wall; only once you reach the roof do you dismantle the scaffolding (*hwadu* severing *ŭiji*).',
  },
  {
    id: 'arg-dogen-bussho-anti-senika',
    title: 'Dōgen’s Argument Against Substantialist "Senika" Buddha-Nature in Busshō',
    subfield: 'japanese-zen-dogen',
    proponent: 'Eihei Dōgen',
    sourceWork: 'Shōbōgenzō, fascicle "Busshō" (1241)',
    premises: [
      '1. The "Senika heresy" (*senni gedō*, condemned in the *Mahāparinirvāṇa Sūtra* and *Platform Sūtra*) holds that an eternal, unchanging spiritual essence resides inside a perishable body and escapes intact at death.',
      '2. Reading "All sentient beings *have* Buddha-nature" as possessing an invariant hidden seed inside changing aggregates reproduces this exact Senika *ātman* dualism.',
      '3. Re-parsing *shitsuu* as "all-existence *is* Buddha-nature" (*shitsuu kore busshō*)—paired with "impermanence *is* Buddha-nature"—dissolves any eternal essence hiding behind phenomena.',
    ],
    bridgeRule:
      'If Buddha-nature were an unchanging substance *possessed* by impermanent beings, it would collapse into non-Buddhist eternalism (*senni gedō*); only by equating whole-being and impermanence with Buddha-nature does *anātman* remain intact.',
    conclusion:
      'Therefore, Buddha-nature is neither an internal possession nor an eternal soul, but the dynamic, impermanent totality of all existence (*shitsuu*).',
    steelmanVersion:
      'Dōgen anticipates the *Critical Buddhism* critique by 750 years: he preserves *Tathāgatagarbha* language while explicitly purging it of *ātman*-like *dhātuvāda* essentialism.',
    classicObjection:
      'If impermanent grass, trees, and ordinary deluded beings already *are* Buddha-nature (*shitsuu*), why doesn’t this erase the difference between delusion and awakening?',
    counterReply:
      'Dōgen pairs *shitsuu* ("all-being is Buddha-nature") immediately with *mu-busshō* ("no-Buddha-nature") and *gyōji* ("continuous practice"): Buddha-nature is not a static fact you can passively sit back on; it is *actualized* only through ongoing ethical-contemplative enactment (*shushō-ittō*).',
    seminarDebateMove:
      'Cite Dōgen’s three consecutive fascicles—*Bendōwa*, *Uji*, *Busshō*—as a single anti-essentialist triad against *ātman* and container-time.',
    teachingAnalogy:
      'A symphony does not "contain" an invisible eternal melody hiding behind the changing notes; the fleeting, impermanent notes *themselves* are the symphony.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'proto-sudden-gradual-diagnosis',
    title: 'Evaluating Sudden vs. Gradual Claims in Chan & Seon Texts',
    subfield: 'platform-sutra-sudden-gradual',
    purpose:
      'A diagnostic protocol to classify any Chan/Seon/Zen passage accurately without falling into Shenhui’s polemical caricature or modern pop-Zen clichés.',
    steps: [
      {
        phase: '1. Separate Rhetorical Polemic from Practice Reality',
        operation:
          'Check whether the text is an adversarial lineage manifesto (e.g., Shenhui’s 732 Huatai debate) or a contemplative manual (e.g., Shenxiu’s *Guanxin lun*, Zongmi’s *Chan Chart*).',
        edgeCaseFailure:
          'Taking Southern polemical jabs as literal proof that Northern Chan forbade sudden insight.',
      },
      {
        phase: '2. Identify the Level: Insight (Wu) vs. Habit-Clearing (Xiu)',
        operation:
          'Determine whether the author is speaking of recognizing non-dual True Mind (*dunwu* / *haeo*) or transforming residual emotional/karmic habits (*jianxiu* / *sŭpki* / *gogo no shugyō*).',
        edgeCaseFailure:
          'Assuming "sudden" means instant ethical perfection or "gradual" means assembling emptiness out of bricks.',
      },
      {
        phase: '3. Check the Non-Dual Bridge',
        operation:
          'Locate how the thinker prevents gradual effort from turning into instrumental seeking (Huineng’s *dinghui dengchi*, Chinul’s *tono chŏmsu*, Dōgen’s *shushō-ittō*).',
        edgeCaseFailure:
          'Collapsing Dōgen’s *shushō-ittō* into either "slow ladder gradualism" or "do-nothing complacency."',
      },
    ],
    workedCase: {
      scenario:
        'A student reads Dōgen’s *Fukan zazengi* ("Practice *zazen* tirelessly day and night") alongside Huineng’s "Suddenly see your original nature," and concludes Dōgen regressed back into Northern gradualism.',
      diagnosis:
        'Category error: Dōgen is NOT teaching gradual manufacture of a distant awakening (*shū* → future *shō*). Under *shushō-ittō*, tireless *zazen* IS the continuous enactment (*shō*) of awakening moment by moment, rejecting both gradualist delay and lazy quietism.',
    },
    applyInDebateOrTeaching:
      'Always ask in seminar: "Is the author talking about *how insight occurs* (*dun*), *how habits dissolve* (*jian*), or *how practice enacts non-duality* (*shushō-ittō*)?"',
  },
  {
    id: 'proto-linji-siliujian-protocol',
    title: 'Applying Linji’s Siliujian & Sibinzhu in Encounter Analysis',
    subfield: 'linji-caodong-polarity',
    purpose:
      'A step-by-step protocol for decoding seemingly baffling Tang encounter dialogues (*jiyuan wenda*) using Linji’s formal diagnostic categories.',
    steps: [
      {
        phase: '1. Diagnose the Questioner’s Pole (*Ren* vs. *Jing*)',
        operation:
          'Ask whether the monk’s question clings to an internal ego-seeker (*ren*: "How do *I* attain peace?") or to an external object/authority (*jing*: "What is the Buddha / why did Bodhidharma come?").',
        edgeCaseFailure:
          'Treating "What is Buddha?" as an academic theology question rather than a diagnosis of objective fixation.',
      },
      {
        phase: '2. Identify the Master’s Counter-Move',
        operation:
          'Determine which *siliujian* strike occurs: snatch *ren* (dislodge seeker), snatch *jing* (dismiss object as "dried shit-stick"), snatch both, or affirm concrete immediacy ("wash your bowl").',
        edgeCaseFailure:
          'Extracting a master’s situational reply as a universal metaphysical dogma (e.g., concluding dogs literally lack Buddha-nature from Zhaozhou’s "Wu").',
      },
      {
        phase: '3. Assess Authenticity via Sibinzhu (Guest vs. Host)',
        operation:
          'Test whether the dialogue ends in authentic Host-to-Host resonance or exposes the questioner as a conceptual Guest parroting borrowed Zen slogans (*bin kan bin*).',
        edgeCaseFailure:
          'Romanticizing verbal cleverness as awakening.',
      },
    ],
    workedCase: {
      scenario:
        'A monk asks Linji, "What is the True Person of No Rank?" Linji leaps down, grabs him, demands "Speak! Speak!", and when the monk hesitates, shoves him away saying, "True person of no rank—what a dried shit-stick!"',
      diagnosis:
        'Classic *duojing* / *renjing juduo* shift: the monk turned Linji’s living pointer ("True Person") into an external objectified concept (*jing*). By demanding immediate unmediated presence and then calling the concept a "shit-stick," Linji refuses to let the student hide behind words (*Guest* exposed).',
    },
    applyInDebateOrTeaching:
      'Decode any *Wumenguan* or *Biyan lu* case in class by naming (1) the student’s fixation, (2) the master’s *siliujian* move, and (3) why the opposite answer might be given to a different student.',
  },
  {
    id: 'proto-dogen-syntax-audit',
    title: 'Reading Dōgen’s Shōbōgenzō: Grammatical Reversal Audit',
    subfield: 'japanese-zen-dogen',
    purpose:
      'A hermeneutic protocol for interpreting Dōgen’s signature philosophical moves in *Shōbōgenzō*, where deliberate "creative misreadings" of classical Chinese sūtras dismantle substantialist ontology.',
    steps: [
      {
        phase: '1. Identify the Standard Classical Chinese Source',
        operation:
          'Locate the conventional reading of the Chinese line Dōgen quotes (e.g., *yiqie zhongsheng xiyou foxing* = "all sentient beings have Buddha-nature"; *youshi* = "sometimes / for the time being").',
        edgeCaseFailure:
          'Assuming Dōgen simply didn’t know classical Chinese grammar.',
      },
      {
        phase: '2. Trace Dōgen’s Syntactic Re-Parsing',
        operation:
          'Note how Dōgen converts verbs/adverbs into dynamic existential predicates (*xiyou* → *shitsuu* "whole-being"; *youshi* → *uji* "Being-Time"; *wusuode* → realization of non-attainment).',
        edgeCaseFailure:
          'Translating Dōgen back into standard dictionary glosses, erasing his entire philosophical breakthrough.',
      },
      {
        phase: '3. Verify the Anti-Substantialist Safeguard',
        operation:
          'Check how Dōgen pairs his positive identity (*shitsuu kore busshō*) with emptiness/impermanence (*mujō busshō*, *mu-busshō*) to prevent *ātman* essentialism.',
        edgeCaseFailure:
          'Misreading *shitsuu* as pantheistic static substance or *hongaku* complacency.',
      },
    ],
    workedCase: {
      scenario:
        'A translator renders Dōgen’s quote in *Busshō* simply as "All sentient beings have Buddha-nature" and adds a footnote claiming Dōgen agrees with standard *tathāgatagarbha* seed theory.',
      diagnosis:
        'Philological-philosophical failure: Dōgen explicitly criticizes the "possession" reading as risking the Senika soul heresy, deliberately re-parsing *xiyou* as *shitsuu* ("whole-being *is* Buddha-nature") and equating Buddha-nature with impermanence (*mujō*).',
    },
    applyInDebateOrTeaching:
      'Whenever quoting *Shōbōgenzō*, display the *conventional Chinese reading* right next to *Dōgen’s Japanese kanbun re-reading*: the delta between the two *is* Dōgen’s philosophy.',
  },
  {
    id: 'proto-chinul-three-gates-triage',
    title: 'Chinul’s Three Gates Curricular Triage (Chŏnghye / Hwaeom / Kanhwa)',
    subfield: 'korean-seon-chinul',
    purpose:
      'A practical map showing how Korean *Seon* routes practitioners of varying temperaments across Chinul’s Three Gates (*samjong mun*) without sectarianism.',
    steps: [
      {
        phase: '1. Assess Intellectual Skepticism vs. Emotional Restlessness',
        operation:
          'Determine whether the practitioner doubts that ordinary deluded beings possess Buddha-nature (needs *Hwaeom* faith-vision) or struggles with dullness/agitation in sitting (needs *chŏnghye ssangsu*).',
        edgeCaseFailure:
          'Handing a raw *hwadu* to someone with zero faith in innate Buddha-nature, triggering mere frustration.',
      },
      {
        phase: '2. Establish Tono Chŏmsu Balance',
        operation:
          'Ensure sudden understanding (*haeo*) is paired with ethical-meditative *chŏmsu* so *sŭpki* habits steadily dissolve.',
        edgeCaseFailure:
          'Declaring oneself finished after one inspiring insight (*haeo*) while anger and greed remain untouched.',
      },
      {
        phase: '3. Apply the Kanhwa Shortcut Against Ŭiji',
        operation:
          'When doctrinal clarity itself becomes a subtle intellectual refuge (*ŭiji*), transition to pure *hwalgu* *hwadu* inquiry to reach *chŭngo*.',
        edgeCaseFailure:
          'Turning the *hwadu* back into a doctrinal thesis (*sagu*).',
      },
    ],
    workedCase: {
      scenario:
        'A brilliant *Hwaeom* scholar understands *lishi wuai* interpenetration fluently, yet remains anxious, reactive, and proud of his philosophical mastery.',
      diagnosis:
        'Stuck at *haeo* + *ŭiji* attachment: doctrinal *Wŏndon sinhae* has done its work, and further sūtra study will only feed *sagu*. Triage prescribes Chinul’s Third Gate (*Kyŏngjŏl mun*): drop conceptual commentary (*kŏji*) and confront Zhaozhou’s *hwalgu* "Wu!" until *ŭiji* breaks into *chŭngo*.',
    },
    applyInDebateOrTeaching:
      'Show how Chinul refuses one-size-fits-all spirituality: doctrine, balanced meditation, and *hwadu* crisis each have a precise, non-competing diagnostic role.',
  },
  {
    id: 'proto-philological-myth-check',
    title: 'Historical–Philological Stratification Protocol for Chan/Zen Sources',
    subfield: 'proto-chan-east-mountain',
    purpose:
      'A historiographical audit separating early Dunhuang manuscripts and verified Tang strata from retrospective Song–Yuan hagiography and institutional myth.',
    steps: [
      {
        phase: '1. Date the Earliest Extant Witness',
        operation:
          'Check whether a saying or rule appears in 8th–9th c. Dunhuang MSS (*Erru sixing lun*, *Lengqie shizi ji*, *Platform Sūtra* S.5475) or first emerges in 10th–13th c. Song compilations (*Chuandeng lu*, *Biyan lu*, *Zongbao*).',
        edgeCaseFailure:
          'Citing a 1291 Yuan anecdote as verbatim 677 CE historical testimony.',
      },
      {
        phase: '2. Identify Polemical & Institutional Motives',
        operation:
          'Ask what faction stood to gain—Shenhui elevating Huineng in 732 CE, Song compilers projecting *Baizhang qinggui* monastic independence, or Dahui vs. Hongzhi competing for literati patronage.',
        edgeCaseFailure:
          'Reading lineage histories (*denglu*) as neutral modern journalism.',
      },
      {
        phase: '3. Distinguish Historical Accuracy from Philosophical Fruitfulness',
        operation:
          'Evaluate the philosophical rigor of a text (*e.g.,* *Xinxin ming* or *Biyan lu* Case 1) independently of whether its traditional attribution to Sengcan or Emperor Wu is historically literal.',
        edgeCaseFailure:
          'Throwing away a profound philosophical text merely because its attribution is pseudepigraphic.',
      },
    ],
    workedCase: {
      scenario:
        'A paper claims: "In 800 CE, Baizhang abolished the Indian Vinaya and wrote the *Chixiu Baizhang qinggui*, proving Tang Chan rejected all monastic rules."',
      diagnosis:
        'Double historical error: (1) *Chixiu Baizhang qinggui* was compiled by Dongyang Dehui in 1338 (Yuan dynasty), over 500 years after Baizhang; (2) Song–Yuan *qinggui* codes actually preserved Vinaya ordination alongside elaborate daily Chan liturgy rather than abolishing monastic discipline.',
    },
    applyInDebateOrTeaching:
      'Adopt John McRae’s twin methodological rules: respect historical stratification *and* read traditional Chan myths for the real philosophical truths they dramatize.',
  },
];

export const addedWisdom: string[] = [
  'Bodhidharma’s *Erru sixing lun* already defeats two myths at once: early Chan trusted scriptural principle (*liru*) and demanded four ethical karmic practices (*xingru*).',
  'Sengcan’s *Xinxin ming* locates the root of suffering not in external events, but in *jianze*—our compulsive picking and choosing.',
  'The shift from the *Laṅkāvatāra* to the *Diamond Sūtra* armed Chan with *wuzhu* ("non-abiding") so innate Buddha-nature would never harden into a static idol.',
  'Historical Shenxiu (*Guanxin lun*) was a subtle allegorist of interior contemplation, not the simplistic strawman created by Shenhui’s 732 CE polemic.',
  'Dunhuang S.5475 reminds us that the *Platform Sūtra* is a living, stratified text: *foxing chang qingjing* preceded the later dominance of *benlai wu yiwu*.',
  'Huineng’s *dinghui dengchi* proves calm and wisdom are one lamp and its light—never two rooms entered in sequence.',
  'Guifeng Zongmi’s *dunwu jianxiu* prevented Tang Chan from dissolving into anti-ethical arrogance by honoring *lingzhi* alongside gradual habit clearing.',
  'Mazu’s *pingchangxin* ("ordinary mind") means freedom from artificial contrivance and grasping—not permission for unexamined egoic habit.',
  'Baizhang’s Wild Fox kōan turns on one syllable: *buluo yinguo* (exempt from karma) condemns you; *bumei yinguo* (unobscured toward karma) frees you.',
  'Huangbo’s *wuxin* ("no-mind") is *wangyuan*—stopping transactional conceptual projection—never sitting numb like wood or stone.',
  'Zhaozhou answered "Does a dog have Buddha-nature?" with both *Wu* and *You*—proving encounter dialogues are live medicines, not doctrinal trivia.',
  'Yunmen’s "dried shit-stick" is *jieduan zhongliu*—a surgical strike severing sacred-vs.-profane conceptual idols in one blow.',
  'Linji’s *siliujian* proves his shouts and slaps followed a strict four-quadrant logic matching subject (*ren*) and object (*jing*) clinging.',
  'Shitou’s *Cantongqi* and Dongshan’s Five Ranks turn *Heart Sūtra* and Huayan interpenetration into a dance of *zheng* (Straight) and *pian* (Crooked).',
  'Dahui burned his own teacher’s *Blue Cliff Record* blocks because students turned living *huatou* fire into dead *wenzi chan* parlor tricks.',
  'Hongzhi’s *Mozhao* pairs stillness (*mo*) with luminous panoramic clarity (*zhao*)—explicitly rejecting dull "dead-tree" quietism.',
  'Chinul’s *Wŏndon sŏngbul-lon* bridged Korea’s *Gyo–Seon* war by selecting Li Tongxuan’s *Hwaeom*, where first-faith mind is already Immovable Wisdom.',
  'Dōgen’s *Busshō* (*shitsuu*) and *Uji* (Being-Time) leave no hiding place for an eternalist soul: impermanent whole-being itself is Buddha-nature.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'ts-proto-chan-wall-gazing',
    topic: 'Bodhidharma’s Erru Sixing Lun & Biguan ("Wall-Gazing")',
    subfield: 'proto-chan-east-mountain',
    noviceExplanation:
      'Think of Bodhidharma’s earliest authentic text not as a wild tale about staring at a stone wall for nine years, but as a balanced two-part manual: inner steadiness ("a mind like an upright wall," *liru*) paired with four everyday ethical practices (*xingru*) like meeting frustration without bitterness.',
    expertDefense:
      'Analyzing Tanlin’s preface and Dunhuang MS P.3018 demonstrates that proto-Chan merged *Laṅkāvatāra*-informed *tathāgatagarbha* faith (*yi zhenxing*) with disciplined karmic endurance (*baoyuan*, *suiyuan*, *wusuoqiu*, *chengfa*), pre-dating later Song antinomian legends and demonstrating rigorous continuity with mainstream Mahāyāna.',
    socraticSequence: [
      'If Bodhidharma supposedly rejected all scriptures and ethics, why does the earliest text attributed to him explicitly mention "relying on the teaching" (*jiejiao*) and four moral practices?',
      'In *biguan* ("wall-gazing"), is the wall outside your eyes or a metaphor for how the mind relates to passing sensations?',
      'How does the *Vajracchedikā* (*Diamond Sūtra*) later correct the risk of turning Hongren’s *shouxin* ("guarding the mind") into dualistic self-monitoring?',
    ],
    memorableAnalogy:
      'An ocean buoy rooted calmly in deep water (*liru* wall-mind) while riding four kinds of surface waves without capsizing (*xingru* four practices).',
    commonAudienceTrap:
      'Assuming Bodhidharma was a literalist cave-starer who burned all Buddhist texts and despised morality.',
  },
  {
    id: 'ts-platform-sutra-mirror',
    topic: 'Shenxiu vs. Huineng, Wunian & Dunhuang Stratification',
    subfield: 'platform-sutra-sudden-gradual',
    noviceExplanation:
      'Shenxiu’s verse says mind is a bright mirror you must keep wiping clean of dust; Huineng’s verse replies that if Buddha-nature has no solid form in the first place, there’s no mirror-stand for dust to stick to—so stop polishing an imaginary ego and live in *wunian* (unclinging awareness).',
    expertDefense:
      'While Huineng’s *Platform Sūtra* brilliantly subverts gradualist subject–object dualism via *wunian*, *wuxiang*, *wuzhu*, and *dinghui dengchi*, Dunhuang philology (S.5475, *Lengqie shizi ji*, *Guanxin lun*) reveals that historical Northern Chan taught sophisticated interior suddenness too—and that the sharp North/Gradual vs. South/Sudden binary was largely forged by Shenhui’s 732 CE Huatai polemic.',
    socraticSequence: [
      'Why does Huineng insist *wunian* ("no-thought") does NOT mean stopping all thoughts like a lump of stone?',
      'If *ding* (concentration) and *hui* (wisdom) are like a lamp and its light, what happens when a meditator tries to cultivate *ding* first and *hui* years later?',
      'What changes in our picture of Tang history when we discover Dunhuang S.5475 reads *foxing chang qingjing* alongside *benlai wu yiwu*?',
    ],
    memorableAnalogy:
      'Wiping dust off a mirror keeps "you the wiper" separate from "your mind the mirror"; Huineng realizes the mirror was open sky all along.',
    commonAudienceTrap:
      'Believing *wunian* means blank mindlessness, or believing Northern Chan’s Shenxiu was a spiritually ignorant foil.',
  },
  {
    id: 'ts-hongzhou-medicine-poison',
    topic: 'Mazu’s Reversals, Huangbo’s Wuxin & Baizhang’s Wild Fox',
    subfield: 'hongzhou-iconoclasm',
    noviceExplanation:
      'Mazu says "This very mind is Buddha" so you stop chasing a distant god in the sky. The second you turn "my mind" into a trophy, he says "Neither mind nor Buddha!" Meanwhile, Baizhang’s Wild Fox kōan warns that awakening never exempts you from karma (*bumei yinguo*).',
    expertDefense:
      'Hongzhou iconoclasm operates by contextual *upāya* rather than static ontology: Huangbo’s *yixin* and *wuxin* (*wangyuan*) dissolve conceptual projection without sinking into "wood and stone" stupor, Baizhang anchors daily work and causal lucidity (*bumei yinguo*), and Zhaozhou’s twin "Wu/You" replies expose encounter dialogue as situational therapy.',
    socraticSequence: [
      'If Mazu taught both "Mind is Buddha" and "Neither mind nor Buddha," did he contradict himself or cure two opposite illnesses?',
      'Why did changing *buluo* ("not falling into causality") to *bumei* ("not blind to causality") liberate the Wild Fox?',
      'In Zhaozhou’s "cypress tree in the courtyard," how does pointing at an ordinary tree answer a deep question about Bodhidharma?',
    ],
    memorableAnalogy:
      'Giving yellow leaves to stop a baby crying for gold, then tossing the leaves aside once the crying stops.',
    commonAudienceTrap:
      'Taking "Ordinary mind is the Way" as moral laziness or assuming Tang encounter stories are pure anti-rational absurdity.',
  },
  {
    id: 'ts-linji-caodong-polarity',
    topic: 'Linji’s Siliujian vs. Dongshan’s Five Ranks',
    subfield: 'linji-caodong-polarity',
    noviceExplanation:
      'Linji uses shock—shouts, "True Person of No Rank," "kill the Buddha"—to smash whatever mental crutch you lean on right now. Dongshan uses gentle poetry—snow in a silver bowl, Lord and Vassal—to weave emptiness and everyday details into seamless harmony.',
    expertDefense:
      'Far from sheer chaos vs. scholasticism, Linji’s *siliujian* and *sibinzhu* constitute an explicit four-quadrant epistemic therapy targeting subjective (*ren*) and objective (*jing*) clinging, while Shitou’s *Cantongqi* and Dongshan/Caoshan’s *Wuwei* Five Ranks operationalize Huayan *li–shi* interpenetration across five shifting perspectives culminating in *jianzhong dao*.',
    socraticSequence: [
      'Why does Linji say "True Person of No Rank" one second and call it a "dried shit-stick" the very next second?',
      'In *siliujian*, why isn’t "snatching both person and environment" (*renjing juduo*) the final fourth step?',
      'How do Rank 1 (*zhengzhong pian*) and Rank 2 (*pianzhong zheng*) echo "Emptiness is form" and "Form is emptiness"?',
    ],
    memorableAnalogy:
      'A master surgeon cutting cleanly through a knot (*Linji*) vs. a master weaver blending warp and woof into seamless silk (*Dongshan*).',
    commonAudienceTrap:
      'Reducing Linji to random violence/shouting and reducing Dongshan’s Five Ranks to five merit badges.',
  },
  {
    id: 'ts-kanhua-vs-mozhao',
    topic: 'Song Kanhua Great Doubt vs. Mozhao Silent Illumination',
    subfield: 'song-kanhua-mozhao',
    noviceExplanation:
      'In the Song dynasty, two great Zen methods emerged: Dahui gave busy people a single razor-sharp word (*huatou* like "Wu!") to build Great Doubt until the ego cracks open; Hongzhi taught *silent illumination*—sitting in stillness (*mo*) so wide-awake clarity (*zhao*) shines effortlessly.',
    expertDefense:
      'Both Dahui’s *kanhua* and Hongzhi’s *mozhao* responded to Song *wenzi chan* (literary kōan aestheticism) and quietistic sloth (*kumu chanjia*). Dahui isolated the pre-conceptual *huatou* against *huayi* commentary and targeted *xiechan* ("heretical silent illumination"), yet Hongzhi’s *Mozhao ming* explicitly pairs *mo* with luminous *zhao*, and their personal friendship proves the dispute targeted degraded quietism rather than Hongzhi’s own realization.',
    socraticSequence: [
      'What makes Zhaozhou’s "Wu" a *live word* (*huoju*) in meditation yet a *dead word* (*siju*) in an essay analyzing canine Buddha-nature?',
      'Why did Dahui burn the printing blocks of his own master Yuanwu’s *Blue Cliff Record*?',
      'What keeps Hongzhi’s *mozhao* ("silent illumination") from collapsing into the dull stupor Dahui attacked?',
    ],
    memorableAnalogy:
      'Using a hot iron wedge (*kanhua*) to blast open frozen ice vs. letting stillness (*mo*) mirror the sun’s own brightness (*zhao*) until ice dissolves.',
    commonAudienceTrap:
      'Assuming Hongzhi actually taught dull blankness because Dahui attacked "silent illumination," or thinking Great Doubt is cynical skepticism.',
  },
  {
    id: 'ts-korean-seon-chinul',
    topic: 'Chinul’s Tono Chŏmsu, Hwaeom Bridge & Kanhwa Shortcut',
    subfield: 'korean-seon-chinul',
    noviceExplanation:
      'Korean master Chinul ended a centuries-old fight between book-scholars (*Gyo*) and meditators (*Seon*) by showing how all three pieces fit: first have a sudden glimpse that your mind is inherently Buddha (*tono*), then gradually clean up old habits (*chŏmsu*), and finally use a *hwadu* to drop even subtle intellectual pride.',
    expertDefense:
      'Integrating Zongmi’s *dunwu jianxiu* (*Susim-gyŏl*), Huineng’s *dinghui dengchi* (*chŏnghye ssangsu*), Li Tongxuan’s *Hwaeom* immediacy (*Wŏndon sŏngbul-lon*), and Dahui’s *kanhwa* (*Kanhwa gyŏrŭi-ron*), Chinul erected the Three Gates (*samjong mun*) explaining precisely how *haeo* (understanding-awakening) matures past *ŭiji* into habit-free *chŭngo* (realization-awakening)—laying the bedrock for Hyujŏng and modern Jogye *Seon*.',
    socraticSequence: [
      'Why didn’t Chinul pick Fazang’s orthodox Huayan instead of lay scholar Li Tongxuan’s *Hwaeom* commentary?',
      'If *tono* already sees True Mind suddenly, why does Chinul still insist on gradual *chŏmsu* clearing of *sŭpki*?',
      'What residual obstacle (*ŭiji*) can *kanhwa hwadu* cut through that *tono chŏmsu* + *Hwaeom* faith still leaves subtle?',
    ],
    memorableAnalogy:
      'An infant prince is born fully royal (*tono* / *haeo*), yet needs years of discipline (*chŏmsu*) and decisive testing (*hwadu*) to govern effortlessly (*chŭngo*).',
    commonAudienceTrap:
      'Confusing Chinul’s *tono chŏmsu* with pure sudden-sudden (*tono tonsu*) or assuming Korean *Seon* simply copied Tang Chan without original philosophy.',
  },
  {
    id: 'ts-japanese-zen-dogen-hakuin',
    topic: 'Dōgen’s Genjōkōan, Uji, Busshō & Hakuin’s Rinzai Revival',
    subfield: 'japanese-zen-dogen',
    noviceExplanation:
      'Dōgen solved his deepest question—"If we’re already Buddha, why meditate?"—by showing that sitting (*shikantaza*) isn’t a ladder to earn awakening later; sitting *is* awakening happening right now (*shushō-ittō*), where all of time (*uji*) and all existence (*shitsuu*) *are* Buddha-nature. Later, Hakuin rebuilt Rinzai with "One Hand Clapping" and strict post-satori training.',
    expertDefense:
      'In *Shōbōgenzō*, Dōgen executes systematic grammatical-ontological inversions: *Genjōkōan* dissolves means–end dualism via *jūhōi* (firewood/ash), *Uji* replaces container-time with *kyōryaku* temporal interpenetration, *Busshō* re-parses *xiyou* as *shitsuu* ("all impermanent existence is Buddha-nature") to refute Senika substantialism, and *Kattō* rehabilitates linguistic expression—providing rich terrain for both Critical Buddhism debates and Hakuin’s complementary *taigi* + *gogo no shugyō* rigor.',
    socraticSequence: [
      'How does Dōgen’s firewood-and-ash metaphor in *Genjōkōan* refute both eternalism and instrumental meditation?',
      'Why does changing "all sentient beings *have* Buddha-nature" to "all existence *is* Buddha-nature" (*shitsuu*) block the Senika soul heresy?',
      'How do Hakuin’s *gogo no shugyō* and Chinul’s *chŏmsu* agree on the danger of stopping after an initial *kenshō* experience?',
    ],
    memorableAnalogy:
      'Playing a violin piece (*shikantaza*): you don’t play measure one merely as an annoying chore to purchase measure forty; every note *is* the music complete in itself (*jūhōi*).',
    commonAudienceTrap:
      'Reading Dōgen’s *Busshō* as "we possess a tiny eternal soul-spark inside us" or assuming *shikantaza* means passive daydreaming.',
  },
];
