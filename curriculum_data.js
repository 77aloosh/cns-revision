// CNS Block Master Revision Dashboard - Modular Curriculum Data Store
// Ordered by Cumulative Study Plan (Mid Foundation -> Final Core)

window.CURRICULUM_DATA = {
  "stages": [
    {
      "id": "stage_1",
      "label": "Stage 1: Spinal Cord, Neurophysiology & Plexuses",
      "shortLabel": "Stage 1: Spinal Cord",
      "order": 1,
      "arabicTitle": "المرحلة الأولى: الأساس الخلوي، المسالك الشوكية، والأعصاب الطرفية",
      "smartKey": "ربط إصابة العصبون الحركي السفلي (LMN) في جدول الميد بمرض Poliomyelitis (تدمير Anterior Horn Cells) وإصابات Major Nerve Plexuses في الفاينال."
    },
    {
      "id": "stage_2",
      "label": "Stage 2: Brainstem, Cerebellum, Cranial Nerves, ANS & Embryology",
      "shortLabel": "Stage 2: Brainstem & CN",
      "order": 2,
      "arabicTitle": "المرحلة الثانية: جذع الدماغ، المخيخ، الأعصاب القحفية، والجهاز المستقل (ANS)",
      "smartKey": "تحديد منشأ كل عصب قحفي من مستويات الجذع الثلاثة (Midbrain: III, IV | Pons: V–VIII | Medulla: IX–XII) لتسهيل حفظ مساراتها وإصاباتها."
    },
    {
      "id": "stage_3",
      "label": "Stage 3: Cerebrum, Basal Ganglia, Diencephalon, Epilepsy & Psych",
      "shortLabel": "Stage 3: Cerebrum & Psych",
      "order": 3,
      "arabicTitle": "المرحلة الثالثة: القشرة، العقد القاعدية، الجهاز الحوفي، والاضطرابات الحركية والنفسية",
      "smartKey": "ربط اختلال توازن الدوبامين والأسيتيل كولين في Basal Ganglia بأدوية باركنسون، وربط فرط الدوبامين في المسار الحوفي (Mesolimbic) بأدوية الفصام."
    },
    {
      "id": "stage_4",
      "label": "Stage 4: Special Senses (Eye, Vision, Ear, Smell & Taste)",
      "shortLabel": "Stage 4: Special Senses",
      "order": 4,
      "arabicTitle": "المرحلة الرابعة: الحواس الخاصة (الرؤية، السمع والتوازن، الشم والتذوق)",
      "smartKey": "رسم مخطط واحد لمسار Visual Pathway وتحديد شكل فقدان المجال البصري (Visual Field Defects) عند قطع كل جزء (Optic nerve vs Chiasm vs Tract)."
    },
    {
      "id": "stage_5",
      "label": "Stage 5: Vascular, Meninges, CSF, ICP, Infections, Tumors & Brain Death",
      "shortLabel": "Stage 5: Stroke, ICP & CNS Inf.",
      "order": 5,
      "arabicTitle": "المرحلة الخامسة: السحايا، التروية الدموية (الجلطات)، الأورام، والعدوى العصبية",
      "smartKey": "ربط شرايين Circle of Willis (ACA, MCA, PCA) بأعراض الجلطات السريرية لكل شريان، ومقارنة نتائج تحليل CSF في أنواع الـ CNS Infections."
    },
    {
      "id": "stage_6",
      "label": "Stage 6: Sleep, Headaches, Anesthesia, Stimulants & Analgesics",
      "shortLabel": "Stage 6: Sleep, Headache & Pharm",
      "order": 6,
      "arabicTitle": "المرحلة السادسة: فارماكولوجي التخدير، الألم، النوم، والصداع",
      "smartKey": "التفريق الدقيق بين آلية عمل أدوية نوبات الصداع النصفي الحادة (Triptans: منشطات 5-HT1B/1D) والأدوية الوقائية (Prophylaxis)."
    }
  ],
  "cards": [
    {
      "id": "s1_c05",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "category": "Anatomy & Physio",
      "emoji": "🔬",
      "title": "Neuron Histology, Glial Cells, Myelin & BBB",
      "buzzwords": "**Nissl bodies** (RER + polyribosomes) in soma/dendrites—**absent in axon hillock & axon**. **99% of CNS neurons** are interneurons.",
      "mechanism": "Axonal transport: **Kinesin** (anterograde) vs **Dynein** (retrograde). **Myelin:** **Oligodendrocytes** (CNS) vs **Schwann cells** (PNS; Schmidt-Lanterman clefts, **Nodes of Ranvier** rich in voltage-gated **Na⁺ channels** for saltatory conduction). **Microglia** = mesodermal/yolk-sac macrophages.",
      "outcome": "**Blood-Brain Barrier (BBB):** Non-fenestrated capillary endothelium with tight junctions + basement membrane + **astrocytic end-feet** + pericytes. **PNS Connective Tissue:** Endoneurium (around Schwann cell) → Perineurium (fascicles, blood-nerve barrier) → Epineurium (outer dense coat).",
      "examTrap": "All CNS glia arise from neural tube neuroectoderm EXCEPT **Microglia** (mesodermal/macrophage lineage), while **Schwann & Satellite cells** arise from **neural crest**.",
      "lectureSource": "IL.pdf",
      "planOrder": 1,
      "lectureTitle": "01. Neuron Morphology & Biology",
      "origin": "Mid"
    },
    {
      "id": "s1_c06",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "category": "Anatomy & Physio",
      "emoji": "⚡",
      "title": "Resting Membrane Potential (RMP) & Action Potential",
      "buzzwords": "Nerve RMP = **−70 mV** (inside negative). AP overshoot = **+30 to +35 mV**. **All-or-None** propagation without decrement.",
      "mechanism": "**RMP Genesis:** (1) Selective permeability (**K⁺ leak out** > Na⁺), (2) **Na⁺–K⁺ ATPase** (electrogenic: **3 Na⁺ out / 2 K⁺ in**), (3) **Gibbs–Donnan** non-diffusible intracellular proteins/phosphates. **AP:** Threshold → rapid **Na⁺ influx** (depolarization) → Na⁺ channel inactivation + slow **K⁺ efflux** (repolarization) → prolonged K⁺ efflux (**after-hyperpolarization**).",
      "outcome": "**Absolute Refractory Period:** NO new AP possible regardless of stimulus strength (voltage-gated **Na⁺ channels inactivated**). **Relative Refractory Period:** Stronger-than-normal stimulus required (membrane **hyperpolarized**).",
      "examTrap": "Unidirectional conduction along an axon occurs ONLY because the membrane segment behind the AP is in the **refractory period**—not because local currents only flow forward.",
      "lectureSource": "Resting Membrane PotentialJ Student 2627.pdf",
      "planOrder": 2,
      "lectureTitle": "02. Resting Membrane Potential (RMP)",
      "origin": "Mid"
    },
    {
      "id": "s1_c07",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "category": "Anatomy & Physio",
      "emoji": "🔗",
      "title": "Synaptic Transmission & Types of Inhibition",
      "buzzwords": "**Chemical synapse:** unidirectional, **20–40 nm cleft**, synaptic delay, vulnerable to **fatigue, hypoxia, pH**. **Electrical synapse:** **gap junctions**, bidirectional, no delay.",
      "mechanism": "**EPSP:** Ligand-gated **Na⁺ influx** → depolarization. **IPSP:** **Cl⁻ influx** or **K⁺ efflux** → hyperpolarization. **Feedback inhibition:** α-motor neuron recurrent branch excites **Renshaw cell** → inhibits same α-motor neuron. **Feedforward inhibition:** Cerebellar parallel/mossy fibers excite **Basket/Golgi cells** → inhibit Purkinje/granule cells.",
      "outcome": "**Presynaptic inhibition:** Inhibitory neuron synapses on an excitatory axon terminal (axo-axonic) → ↓ Ca²⁺ influx → ↓ neurotransmitter release.",
      "examTrap": "Round/circular synaptic vesicles contain **excitatory** NTs, whereas flat/elongated vesicles contain **inhibitory** NTs.",
      "lectureSource": "Synapse.pdf",
      "planOrder": 3,
      "lectureTitle": "03. Synapse Dynamics & Transmission",
      "origin": "Mid"
    },
    {
      "id": "s1_c08",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "category": "Anatomy & Physio",
      "emoji": "🧪",
      "title": "Neurotransmitters (NTs) & Neuropeptides (NPs)",
      "buzzwords": "**ACh** degraded in **<1 ms** by AChE. **GABA & Glycine** open **Cl⁻ channels** (inhibitory). **Glutamate** = main excitatory (excitotoxicity). **Substance P** = NP that also acts as NT.",
      "mechanism": "**Catecholamines** (Tyrosine → DOPA → **Dopamine** [inhibitory, basal ganglia] → **NE** → **Epinephrine**; degraded to **VMA**, normal **2–6 mg/24h**). **Nitric Oxide:** Arginine → NO + Citrulline via **NOS** (vasodilator). **Histamine:** from Histidine. **Neuropeptides:** synthesized in **cell body** (polyribosomes) as large precursors, degraded by **ubiquitin/peptidases**.",
      "outcome": "**VMA** elevated in **Pheochromocytoma** (epinephrine) and **Neuroblastoma** (norepinephrine). **DFP** irreversibly binds serine active site of AChE → cholinergic crisis (salivation, sweating, vomiting, death). **Opioid NPs:** Enkephalins, Dynorphins, β-endorphins (inhibit pain).",
      "examTrap": "Unlike small-molecule NTs (synthesized in axon terminals), **neuropeptides** are synthesized ONLY in the **cell body (soma)** and transported down the axon.",
      "lectureSource": "Prof Mir 2026 Dr Ohaj Neurotransmitters.pdf",
      "planOrder": 4,
      "lectureTitle": "04. Neurotransmitters & Neuropeptides",
      "origin": "Mid"
    },
    {
      "id": "s1_c01",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "category": "Anatomy & Physio",
      "emoji": "🦴",
      "title": "Spinal Cord External Features, Meninges & Blood Supply",
      "buzzwords": "Ends at **L1/L2** (**conus medullaris**) → continues as **filum terminale**. **31 pairs** of spinal nerves (8C, 12T, 5L, 5S, 1Co). **Denticulate ligaments** (pia mater thickenings) suspend cord.",
      "mechanism": "**C1–C7** roots exit **above** corresponding vertebra → **C8** exits between **C7 & T1** → **T1+ roots** exit **below**. Arterial supply: **1 Anterior Spinal Artery** (from vertebral a., supplies **anterior 2/3**) + **2 Posterior Spinal Arteries** (posterior 1/3) + radicular arteries.",
      "outcome": "**Lumbar Puncture (LP):** Needle into **subarachnoid space** (contains CSF + cauda equina) at **L3–L4** or **L4–L5** (below conus medullaris). **Epidural space:** fat + internal vertebral venous plexus (site of epidural anesthesia).",
      "examTrap": "Do NOT confuse conus medullaris (ends at L1–L2 in adults) with the dural sac/subarachnoid space (extends down to S2), which is why LP at L3–L4/L4–L5 is safe!",
      "lectureSource": "SPINAL CORD.pdf",
      "planOrder": 5,
      "lectureTitle": "05. External Features of Spinal Cord",
      "origin": "Mid"
    },
    {
      "id": "s1_c02",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "category": "Anatomy & Physio",
      "emoji": "🦋",
      "title": "Spinal Cord Gray & White Matter Organization",
      "buzzwords": "H-shaped **central gray matter** (cell bodies + central canal) surrounded by **3 white funiculi** (anterior, lateral, posterior columns containing tracts).",
      "mechanism": "**Anterior horn** = Motor (ventral root). **Posterior horn** = Sensory (dorsal root): **Substantia gelatinosa** (pain/temp), **Nucleus proprius** (touch), **Thoracic/Clarke's nucleus** (unconscious proprioception). **Lateral horn** = Autonomic: **Sympathetic (T1–L2)**, **Parasympathetic (S2–S4)**.",
      "outcome": "Anterior/posterior **gray commissures** surround the central canal and allow **decussation** of spinothalamic fibers.",
      "examTrap": "Clarke's (thoracic) nucleus is only present from T1–L2/L3; lateral horn is NOT present throughout the cord—only T1–L2 (sympathetic) and S2–S4 (parasympathetic).",
      "lectureSource": "SPINAL CORD.pdf",
      "planOrder": 5.5,
      "lectureTitle": "05. External Features of Spinal Cord",
      "origin": "Mid"
    },
    {
      "id": "s1_c12",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "category": "Anatomy & Physio",
      "emoji": "🧭",
      "title": "Posterior Column–Medial Lemniscus (DCML) Pathway",
      "buzzwords": "Carries **fine/discriminative touch**, **2-point discrimination**, **stereognosis**, **vibration (128 Hz)**, **conscious proprioception**, **kinaesthesia**.",
      "mechanism": "**1st order (DRG)** → **Fasciculus Gracilis** (medial, **below T6** / lower limb) & **Fasciculus Cuneatus** (lateral, **T6 & above** / upper limb) ascend **ipsilaterally** → **2nd order** in **Medulla** (nuclei gracilis & cuneatus) → **Internal arcuate fibers decussate** → **Medial Lemniscus** → **3rd order (VPL thalamus)** → Postcentral gyrus.",
      "outcome": "**Cord lesion:** **Ipsilateral** loss of vibration, proprioception, fine touch below lesion → **sensory ataxia**, **positive Romberg sign**, **stamping gait**, **Lhermitte's sign** (cervical).",
      "examTrap": "DCML decussates in the **caudal medulla** (sensory decussation), NOT in the spinal cord—so spinal cord lesions cause **ipsilateral** DCML loss!",
      "lectureSource": "IL Ascending tracts.pdf",
      "planOrder": 6,
      "lectureTitle": "06. Ascending Tracts of Spinal Cord",
      "origin": "Mid"
    },
    {
      "id": "s1_c13",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "category": "Anatomy & Physio",
      "emoji": "🌡️",
      "title": "Spinothalamic Tracts (Lateral & Anterior) & Brainstem Tracts",
      "buzzwords": "**Lateral STT** = **pain & temperature**. **Anterior STT** = **crude touch, pressure, tickle, itch**.",
      "mechanism": "**1st order (DRG)** → ascends **1–2 segments in Lissauer's tract** → **2nd order** in posterior horn (**substantia gelatinosa**) → **crosses in anterior white commissure** → ascends contralaterally as **Spinal Lemniscus** → **3rd order (VPL thalamus)** → Postcentral gyrus. **Spinotectal** → superior colliculus (visuomotor reflex). **Spinoreticular** → RAS (arousal).",
      "outcome": "**Cord lesion:** **Contralateral** loss of pain & temperature beginning **1–2 segments below** the lesion. Isolated Anterior STT lesion rarely causes complete touch loss (fine touch travels via DCML).",
      "examTrap": "Lateral STT loss starts **1–2 segments BELOW** the lesion on the **contralateral** side because fibers ascend 1–2 segments in **Lissauer's tract** before crossing.",
      "lectureSource": "IL Ascending tracts.pdf",
      "planOrder": 6.5,
      "lectureTitle": "06. Ascending Tracts of Spinal Cord",
      "origin": "Mid"
    },
    {
      "id": "s1_c14",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "category": "Anatomy & Physio",
      "emoji": "⚖️",
      "title": "Spinocerebellar Tracts (Unconscious Proprioception)",
      "buzzwords": "Convey **unconscious proprioception** from muscles, tendons, and joints to **ipsilateral cerebellum**.",
      "mechanism": "**Posterior (Dorsal) SCT:** **Clarke's nucleus (T1–L2/L3)** → ascends **ipsilaterally** → **Inferior Cerebellar Peduncle (ICP)**. **Anterior (Ventral) SCT:** Spinal border cells → **crosses in cord** → **Superior Cerebellar Peduncle (SCP)** → **re-crosses** in cerebellum. **Cuneocerebellar:** Accessory cuneate nucleus → ICP (upper limb).",
      "outcome": "**Lesion:** **Ipsilateral cerebellar ataxia**, dysmetria, gait instability, incoordination, hypotonia.",
      "examTrap": "The **Anterior Spinocerebellar Tract** crosses **TWICE** (once in the spinal cord, once back in the cerebellum) and enters via the **Superior** Cerebellar Peduncle (unlike Posterior SCT → ICP).",
      "lectureSource": "Injury to ascending and descending tracts_converted.pdf",
      "planOrder": 7,
      "lectureTitle": "07. Descending & Cerebellar Tracts",
      "origin": "Mid"
    },
    {
      "id": "s1_c15",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "category": "Anatomy & Physio",
      "emoji": "🎯",
      "title": "Pyramidal System: Corticospinal & Corticobulbar Tracts",
      "buzzwords": "Fine, discrete, skilled voluntary movement (especially **distal limbs**). Arises from **Area 4 (Betz cells)**, Area 6, Parietal 3,1,2.",
      "mechanism": "Cortex → Corona radiata → **Posterior limb of Internal Capsule** (CST) / **Genu** (Corticobulbar) → Middle 3/5 Crus cerebri → Basis pontis → Medullary pyramids → **85–90% cross** (**Lateral CST**, distal limbs) vs **10–15% uncrossed** (**Anterior CST**, axial/postural, crosses segmentally).",
      "outcome": "**Corticobulbar:** Bilateral innervation to CN V, upper VII, IX, X, XI; **PREDOMINANTLY CONTRALATERAL** to **lower CN VII** (lower face) & **CN XII** (genioglossus).",
      "examTrap": "A **UMN facial lesion** spares the **forehead** (upper CN VII has bilateral input) and paralyzes ONLY the **contralateral lower face**; an **LMN facial lesion** (Bell's palsy) paralyzes **both upper & lower** ipsilateral face!",
      "lectureSource": "Injury to ascending and descending tracts_converted.pdf",
      "planOrder": 7.5,
      "lectureTitle": "07. Descending Tracts of Spinal Cord",
      "origin": "Mid"
    },
    {
      "id": "s1_c16",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "category": "Anatomy & Physio",
      "emoji": "⚙️",
      "title": "Extrapyramidal Descending Tracts",
      "buzzwords": "Regulate **muscle tone, posture, balance, and reflex head/eye movements**.",
      "mechanism": "**Rubrospinal** (red nucleus, crosses): **facilitates flexors**, inhibits extensors. **Lateral Vestibulospinal** (uncrossed): **facilitates extensors** (balance). **Medial Vestibulospinal**: cervical head/eye reflex. **Pontine Reticulospinal** (medial, uncrossed): **excites** antigravity muscles. **Medullary Reticulospinal** (lateral): **inhibits** antigravity muscles. **Tectospinal** (superior colliculus, crosses): turns head/eyes to visual stimuli.",
      "outcome": "Pure extrapyramidal lesions cause **spasticity** (UL flexed, LL extended), **clasp-knife rigidity**, **hyperreflexia**, and **clonus** without Babinski sign.",
      "examTrap": "**Rubrospinal** facilitates **flexors**, whereas **Vestibulospinal & Pontine Reticulospinal** facilitate **extensors (antigravity muscles)**.",
      "lectureSource": "Functions of ascending and descending tracts 2627.pdf",
      "planOrder": 8,
      "lectureTitle": "08. Functions of Ascending & Descending Tracts",
      "origin": "Mid"
    },
    {
      "id": "s1_c18",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "category": "Pathology & Clinical",
      "emoji": "🗺️",
      "title": "Hemiplegia Localization (Cortical, Capsular, Brainstem, Spinal)",
      "buzzwords": "**Uncrossed** = cerebral (CN & hemiplegia same side). **Crossed** = brainstem (ipsilateral LMN CN + contralateral hemiplegia). **Spinal** = NO CN palsy.",
      "mechanism": "**Cortical (5 Cs):** Contralateral mono/hemiplegia (face/arm > leg), Cortical sensory loss, Cognitive (aphasia), Convulsions (Jacksonian), Coma. **Capsular (3 Hs + 3 No's):** Dense equal contralateral Hemiplegia + Hemihypoesthesia + Homonymous hemianopia; NO seizures, NO coma, NO aphasia.",
      "outcome": "**Brainstem Crossed Syndromes:** **Midbrain** (*Weber*: CN III + hemiplegia; *Benedikt*: CN III + hemiplegia + rubral tremor). **Pons** (*Millard-Gubler*: CN VII ± VI + hemiplegia). **Medulla** (*Avellis*: CN IX, X; *Jackson*: CN XI, XII + hemiplegia).",
      "examTrap": "A tiny **posterior limb internal capsule** infarct causes **dense, equal** face/arm/leg hemiplegia with **NO seizures and NO aphasia**, unlike cortical strokes.",
      "lectureSource": "Injury to ascending and descending tracts_converted.pdf",
      "planOrder": 9,
      "lectureTitle": "09. Injury to Ascending & Descending Tracts",
      "origin": "Mid"
    },
    {
      "id": "s1_c11",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "category": "Anatomy & Physio",
      "emoji": "🔨",
      "title": "Spinal Reflexes & Muscle Spindle Physiology",
      "buzzwords": "**Bell–Magendie law** (one-way conduction). **Jendrassik maneuver** reinforces DTRs. **Babinski, clonus, mass reflex** = pathological.",
      "mechanism": "**Stretch Reflex (Monosynaptic):** Muscle spindle → **Ia & II** afferents → ventral horn → **α-motor neuron** → extrafusal contraction + reciprocal inhibition. **Dynamic** (nuclear bag) vs **Static** (nuclear chain). **γ-motor neurons** prevent spindle unloading. **Golgi Tendon Reflex (Disynaptic):** Ib afferent → inhibitory interneuron → muscle relaxation (protective).",
      "outcome": "**Higher Control:** **Pontine facilitatory RF** ↑ γ-discharge (maintains muscle tone & antigravity posture); **Medullary inhibitory RF** (activated by motor cortex & cerebellum) suppresses stretch reflex.",
      "examTrap": "The **stretch reflex** is **monosynaptic**, the **Golgi tendon (inverse stretch) reflex** is **disynaptic**, and the **withdrawal (flexor) reflex** is **polysynaptic**.",
      "lectureSource": "Reflexes_UBCOM (1).pdf",
      "planOrder": 10,
      "lectureTitle": "10. Reflex Activities",
      "origin": "Mid"
    },
    {
      "id": "s1_c10",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "category": "Anatomy & Physio",
      "emoji": "🔥",
      "title": "Pain Sensation (Fast vs Slow), Referred Pain & Dermatomes",
      "buzzwords": "**Nociceptors** = free nerve endings that **DO NOT adapt**. **Insensitive tissues:** brain parenchyma, liver parenchyma, lung alveoli, bone.",
      "mechanism": "**Fast pain:** **Aδ myelinated** (<0.1 ms), sharp, well-localized → **withdrawal reflex + sympathetic surge (↑BP, ↑HR)**. **Slow pain:** **C unmyelinated** (≥1 s), dull/burning/throbbing → **nausea, sweating, ↓BP, ↓tone**. **Referred pain:** **Convergence theory** (visceral + somatic 1st-order neurons converge on same 2nd-order neuron) & **Facilitation theory**.",
      "outcome": "**Classic Referred Pain:** Myocardial ischemia → **left shoulder/arm**; Ureteric stone → **testis/inner thigh**; Diaphragmatic irritation (cholecystitis/pleurisy) → **tip of shoulder**. **Dermatome:** skin area innervated by a single spinal cord segment.",
      "examTrap": "Fast pain triggers **hypertension & tachycardia** (sympathetic), whereas slow visceral pain triggers **hypotension, bradycardia/nausea & sweating**.",
      "lectureSource": "Pain sensation and dermatome 2627.pdf",
      "planOrder": 11,
      "lectureTitle": "11. Pain Sensation & Dermatomes",
      "origin": "Mid"
    },
    {
      "id": "s1_c21",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "category": "Pathology & Clinical",
      "emoji": "🔪",
      "title": "Brown-Séquard Syndrome (Spinal Cord Hemisection)",
      "buzzwords": "Classic penetrating trauma (stab/gunshot), MS, or tumor: **\"Weakness on one side, pain/temp loss on the other.\"**",
      "mechanism": "**At level (ipsilateral):** LMN weakness (anterior horn) + loss of all sensations (dorsal root). **Below level (ipsilateral):** **UMN weakness** (lateral CST) + **loss of vibration/proprioception** (DCML). **Below level (contralateral):** **loss of pain & temperature** (lateral STT, **1–2 segments below**).",
      "outcome": "Light touch is only **partially reduced bilaterally** because touch travels in both DCML (ipsilateral) and Anterior STT (contralateral).",
      "examTrap": "In a **left** cord hemisection, expect **left** leg weakness + **left** vibration/proprioception loss + **RIGHT** pain/temperature loss!",
      "lectureSource": "Spinal cord diseases.pdf",
      "planOrder": 12,
      "lectureTitle": "12. Diseases of the Spinal Cord",
      "origin": "Mid"
    },
    {
      "id": "s1_c23",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "category": "Pathology & Clinical",
      "emoji": "🥢",
      "title": "Posterior Cord & Posterolateral (SACD) Syndromes",
      "buzzwords": "**Posterior Cord:** **Tabes dorsalis (neurosyphilis)**, PSA infarct, MS. **Posterolateral (SACD):** **Vitamin B12 deficiency**, copper deficiency, HIV, MTX.",
      "mechanism": "**Posterior Cord:** Isolated DCML damage → **bilateral loss of vibration & proprioception**, **sensory ataxia**, **+ve Romberg**, **stamping gait**, **Lhermitte's sign**; motor & pain/temp **spared**. **Posterolateral (SACD):** DCML + Lateral CST → **spastic paraparesis (+ve Babinski) + sensory ataxia**; pain/temp **spared**.",
      "outcome": "B12 deficiency treated urgently with **high-dose IM Vitamin B12** to halt irreversible dorsal/lateral column demyelination.",
      "examTrap": "Both Posterior Cord and Posterolateral (B12) syndromes **spare pain and temperature**; **B12 deficiency** adds **bilateral UMN weakness (Babinski +ve)** to sensory ataxia!",
      "lectureSource": "Spinal cord diseases.pdf",
      "planOrder": 12.1,
      "lectureTitle": "12. Diseases of the Spinal Cord",
      "origin": "Mid"
    },
    {
      "id": "s1_c24",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "category": "Pathology & Clinical",
      "emoji": "🧥",
      "title": "Central Cord Syndrome (Syringomyelia & Hyperextension)",
      "buzzwords": "**Syringomyelia** (fluid cavity in central canal) → **\"Cape-like / Jacket\" dissociated sensory loss**. **Elderly cervical hyperextension** → **arms weaker than legs**.",
      "mechanism": "**Small central lesion:** Damages **crossing spinothalamic fibers** in the **anterior white commissure** → bilateral loss of **pain & temperature** over shoulders/upper arms (**suspended**), sparing touch/vibration/proprioception (**dissociated**). Expanding lesion hits anterior horns (LMN hand wasting) & CST (spastic legs).",
      "outcome": "In **hyperextension trauma** (pre-existing cervical stenosis), **upper extremities are profoundly weaker than lower extremities** (medial CST fibers for arms lie centrally).",
      "examTrap": "**Dissociated sensory loss** (pain/temp lost, vibration/proprioception intact) in a **cape-like distribution** = **Syringomyelia** until proven otherwise.",
      "lectureSource": "Spinal cord diseases.pdf",
      "planOrder": 12.2,
      "lectureTitle": "12. Diseases of the Spinal Cord",
      "origin": "Mid"
    },
    {
      "id": "s1_c25",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "category": "Pathology & Clinical",
      "emoji": "🐴",
      "title": "Conus Medullaris vs Cauda Equina Syndrome",
      "buzzwords": "**Saddle anesthesia** + **bladder/bowel dysfunction**. **Cauda Equina** = **L4/L5 or L5/S1 massive central disc herniation** (surgical emergency!).",
      "mechanism": "**Conus Medullaris (S3–S5 at L1):** Sudden, **symmetric** perianal saddle anesthesia, **early** severe urinary/fecal incontinence, **absent anal reflex**, **minimal** leg weakness. **Cauda Equina (L2–Co1 peripheral roots = LMN):** **Asymmetric** severe radicular pain (**sciatica**), **asymmetric LMN leg weakness**, **absent ankle jerk (S1)**, **late** urinary retention/overflow.",
      "outcome": "**Cauda Equina Syndrome** requires **emergent MRI & surgical decompression within hours** to prevent permanent sphincter/motor paralysis.",
      "examTrap": "**Symmetric** saddle anesthesia + **early** incontinence + **preserved** leg power = **Conus Medullaris**; **Asymmetric** sciatica + **absent ankle jerk** + **late** retention = **Cauda Equina**.",
      "lectureSource": "Spinal cord diseases.pdf",
      "planOrder": 12.3,
      "lectureTitle": "12. Diseases of the Spinal Cord",
      "origin": "Mid"
    },
    {
      "id": "s1_c26",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "category": "Pathology & Clinical",
      "emoji": "🧬",
      "title": "Anterior Horn Syndrome & Amyotrophic Lateral Sclerosis (ALS)",
      "buzzwords": "**Pure AHC** (Polio, SMA, PMA) = pure LMN. **ALS** = **combined UMN + LMN** signs with **completely preserved sensation**.",
      "mechanism": "**ALS** degenerates both **Anterior Horn Cells** (LMN: atrophy, **fasciculations**, hypotonia, hyporeflexia) and **Lateral Corticospinal Tracts** (UMN: **spasticity, hyperreflexia, +ve Babinski, clonus**). Sensory tracts & sphincters are spared.",
      "outcome": "Diagnosed clinically + **NCS/EMG** (confirms widespread LMN denervation) after excluding compressive cervical myelopathy via MRI.",
      "examTrap": "**Fasciculations + muscle atrophy** alongside **brisk reflexes + Babinski sign** with **intact sensation** = **ALS**.",
      "lectureSource": "Spinal cord diseases.pdf",
      "planOrder": 12.4,
      "lectureTitle": "12. Diseases of the Spinal Cord",
      "origin": "Mid"
    },
    {
      "id": "s1_c27",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "category": "Pathology & Clinical",
      "emoji": "🕰️",
      "title": "Foramen Magnum Syndrome (U-Syndrome / Cruciate Paralysis)",
      "buzzwords": "**\"Around-the-clock\"** progression of weakness due to **foramen magnum meningioma**.",
      "mechanism": "Compressive lesion at the cervicomedullary junction sequentially compresses decussating/adjacent corticospinal fibers: **Ipsilateral arm → Ipsilateral leg → Contralateral leg → Contralateral arm** → quadriplegia.",
      "outcome": "Evaluated with **brain/cervical MRI**; surgical resection of meningioma.",
      "examTrap": "A **clockwise/U-shaped** progression of limb weakness (ipsilateral arm → ipsilateral leg → contralateral leg → contralateral arm) localizes specifically to the **foramen magnum**.",
      "lectureSource": "Spinal cord diseases.pdf",
      "planOrder": 12.5,
      "lectureTitle": "12. Diseases of the Spinal Cord",
      "origin": "Mid"
    },
    {
      "id": "s1_c31",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "category": "Pharmacology",
      "emoji": "💊",
      "title": "Spinal Cord Disease Pharmacotherapy & Symptom Control",
      "buzzwords": "Targeted acute anti-inflammatory/antimicrobial Rx + chronic **spasticity**, **neuropathic pain**, and **DVT** management.",
      "mechanism": "**Transverse Myelitis / NMOSD / MS:** High-dose **IV Methylprednisolone** → **Plasma exchange (PLEX)** if refractory. **Epidural abscess:** Emergent surgical drainage + IV antibiotics. **B12 deficiency:** High-dose **IM Vitamin B12**.",
      "outcome": "**Spasticity:** **Baclofen** (GABA-B agonist), **Tizanidine** (α2 agonist), **Botulinum toxin**. **Neuropathic pain:** **Gabapentin, Pregabalin, Amitriptyline**. **Bladder:** Intermittent catheterization + **anticholinergics**. **DVT prophylaxis:** **Heparin**.",
      "examTrap": "Do NOT give steroids for an **epidural abscess**—it requires **emergent surgical drainage + IV antibiotics**; reserve **IV methylprednisolone** for inflammatory myelitis (MS/NMOSD).",
      "lectureSource": "Spinal cord diseases.pdf",
      "planOrder": 12.9,
      "lectureTitle": "12. Diseases of the Spinal Cord (Rx)",
      "origin": "Mid"
    },
    {
      "id": "s1_c20",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "category": "Pathology & Clinical",
      "emoji": "🚨",
      "title": "Complete Cord Transection & Spinal vs Neurogenic Shock",
      "buzzwords": "**Cervical** lesion → **quadriplegia**. **Thoracic** lesion → **paraplegia**. **LMN signs AT level** + **UMN signs BELOW level** + definite **sensory level**.",
      "mechanism": "**Spinal Shock:** Temporary loss of cord reflexes below lesion (flaccid, areflexic, urinary retention); resolution marked by **return of bulbocavernosus reflex**. **Neurogenic Shock:** Loss of sympathetic tone (above T6) → **hypotension + bradycardia + warm peripheries**.",
      "outcome": "**Hypovolemic Shock:** Hypotension + **tachycardia + cold clammy peripheries**. **Spastic Recovery:** Urinary precipitancy, spasticity, hyperreflexia, +ve Babinski.",
      "examTrap": "**Spinal shock** = loss of **reflexes/tone** (resolved when bulbocavernosus reflex returns); **Neurogenic shock** = **hemodynamic** (hypotension + **bradycardia** + warm skin).",
      "lectureSource": "SPINAL CORD INJURY 2026.pdf",
      "planOrder": 13,
      "lectureTitle": "13. Trauma of the Spinal Cord",
      "origin": "Mid"
    },
    {
      "id": "s1_c22",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "category": "Pathology & Clinical",
      "emoji": "🩸",
      "title": "Anterior Cord Syndrome (Anterior Spinal Artery Occlusion)",
      "buzzwords": "Cervical **flexion-compression** injury or aortic surgery → **anterior 2/3 cord infarction**. **Worst prognosis** of incomplete cord syndromes.",
      "mechanism": "Anterior spinal artery occlusion spares the **posterior columns** (supplied by 2 posterior spinal arteries) while destroying **corticospinal tracts** + **spinothalamic tracts** + anterior horns.",
      "outcome": "**Bilateral UMN paralysis** + **bilateral loss of pain & temperature** below lesion (LMN at level), with **PRESERVED vibration & proprioception**.",
      "examTrap": "If a paraplegic patient with bilateral pain/temp loss still feels the **128 Hz tuning fork & toe position**, the lesion is **Anterior Cord Syndrome**!",
      "lectureSource": "SPINAL CORD INJURY 2026.pdf",
      "planOrder": 13.1,
      "lectureTitle": "13. Trauma of the Spinal Cord",
      "origin": "Mid"
    },
    {
      "id": "s1_c29",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "category": "Pathology & Clinical",
      "emoji": "🩻",
      "title": "Spinal Cord Trauma, Imaging & Specific Fractures",
      "buzzwords": "**RTA** #1 cause. **10%** have a 2nd remote spinal fracture. **CT** = most sensitive for bone; **MRI** = best for cord hemorrhage (poor prognosis) & ligaments.",
      "mechanism": "**Jefferson (C1 ring):** axial load (halo 3 mo if unstable). **Odontoid (C2):** Type I (stable), Type II (non-union risk), Type III (C2 body, unites). **Hangman's (C2/C3):** bilateral C2 pedicles from **hyperextension**. **Wedge:** hyperflexion (osteoporosis). **Burst:** axial load, fragments explode into canal. **Chance:** flexion-distraction (**duodenal/pancreatic/aortic rupture**).",
      "outcome": "**C-collar removal without X-ray** allowed ONLY if: awake/alert/unintoxicated + NO neck pain/tenderness/neuro deficit + NO distracting injury. **Deteriorating neuro status = absolute indication for surgery.**",
      "examTrap": "Plain lateral C-spine X-ray misses **15%** of significant injuries; always visualize the **cervicothoracic junction** (Swimmer's view) and check **CT** for bone / **MRI** for cord/ligaments.",
      "lectureSource": "SPINAL CORD INJURY 2026.pdf",
      "planOrder": 13.2,
      "lectureTitle": "13. Trauma of the Spinal Cord",
      "origin": "Mid"
    },
    {
      "id": "s1_c30",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "category": "Pathology & Clinical",
      "emoji": "🔬",
      "title": "Spinal Cord & CNS Tumors (Gliomas, Meningioma, Schwannoma)",
      "buzzwords": ">25% of CNS tumors are **metastases**. **Gliomas** = 40% of primary CNS tumors (infiltrative, **CSF spread**, rarely metastasize outside CNS).",
      "mechanism": "**Astrocytoma (WHO I–IV):** most common glioma, 6th decade, progresses to **Glioblastoma Multiforme (Grade IV)**. **Ependymoma:** <20 yrs in **4th ventricle**; adults in **lumbar spinal cord**; **rosettes & perivascular pseudorosettes**. **Meningioma:** **arachnoid cap cells**, benign, **whorls + psammoma bodies**. **Schwannoma:** intradural thoracic, whorled fibrocellular bundles (vs **Neurofibroma** = abundant collagen).",
      "outcome": "Extramedullary tumors cause early **radicular (girdle) pain** worsened by coughing/sneezing/straining before cord compression.",
      "examTrap": "**Meningioma** = **psammoma bodies + cell whorls** (arachnoid cap cells); **Ependymoma** = **rosettes & perivascular pseudorosettes** (lumbar cord in adults, 4th ventricle in kids).",
      "lectureSource": "Interactive Lecture Spinal Cord Tumors new Copy (1).pdf",
      "planOrder": 14,
      "lectureTitle": "14. Tumors of the Spinal Cord",
      "origin": "Mid"
    },
    {
      "id": "s1_c09",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "category": "Anatomy & Physio",
      "emoji": "📡",
      "title": "Sensory Receptors, Transduction & Encoding",
      "buzzwords": "**Receptor potential:** **graded**, summates, **NO refractory period**, local (non-propagated). **Labelled line mechanism** encodes stimulus quality.",
      "mechanism": "Stimulus → **Na⁺ influx** → depolarizing receptor potential (**EXCEPTION: Photoreceptors** hyperpolarize to light). **Intensity** encoded by **AP frequency** + **unit recruitment**. **Location** sharpened by **lateral inhibition**. **Weber–Fechner law** links stimulus strength to perception.",
      "outcome": "**Warm receptors:** **30–43°C** (**unmyelinated C** fibers). **Cold receptors:** **10–40°C** (peak 25–30°C, **myelinated Aδ** fibers). **Paradoxical cold:** **45–50°C** fires cold + pain fibers. **<10°C:** pain fibers only.",
      "examTrap": "Action potentials are identical in all sensory nerves; the brain knows whether a stimulus is pain vs touch strictly via the **Labelled Line** (which pathway/cortical area is activated).",
      "lectureSource": "Tbl Sensory Modalities.pdf",
      "planOrder": 15,
      "lectureTitle": "15. TBL 01: Sensory Modalities",
      "origin": "Mid"
    },
    {
      "id": "s1_c17",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "category": "Pathology & Clinical",
      "emoji": "⚡",
      "title": "Upper Motor Neuron Lesion (UMNL): Shock vs Spastic Stage",
      "buzzwords": "**Acute UMNL:** **Flaccid (Shock) stage (2–6 wks)** → **Spastic stage**. **Gradual UMNL** (tumor): directly spastic. **Pronator drift**, **circumduction gait**.",
      "mechanism": "**Shock Stage:** Hypotonia, areflexia, absent plantar (prolonged by infections/bedsores). **Spastic Stage:** Loss of descending inhibition → **clasp-knife spasticity** (UL flexors > extensors; LL extensors > flexors; adductors > abductors), **hyperreflexia**, **clonus**, **+ve Babinski**, **absent abdominal/cremasteric reflexes**.",
      "outcome": "**Pyramidal Weakness:** **Distal > proximal**; **progravity weaker than antigravity** (UL extensors weaker; LL flexors weaker). Lesion **above** pyramidal decussation = **contralateral**; **below** (cord) = **ipsilateral**.",
      "examTrap": "In **acute** UMNL (e.g., acute stroke or spinal cord trauma), reflexes are **ABSENT (flaccid shock)** initially—do NOT mistake acute spinal/neuronal shock for an LMN lesion!",
      "lectureSource": "Injury to ascending and descending tracts_converted.pdf",
      "planOrder": 16,
      "lectureTitle": "16. Seminar 01: Upper & Lower Motor Neuron Lesions",
      "origin": "Mid"
    },
    {
      "id": "s1_c19",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "category": "Pathology & Clinical",
      "emoji": "💪",
      "title": "Lower Motor Neuron Lesion (LMNL), Neuropathy & Myopathy",
      "buzzwords": "**LMNL:** **Severe muscle wasting**, **hypotonia (flaccidity)**, **hypo/areflexia**, **fasciculations**, **absent Babinski**.",
      "mechanism": "Damage at or below **Anterior Horn Cell / Cranial Motor Nucleus** → denervation of skeletal muscle. **Peripheral Neuropathy:** bilateral symmetric, **distal > proximal**, **glove-and-stocking** sensory loss, foot/wrist drop. **NMJ (Myasthenia):** motor only, **easy fatigability, diurnal variation**.",
      "outcome": "**Myopathy:** Bilateral symmetric **proximal > distal** weakness (difficulty rising/combing hair), **NO sensory loss, NO fasciculations, NO sphincter involvement**.",
      "examTrap": "**Distal** symmetric weakness + glove-and-stocking sensory loss = **Peripheral Neuropathy**; **Proximal** symmetric weakness + normal sensation + no fasciculations = **Myopathy**.",
      "lectureSource": "Upper and Lower Motor Neuron Lesions  تجميعات مع.pdf",
      "planOrder": 16.5,
      "lectureTitle": "16. Seminar 01: Upper & Lower Motor Neuron Lesions",
      "origin": "Mid"
    },
    {
      "id": "s1_c03",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "category": "Anatomy & Physio",
      "emoji": "🌿",
      "title": "Cervical & Brachial Nerve Plexuses",
      "buzzwords": "**Cervical plexus (C1–C4):** head, neck, shoulder skin, diaphragm. **Brachial plexus (C5–T1):** upper limb (neck → axilla).",
      "mechanism": "**Cervical:** Cutaneous (lesser occipital, greater auricular, transverse cervical, supraclavicular) + **Ansa cervicalis (C1–C3)** → infrahyoids + **Phrenic nerve (C3–C5)** → diaphragm. **Brachial:** **C5–C6** (Upper trunk), **C7** (Middle), **C8–T1** (Lower) → Supraclavicular (dorsal scapular, suprascapular, nerve to subclavius, long thoracic) + Infraclavicular cords.",
      "outcome": "**Lateral cord (3):** Musculocutaneous, Lateral pectoral, Lateral root of Median. **Medial cord (5):** Ulnar, Medial pectoral, Medial cut. arm/forearm, Medial root of Median. **Posterior cord (5):** Axillary, Radial, Thoracodorsal, Upper & Lower subscapular.",
      "examTrap": "The **median nerve** is formed by roots from BOTH the **lateral and medial cords**; **long thoracic nerve** is a **supraclavicular** branch (root level), not from the cords.",
      "lectureSource": "Major nerve plexuses 2026.pdf",
      "planOrder": 17,
      "lectureTitle": "17. Major Nerve Plexuses",
      "origin": "Final"
    },
    {
      "id": "s1_c04",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "category": "Anatomy & Physio",
      "emoji": "🦵",
      "title": "Lumbar & Sacral Nerve Plexuses",
      "buzzwords": "**Lumbar plexus (L1–L4)** formed inside **psoas major**. **Sacral plexus (L4–S4)** lies on posterior pelvic wall anterior to **piriformis**.",
      "mechanism": "**Lumbosacral trunk (L4 + L5)** descends over sacroiliac joint to join **S1–S4** → Sacral plexus. Thoracic/abdominal autonomic plexuses: cardiac, pulmonary, esophageal, celiac, sup/inf mesenteric, renal, hypogastric.",
      "outcome": "**Lumbar branches:** Iliohypogastric, Ilioinguinal, Genitofemoral, Lateral cutaneous nerve of thigh, **Femoral**, **Obturator**. **Sacral branches:** **Sciatic**, Superior & Inferior gluteal, **Pudendal**, Posterior cutaneous nerve of thigh, Nerve to quadratus femoris/obturator internus.",
      "examTrap": "The **femoral and obturator** nerves arise from the **lumbar plexus (L2–L4)**, whereas the **sciatic and pudendal** nerves arise from the **sacral plexus (L4–S4)**.",
      "lectureSource": "Major nerve plexuses 2026.pdf",
      "planOrder": 17.5,
      "lectureTitle": "17. Major Nerve Plexuses",
      "origin": "Final"
    },
    {
      "id": "s1_c28",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "category": "Pathology & Clinical",
      "emoji": "🦠",
      "title": "Poliomyelitis (Poliovirus)",
      "buzzwords": "**Enterovirus (+ssRNA)**, **fecal-oral**, children <5 yrs. **Asymmetric acute flaccid paralysis (AFP)** with **absent DTRs** and **PRESERVED sensation**.",
      "mechanism": "Ingestion → replicates in **tonsils & Peyer's patches** → viremia → invades CNS (<1% paralytic) → destroys **Anterior Horn Cells** (Spinal polio: asymmetric LL > UL weakness, foot drop) & **medullary motor nuclei** (Bulbar polio: CN IX, X, XII → dysphagia, weak cough, **respiratory failure**).",
      "outcome": "**Gold Standard Dx:** **2 stool specimens ≥24h apart within 14 days** (viral culture / RT-PCR) + immediate public health notification. CSF = lymphocytic pleocytosis, normal glucose. **Prevention:** **OPV** (live, mucosal IgA, rare VAPP risk) vs **IPV** (killed, systemic, zero VAPP). **Post-polio syndrome** decades later.",
      "examTrap": "**Polio** = **asymmetric** AFP + **normal sensation** + normal CSF glucose; **GBS** = **symmetric ascending** AFP + sensory symptoms; **Botulism** = **symmetric descending** AFP + prominent CN palsy.",
      "lectureSource": "Poliomyelitis (Polio).pdf",
      "planOrder": 18,
      "lectureTitle": "18. Poliomyelitis (Anterior Horn Cell LMN Lesion)",
      "origin": "Final"
    },
    {
      "id": "s2_c03",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Brainstem & CN",
      "category": "Anatomy & Physio",
      "emoji": "🏛️",
      "title": "Medulla Oblongata: External & Internal Anatomy",
      "buzzwords": "Length **~3 cm**. **Closed medulla** (lower, central canal) vs **Open medulla** (upper, floor of 4th ventricle). **4 cranial nerves** exit (IX, X, XI, XII).",
      "mechanism": "**Ventral surface:** **Pyramids** (CST, **90% decussate** at lower medulla) → **Pre-olivary fissure** (**CN XII** exits) → **Olive** (inferior olivary complex) → **Post-olivary fissure** (**CN IX, X, cranial XI** exit). **Dorsal:** Gracile, Cuneate, Trigeminal tubercles; Open medulla floor shows **Hypoglossal trigone, Vagal trigone, Vestibular trigone, Area postrema (vomiting center)**.",
      "outcome": "3 Internal Levels: (1) **Pyramidal decussation** (motor), (2) **Lemniscal decussation** (sensory: internal arcuate fibers → medial lemniscus), (3) **Level of Olives**.",
      "examTrap": "**CN XII** exits **anterior** to the olive (**pre-olivary sulcus**), whereas **CN IX, X, XI** exit **posterior** to the olive (**post-olivary sulcus**).",
      "lectureSource": "MEDULLA OBLONGATA1.pdf",
      "planOrder": 1,
      "lectureTitle": "01. Medulla Oblongata",
      "origin": "Mid"
    },
    {
      "id": "s2_c04",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Brainstem & CN",
      "category": "Anatomy & Physio",
      "emoji": "🌉",
      "title": "The Pons: External & Internal Anatomy",
      "buzzwords": "Length **~2.5 cm**; anterior to cerebellum. **Basilar (anterior)** part vs **Tegmentum (posterior)** part. Forms upper floor of **4th ventricle**.",
      "mechanism": "**CN V** emerges from **anterolateral pons**. At **pontomedullary junction** (medial → lateral): **CN VI, VII, VIII**. Posterior floor shows **median sulcus**, **medial eminence**, and **facial colliculus** (CN VII fibers looping over **CN VI nucleus**). Internal levels: **Lower pons** (facial colliculus, trapezoid body, spinal V) vs **Upper pons** (motor & principal sensory CN V nuclei).",
      "outcome": "Basilar pons contains **pontine nuclei** (corticopontocerebellar relay) and transverse pontocerebellar fibers forming the **middle cerebellar peduncle**.",
      "examTrap": "The **facial colliculus** on the dorsal pons is formed by **CN VII motor fibers** looping around the **abducens (CN VI) nucleus**—a lesion here causes **ipsilateral CN VI + CN VII palsy**!",
      "lectureSource": "6 The Pons.pdf",
      "planOrder": 2,
      "lectureTitle": "02. The Pons",
      "origin": "Mid"
    },
    {
      "id": "s2_c05",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Brainstem & CN",
      "category": "Anatomy & Physio",
      "emoji": "🔭",
      "title": "The Midbrain: Tectum, Tegmentum & Crus Cerebri",
      "buzzwords": "Length **~2 cm**; contains **cerebral aqueduct** (3rd → 4th ventricle). **Corpora quadrigemina:** **Superior colliculi** (visual) & **Inferior colliculi** (auditory).",
      "mechanism": "**Tectum** (posterior to aqueduct) + **Cerebral Peduncles** (anterior), divided by **Substantia Nigra** (dopamine, inhibits basal ganglia) into **Crus Cerebri** (anterior: CST, corticonuclear, corticopontine) & **Tegmentum** (posterior: **Red nucleus**, CN III/IV nuclei, **decussation of SCP**, medial/spinal/trigeminal lemnisci).",
      "outcome": "**Superior colliculus level:** **CN III** nucleus + Red nucleus. **Inferior colliculus level:** **CN IV** nucleus (decussates in superior medullary velum, exits **dorsally**) + **SCP decussation**. Aqueduct blockage → **hydrocephalus**.",
      "examTrap": "**CN IV (Trochlear)** is the ONLY cranial nerve to exit the **dorsal** brainstem and **decussate** completely—so a **nuclear** CN IV lesion causes **contralateral** superior oblique palsy!",
      "lectureSource": "5Midbrain 1.pdf",
      "planOrder": 3,
      "lectureTitle": "03. Midbrain",
      "origin": "Mid"
    },
    {
      "id": "s2_c16",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Brainstem & CN",
      "category": "Pathology & Clinical",
      "emoji": "🎯",
      "title": "Brainstem Syndromes: Midbrain & Pons",
      "buzzwords": "**Crossed Hemiplegia:** Ipsilateral CN palsy + Contralateral hemiplegia. **CPA tumor** = **CN V, VII, VIII**.",
      "mechanism": "**Weber (Midbrain, PCA branch):** Ipsilateral **CN III** (ptosis, dilated pupil, ophthalmoplegia) + Contralateral hemiplegia. **Millard-Gubler (Ventral Pons):** Ipsilateral **CN VI & VII** + Contralateral hemiplegia. **Foville (Basilar perforators/tegmentum):** Ipsilateral **CN VI, VII** + Contralateral hemiplegia. **Cestan-Chenais:** Contralateral hemiplegia/pain-temp loss + Ipsilateral ataxia, palatal/laryngeal palsy, Horner's.",
      "outcome": "**Pontocerebellar Angle (CPA) Syndrome:** Compresses **CN V, VII, VIII** → **hearing loss, tinnitus, vertigo, ataxia, facial weakness**.",
      "examTrap": "In **CPA syndrome** (e.g., vestibular schwannoma), look for the triad of **CN VIII** (hearing loss/tinnitus/vertigo) + **CN VII** (facial weakness) + **CN V** + **cerebellar ataxia**.",
      "lectureSource": "6 The Pons.pdf",
      "planOrder": 3.5,
      "lectureTitle": "03. Brainstem Syndromes (Midbrain & Pons)",
      "origin": "Mid"
    },
    {
      "id": "s2_c06",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Brainstem & CN",
      "category": "Anatomy & Physio",
      "emoji": "🫀",
      "title": "Brainstem Physiology: Vital Centers & Brainstem Reflexes",
      "buzzwords": "Origin of **CN III–XII**. Medulla houses **vital cardiac, vasomotor, respiratory, vomiting, deglutition** centers. **Periaqueductal gray (PAG)** = endogenous opioids.",
      "mechanism": "**Vasomotor:** Pressor area (glutamatergic, tonic vasoconstrictor tone) vs Depressor area (CVLM, inhibits pressor). **Cardiac parasympathetic:** **Nucleus ambiguus** → vagus → ↓HR. **Respiration:** Medullary **DRG/VRG** (automatic) + Pontine **Pneumotaxic & Apneustic** centers. **Reflexes:** Pupillary/Accommodation (II, III); Corneal (V, VII); Gag (IX, X); Cough (X); Oculocephalic (III, VI, VIII).",
      "outcome": "**Oculocephalic (Doll's eye)** & **Oculovestibular (cold caloric)** reflexes test intact brainstem (**CN III, IV, VI, VIII**) in comatose patients.",
      "examTrap": "The **Nucleus Ambiguus** (medulla) supplies **motor** fibers to CN IX/X (pharynx/larynx) AND **parasympathetic** cardioinhibitory fibers to the heart!",
      "lectureSource": "functions of brain stem.pdf",
      "planOrder": 4,
      "lectureTitle": "04. Functions of the Brainstem",
      "origin": "Mid"
    },
    {
      "id": "s2_c07",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Brainstem & CN",
      "category": "Anatomy & Physio",
      "emoji": "⏰",
      "title": "Reticular Formation & Reticular Activating System (RAS)",
      "buzzwords": "Core brainstem network: **Median (Raphe nuclei — serotonin/pain modulation)**, **Medial (magnocellular)**, **Lateral (parvocellular)**. **RAS** = consciousness & arousal.",
      "mechanism": "**RAS** receives rich collaterals from **spinothalamic (slow pain)**, trigeminal, auditory, visual pathways → projects via **intralaminar/midline thalamic nuclei** diffusely to neocortex → **wakefulness & alertness**. **Motor tone:** **Pontine** (medial) reticulospinal = **excitatory** to extensors; **Medullary** (lateral) reticulospinal = **inhibitory**.",
      "outcome": "**RAS lesion** (tumor/hemorrhage) → **prolonged sleep / coma**. **Raphe nuclei** (serotonin) inhibit pain transmission in **substantia gelatinosa** (endogenous analgesia).",
      "examTrap": "**Slow pain** pathways send the **richest** collaterals to the **RAS** (non-specific arousal), whereas classic lemniscal pathways are modality-specific.",
      "lectureSource": "Reticular_Formation_white.pdf",
      "planOrder": 5,
      "lectureTitle": "05. Seminar 02: Reticular Formation",
      "origin": "Mid"
    },
    {
      "id": "s2_c01",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Brainstem & CN",
      "category": "Anatomy & Physio",
      "emoji": "🧬",
      "title": "CNS Embryology I: Neurulation, Spinal Cord & Neural Tube Defects",
      "buzzwords": "**3rd week:** Neural plate & groove appear. **4th week:** **Neurulation** begins. Cranial **2/3** = brain; Caudal **1/3** = spinal cord.",
      "mechanism": "Neural tube 3 layers: **Ventricular zone** (neurons + macroglia), **Mantle zone** (gray matter/neuroblasts), **Marginal zone** (white matter). **Sulcus limitans** separates **Alar plate** (dorsal/sensory) from **Basal plate** (ventral/motor). **Dura** = mesenchyme; **Pia/Arachnoid (leptomeninges)** + **DRG** = **neural crest**. Cord ascends: 24wk = **S1**, Neonate = **L2/L3**, Adult = **L1**.",
      "outcome": "**Spina bifida occulta:** absent vertebral arch, **tuft of hair**, cord normal. **Spina bifida cystica:** **meningocele** (meninges) vs **meningomyelocele** (meninges + cord). **Myeloschisis:** most severe, open neural folds → permanent paralysis.",
      "examTrap": "**Alar plate** = **dorsal/sensory**; **Basal plate** = **ventral/motor**; **Leptomeninges (pia + arachnoid)** arise from **neural crest**, NOT mesenchyme (dura).",
      "lectureSource": "Development of CNSI 2026 1.pdf",
      "planOrder": 6,
      "lectureTitle": "06. Development of CNS - Part I",
      "origin": "Mid"
    },
    {
      "id": "s2_c02",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Brainstem & CN",
      "category": "Anatomy & Physio",
      "emoji": "👶",
      "title": "CNS Embryology II: Brain Vesicles, Pituitary & Brain Anomalies",
      "buzzwords": "3 Primary vesicles (**Prosencephalon, Mesencephalon, Rhombencephalon**) → 5th week **5 Secondary vesicles**. **Pituitary** has dual ectodermal origin.",
      "mechanism": "**Telencephalon** → cerebral hemispheres (falx cerebri from mesenchyme). **Diencephalon** → thalamus, hypothalamus, epithalamus, pineal. **Mesencephalon** → midbrain + **cerebral aqueduct**. **Metencephalon** → **pons + cerebellum**. **Myelencephalon** → **medulla**. **Pituitary:** **Rathke's pouch** (stomodeum roof → adenohypophysis) + **neurohypophyseal diverticulum** (diencephalon).",
      "outcome": "CSF exits 4th ventricle via **Foramen of Magendie** (median) & **Foramina of Luschka** (lateral). Anomalies: **Anencephaly (meroencephaly)**, **Acrania**, **Meningoencephalocele**, **Arnold-Chiari malformation**, **Hydrocephalus**.",
      "examTrap": "**Pons + Cerebellum** both derive from the **Metencephalon** (not myelencephalon, which forms ONLY the **medulla**); **Midbrain** does NOT divide into secondary vesicles.",
      "lectureSource": "Development of CNSII 2026 1.pdf",
      "planOrder": 7,
      "lectureTitle": "07. Development of CNS - Part II",
      "origin": "Mid"
    },
    {
      "id": "s2_c08",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Brainstem & CN",
      "category": "Anatomy & Physio",
      "emoji": "🌳",
      "title": "Cerebellum Anatomy, Peduncles & Deep Nuclei",
      "buzzwords": "**150 g** in posterior fossa behind 4th ventricle. **Arbor vitae** (white core). **4 Deep Nuclei** (lateral → medial): **Dentate, Emboliform, Globose, Fastigial**.",
      "mechanism": "**Superior Peduncle (SCP):** Main **efferent** (Dentate/Emboliform/Globose → decussate in midbrain → contralateral **Red nucleus & Thalamus**). **Middle Peduncle (MCP):** Largest, **afferent** from contralateral **pontine nuclei**. **Inferior Peduncle (ICP):** **Restiform** (afferent: Posterior SCT, Cuneo-, Reticulo-, Olivocerebellar) + **Juxtarestiform** (efferent: Fastigial-vestibular).",
      "outcome": "**Dentate nucleus** (largest, most lateral) → Dentothalamic & Dentorubral tracts via **SCP**. **Vermis** = axial/trunk; **Intermediate** = hands/feet; **Lateral hemisphere** = motor planning.",
      "examTrap": "The **Middle Cerebellar Peduncle (MCP)** is **purely afferent** (corticopontocerebellar), while the **Superior (SCP)** is the **primary efferent** pathway!",
      "lectureSource": "10Updated Cerebellum.pdf",
      "planOrder": 8,
      "lectureTitle": "08. Anatomy of the Cerebellum",
      "origin": "Mid"
    },
    {
      "id": "s2_c09",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Brainstem & CN",
      "category": "Anatomy & Physio",
      "emoji": "🧬",
      "title": "Cerebellar Cortex Layers, Fibers & Blood Supply",
      "buzzwords": "3 Cortical Layers: **Molecular** (outer), **Purkinje** (middle), **Granular** (inner). **Purkinje axons** = **ONLY output** of cerebellar cortex (inhibitory).",
      "mechanism": "**Molecular:** Stellate & Basket cells (**inhibitory** interneurons) + Parallel fibers (granule axons). **Purkinje:** Golgi type I flask cells + Bergmann glia → project to deep nuclei. **Granular:** Granule cells (**excitatory**) + Golgi cells. **Inputs:** **Climbing fibers** (**olivocerebellar** ONLY) vs **Mossy fibers** (all other afferents).",
      "outcome": "**Arterial Supply:** **SCA** (superior surface) & **AICA** (anterior-inferior) from **Basilar a.**; **PICA** (inferior surface) from **Vertebral a.** Venous → transverse & superior petrosal sinuses.",
      "examTrap": "**Climbing fibers** arise EXCLUSIVELY from the **inferior olivary nucleus** (olivocerebellar tract); ALL other cerebellar afferents enter as **mossy fibers**.",
      "lectureSource": "10Updated Cerebellum.pdf",
      "planOrder": 8.5,
      "lectureTitle": "08. Anatomy of the Cerebellum",
      "origin": "Mid"
    },
    {
      "id": "s2_c10",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Brainstem & CN",
      "category": "Anatomy & Physio",
      "emoji": "🧭",
      "title": "Functional Divisions of the Cerebellum",
      "buzzwords": "**Archicerebellum** (Vestibulocerebellum), **Paleocerebellum** (Spinocerebellum), **Neocerebellum** (Cerebrocerebellum). Controls **IPSILATERAL** coordination.",
      "mechanism": "**Archicerebellum (Flocculonodular lobe):** Vestibular nuclei ↔ equilibrium, posture, eye movements. **Paleocerebellum (Anterior lobe + Vermis):** Dorsal/ventral SCT → muscle tone, posture, gait. **Neocerebellum (Posterior lobe / Lateral hemispheres):** Corticopontocerebellar + Dentato-rubro-thalamo-cortical → fine skilled movement planning & timing.",
      "outcome": "**Archi lesion:** truncal/gait ataxia + nystagmus. **Paleo lesion:** hypotonia + gait ataxia. **Neo lesion:** **ipsilateral limb ataxia**, dysmetria, intention tremor, dysdiadochokinesia.",
      "examTrap": "The cerebellum controls the **IPSILATERAL** side of the body (because its pathways double-cross: CST crosses in medulla, cerebellar output crosses in midbrain and back!).",
      "lectureSource": "4_5994551409113047007.pdf",
      "planOrder": 9,
      "lectureTitle": "09. Motor Functions of the Cerebellum",
      "origin": "Mid"
    },
    {
      "id": "s2_c17",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Brainstem & CN",
      "category": "Pathology & Clinical",
      "emoji": "🥴",
      "title": "Cerebellar Syndromes (Vermal, Flocculonodular, Hemispheric)",
      "buzzwords": "Ataxia **WITHOUT muscle weakness**. **Vermis** = trunk/gait; **Lateral Hemisphere** = ipsilateral limbs.",
      "mechanism": "**Midline (Vermal) Syndrome:** **Truncal ataxia** (sitting/standing instability), trunk **titubation**, wide-based gait; **minimal limb ataxia**. **Flocculonodular:** Disequilibrium, **vertigo**, **nystagmus**, gait ataxia. **Lateral Hemispheric:** **Ipsilateral limb ataxia** (**intention tremor**, **dysmetria/past-pointing**, **dysdiadochokinesia**, dyssynergia), **scanning/staccato speech**, **hypotonia**, **pendular knee jerk**, **rebound phenomenon**.",
      "outcome": "**Pancerebellar:** Combined truncal + bilateral limb + gait + ocular + speech deficits. **Cerebellar drift** = upward/outward (vs pyramidal **pronator downward drift**).",
      "examTrap": "**Cerebellar ataxia** does NOT worsen with eye closure (**negative Romberg**), whereas **sensory ataxia (DCML)** shows a **positive Romberg**!",
      "lectureSource": "4_5994551409113047007.pdf",
      "planOrder": 10,
      "lectureTitle": "10. Disorders of the Cerebellum",
      "origin": "Mid"
    },
    {
      "id": "s2_c18",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Brainstem & CN",
      "category": "Pathology & Clinical",
      "emoji": "⏳",
      "title": "Cerebellar Disorders: Acute vs Chronic Etiologies",
      "buzzwords": "**MRI brain** = **gold standard** investigation. Etiologies stratified by **time course** (Acute, Subacute, Chronic).",
      "mechanism": "**Acute (hrs–days):** Cerebellar **stroke/hemorrhage**, post-viral **acute cerebellitis** (kids), **alcohol / phenytoin / carbamazepine** toxicity, **Wernicke's encephalopathy (thiamine)**, trauma. **Subacute (days–wks):** **Paraneoplastic** (screen for occult cancer!), abscess, obstructive hydrocephalus. **Chronic:** **MSA-C**, **SCAs, Friedreich's ataxia**, chronic alcohol, **hypothyroidism**, **Dandy-Walker**.",
      "outcome": "Screen subacute unexplained ataxia for **occult malignancy (paraneoplastic)** and check **thiamine/TSH/B12/MRI**.",
      "examTrap": "Acute ataxia + ophthalmoplegia + confusion = **Wernicke's encephalopathy** (treat with **IV thiamine** immediately before glucose!).",
      "lectureSource": "4_5994551409113047007.pdf",
      "planOrder": 10.5,
      "lectureTitle": "10. Disorders of the Cerebellum",
      "origin": "Mid"
    },
    {
      "id": "s2_c11",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Brainstem & CN",
      "category": "Anatomy & Physio",
      "emoji": "👁️",
      "title": "Cranial Nerves I–VI (Olfactory to Abducens)",
      "buzzwords": "**CN I & II** = forebrain (NOT brainstem). **CN III, IV** = midbrain. **CN V** = pons. **CN VI** = pontomedullary junction.",
      "mechanism": "**CN I:** Olfactory bulb (mitral/tufted) → lateral stria → periamygdaloid/prepiriform cortex. **CN II:** Nasal retina crosses at chiasm → **LGB** → optic radiation → Area 17. **CN III:** Motor (SR, IR, MR, IO, LPS) + **Edinger-Westphal** (GVE: sphincter pupillae, ciliary). **CN IV:** Superior oblique. **CN V:** V1 (SOF), V2 (Rotundum), V3 (Ovale, mixed: mastication). **CN VI:** Lateral rectus.",
      "outcome": "**Trigeminal Nuclei:** **Mesencephalic** (proprioception, bipolar neurons), **Main sensory** (touch/pressure), **Spinal** (pain/temp), **Motor** (mastication).",
      "examTrap": "**CN V3 (Mandibular)** exits **foramen ovale** and is the ONLY trigeminal division with **motor** fibers (muscles of mastication + tensor tympani/palati).",
      "lectureSource": "cranial nerves.pdf",
      "planOrder": 11,
      "lectureTitle": "11. Cranial Nerves I",
      "origin": "Final"
    },
    {
      "id": "s2_c12",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Brainstem & CN",
      "category": "Anatomy & Physio",
      "emoji": "😀",
      "title": "Cranial Nerve VII (Facial Nerve): Course & Branches",
      "buzzwords": "Mixed (Motor, Taste, Parasympathetic). Exits brainstem at **CPA** (motor root + **nervus intermedius**) → **Internal Acoustic Meatus** → **Stylomastoid foramen**.",
      "mechanism": "**Nuclei (Pons):** Motor nucleus (2nd pharyngeal arch: facial expression, stapedius, post. digastric, stylohyoid), **Superior salivatory** (GVE), **Nucleus solitarius** (taste ant. 2/3 tongue), Spinal V. **In facial canal:** **Greater petrosal** (→ pterygopalatine ganglion → lacrimal), **Nerve to stapedius**, **Chorda tympani** (joins lingual n. → ant 2/3 taste + submandibular/sublingual glands).",
      "outcome": "Exits stylomastoid foramen → **parotid gland** (superficial to ECA/retromandibular vein) → 5 terminal branches (**Temporal, Zygomatic, Buccal, Mandibular, Cervical**).",
      "examTrap": "**Chorda tympani** travels through the middle ear to join the **lingual nerve (V3)**—carrying **taste** from anterior 2/3 of tongue and **parasympathetics** to submandibular/sublingual glands.",
      "lectureSource": "4_6039421297526579317.pdf",
      "planOrder": 12,
      "lectureTitle": "12. Cranial Nerves II",
      "origin": "Final"
    },
    {
      "id": "s2_c13",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Brainstem & CN",
      "category": "Anatomy & Physio",
      "emoji": "🗣️",
      "title": "Cranial Nerves IX & X (Glossopharyngeal & Vagus)",
      "buzzwords": "Both exit **post-olivary fissure** → **middle compartment of Jugular Foramen** → carotid sheath.",
      "mechanism": "**CN IX:** **Nucleus ambiguus** (**stylopharyngeus** ONLY), **Inferior salivatory** (lesser petrosal → **otic ganglion** → **parotid**), **Solitarius** (taste/sensation **posterior 1/3 tongue**, pharynx, **carotid sinus/body**). **CN X:** **Nucleus ambiguus** (all pharynx except stylopharyngeus; all palate except tensor palati; all larynx), **Dorsal motor nucleus** (thoracoabdominal viscera to left colic flexure).",
      "outcome": "**Vagus laryngeal branches:** **External laryngeal** → **cricothyroid** ONLY; **Internal laryngeal** → sensation above vocal cords; **Recurrent laryngeal** (Rt hooks subclavian, Lt hooks aortic arch) → all other intrinsic laryngeal muscles + sensation below cords.",
      "examTrap": "In **CN IX** vs **CN X** motor supply: **Stylopharyngeus** = **CN IX**; **Tensor veli palatini** = **CN V3**; **Cricothyroid** = **External laryngeal (CN X)**; all other intrinsic larynx = **Recurrent laryngeal (CN X)**.",
      "lectureSource": "4_6039421297526579317.pdf",
      "planOrder": 12.5,
      "lectureTitle": "12. Cranial Nerves II",
      "origin": "Final"
    },
    {
      "id": "s2_c19",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Brainstem & CN",
      "category": "Pathology & Clinical",
      "emoji": "😶",
      "title": "Cranial Nerves VII, IX & X Clinical Lesions",
      "buzzwords": "**Bell's palsy** = LMN CN VII (entire ipsilateral face). **CN X lesion** = **uvula deviates to NORMAL side**.",
      "mechanism": "**CN VII UMN:** Contralateral **lower face** only (forehead spared). **CN VII LMN:** **Entire ipsilateral face** (at **facial colliculus** + CN VI; at **CPA** + CN VIII; in **facial canal/stylomastoid foramen** = Bell's palsy). **CN IX Lesion:** **Loss of gag reflex (afferent)** + loss of taste/sensation **posterior 1/3 tongue**. **CN X Lesion:** Dysphagia, nasal regurgitation, **uvula deviates to NORMAL side**, loss of cough reflex, **hoarseness**.",
      "outcome": "Remember: **CN X** palatal palsy pulls the uvula **away** from the lesion (toward the intact side), whereas **CN XII** tongue palsy deviates the tongue **toward** the lesion.",
      "examTrap": "**Uvula** deviates **AWAY** from a **CN X** lesion (to the normal side), whereas the **tongue** deviates **TOWARD** a **CN XII** lesion!",
      "lectureSource": "4_6039421297526579317.pdf",
      "planOrder": 12.8,
      "lectureTitle": "12. Cranial Nerves Clinical Lesions",
      "origin": "Final"
    },
    {
      "id": "s2_c14",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Brainstem & CN",
      "category": "Anatomy & Physio",
      "emoji": "⚡",
      "title": "Autonomic Nervous System (ANS): Outflows & Receptors",
      "buzzwords": "**Two-neuron chain** (vs 1-neuron somatic). **Sympathetic:** **T1–L2** (short pre, long post). **Parasympathetic:** **CN III, VII, IX, X & S2–S4** (long pre, short post).",
      "mechanism": "**Cholinergic (ACh):** ALL preganglionic fibers (**Nn**), ALL parasympathetic postganglionic (**M**), somatic motor (**Nm**), AND **sympathetic postganglionic to eccrine sweat glands**. **Adrenergic (NE):** Most sympathetic postganglionic; **Adrenal medulla** = modified ganglion releasing **Epinephrine > NE**.",
      "outcome": "**α1:** vasoconstriction, **mydriasis**, sphincter contraction. **α2:** presynaptic ↓NE, ↓insulin. **β1:** ↑HR, ↑AV conduction, ↑contractility, ↑renin. **β2:** **bronchodilation**, uterine/vascular relaxation. **β3:** lipolysis, detrusor relaxation. **M2:** ↓HR/AV. **M3:** ↑glands, smooth muscle contraction.",
      "examTrap": "Sympathetic postganglionic fibers to **eccrine sweat glands** release **Acetylcholine (ACh)** on muscarinic receptors—NOT norepinephrine!",
      "lectureSource": "ANS.pdf",
      "planOrder": 13,
      "lectureTitle": "13. Seminar 05: Autonomic Nervous System (ANS)",
      "origin": "Final"
    },
    {
      "id": "s2_c15",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Brainstem & CN",
      "category": "Anatomy & Physio",
      "emoji": "⚖️",
      "title": "ANS Organ Effects: Sympathetic vs Parasympathetic",
      "buzzwords": "**Sympathetic** = Fight or Flight. **Parasympathetic** = Rest & Digest. Integrated by **Hypothalamus** & brainstem (**NTS**).",
      "mechanism": "**Eye:** Symp = **mydriasis (α1)**, far vision (**β2**); Para = **miosis**, near accommodation. **Heart:** Symp = ↑HR/contractility (**β1**); Para = ↓HR/AV (**M2**). **Bronchi:** Symp = dilation (**β2**); Para = constriction/secretion (**M3**). **GI:** Symp = ↓motility, sphincter contraction (**α1**); Para = ↑motility/secretion.",
      "outcome": "**Bladder:** Para **contracts detrusor (M3)** & relaxes outlet (voiding); Symp **relaxes detrusor (β3)** & contracts outlet (**α1**, retention). **Sexual:** Para = **erection**; Symp = **ejaculation (α1)**.",
      "examTrap": "Remember **\"Point and Shoot\"**: **P**arasympathetic = **P**oint (erection), **S**ympathetic = **S**hoot (emission/ejaculation via α1).",
      "lectureSource": "ANS.pdf",
      "planOrder": 13.5,
      "lectureTitle": "13. Seminar 05: Autonomic Nervous System (ANS)",
      "origin": "Final"
    },
    {
      "id": "s2_c20",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Brainstem & CN",
      "category": "Pharmacology",
      "emoji": "💊",
      "title": "ANS & RAS Clinical Pharmacology",
      "buzzwords": "**Atropine** (muscarinic blocker). **Salbutamol** (β2 agonist). **Nonselective β-blockers** precipitate asthma. **Benzos/Barbiturates** inhibit **RAS**.",
      "mechanism": "**Atropine:** Competitive **muscarinic** antagonist → blocks vagal **M2** on SA node → **tachycardia**; does **NOT** block ganglionic **Nn** receptors. **β2 Agonists (Salbutamol/Albuterol):** Relax bronchial smooth muscle → treat bronchospasm. **Nonselective β-blockers:** Block **β2** → dangerous **bronchospasm** in asthma. **Benzodiazepines & Barbiturates:** Inhibit synaptic transmission in **RAS** → sedation, hypnosis, anesthesia.",
      "outcome": "In asthmatic/COPD patients needing cardiac rate control, prefer **β1-selective blockers** (remembering selectivity is dose-dependent) over nonselective β-blockers.",
      "examTrap": "**Atropine** blocks **muscarinic (M)** receptors at target organs, NOT **nicotinic (Nn)** receptors in autonomic ganglia or **Nm** at the NMJ!",
      "lectureSource": "ANS.pdf",
      "planOrder": 13.9,
      "lectureTitle": "13. ANS & RAS Pharmacology",
      "origin": "Final"
    },
    {
      "id": "s3_c01",
      "stageId": "stage_3",
      "stageTag": "Stage 3: Cerebrum & Psych",
      "category": "Anatomy & Physio",
      "emoji": "🗺️",
      "title": "Cerebral Lobes, Main Sulci, Gyri & Homunculus",
      "buzzwords": "**Central sulcus** (frontal/parietal), **Lateral sulcus** (temporal below frontal/parietal), **Parieto-occipital sulcus**, **Calcarine sulcus** (visual).",
      "mechanism": "**Lateral:** Precentral (motor), Postcentral (sensory), Inferior frontal (Broca), Superior temporal (auditory), Supramarginal/Angular (inf. parietal). **Medial:** Paracentral lobule, Cingulate, Precuneus, Cuneus, Lingual. **Ventral:** Parahippocampal + uncus. **Homunculus:** Body **inverted**; tongue, larynx, and hands have largest representation.",
      "outcome": "Gyri & sulci fold cortex to maximize surface area; functional areas map specific motor/sensory/language processing.",
      "examTrap": "The **Paracentral lobule** on the **medial** hemisphere is the continuation of BOTH precentral and postcentral gyri—controlling the **contralateral leg/foot** and **bladder/bowel**!",
      "lectureSource": "BRAIN SULCI.pdf",
      "planOrder": 1,
      "lectureTitle": "01. Lobes, Sulci & Gyri of the Brain",
      "origin": "Mid"
    },
    {
      "id": "s3_c03",
      "stageId": "stage_3",
      "stageTag": "Stage 3: Cerebrum & Psych",
      "category": "Anatomy & Physio",
      "emoji": "🎯",
      "title": "Functional Localization: Frontal Lobe (7 Areas)",
      "buzzwords": "**Area 4** (Motor), **Area 6** (Premotor/SMA), **Area 8** (Frontal Eye Field), **Areas 44/45** (Broca), **Exner's** (Writing), **Prefrontal (9–12)**, **Paracentral**.",
      "mechanism": "**Area 4:** Irritative → **Jacksonian march**; Destructive → contralateral monoplegia. **Area 6:** Plans/programs → lesion causes **apraxia**. **Area 8:** Voluntary saccades to **opposite** side → destructive lesion causes **eyes to deviate TOWARD lesion**. **Broca (44/45):** Non-fluent **motor aphasia** (comprehension intact). **Exner (Area 6):** **Agraphia**.",
      "outcome": "**Prefrontal (9–12):** Personality, judgment, inhibits primitive reflexes (**grasp/groping**). **Paracentral:** Contralateral leg weakness + **urinary/fecal incontinence**.",
      "examTrap": "**Frontal Eye Field (Area 8)** destructive lesion → eyes look **TOWARD** the lesion (away from hemiplegia); irritative seizure → eyes look **AWAY** from the focus!",
      "lectureSource": "functional localization of the brain.pdf",
      "planOrder": 2,
      "lectureTitle": "02. Functional Localization of the Brain",
      "origin": "Mid"
    },
    {
      "id": "s3_c04",
      "stageId": "stage_3",
      "stageTag": "Stage 3: Cerebrum & Psych",
      "category": "Anatomy & Physio",
      "emoji": "✋",
      "title": "Functional Localization: Parietal Lobe (4 Areas)",
      "buzzwords": "**Areas 1,2,3** (Primary sensory), **Areas 5,7** (Sensory association), **Area 39** (Angular gyrus), **Area 40** (Supramarginal gyrus).",
      "mechanism": "**Areas 1,2,3:** Cortical sensations (2-pt discrimination, tactile localization, **graphesthesia**); irritative → sensory Jacksonian march. **Area 5:** **Astereognosis** (can't ID object by touch). **Area 7 (Right/Non-dominant):** **Left hemisensory neglect** & constructional apraxia. **Area 39 (Dominant):** **Alexia**, **Gerstmann syndrome**. **Area 40 (Dominant):** **Ideomotor apraxia**, **conduction aphasia** (poor repetition).",
      "outcome": "**Gerstmann Syndrome (Area 39):** **Agraphia + Acalculia + Finger agnosia + Right-left disorientation**.",
      "examTrap": "**Conduction aphasia** (fluent speech + intact comprehension + **impaired repetition**) localizes to the **supramarginal gyrus (Area 40) / arcuate fasciculus**.",
      "lectureSource": "functional localization of the brain.pdf",
      "planOrder": 2.1,
      "lectureTitle": "02. Functional Localization of the Brain",
      "origin": "Mid"
    },
    {
      "id": "s3_c05",
      "stageId": "stage_3",
      "stageTag": "Stage 3: Cerebrum & Psych",
      "category": "Anatomy & Physio",
      "emoji": "👂",
      "title": "Functional Localization: Temporal & Occipital Lobes",
      "buzzwords": "**Areas 41/42** (Heschl's auditory), **Area 22** (Wernicke), **Area 37** (Fusiform), **Area 28** (Entorhinal), **Area 34** (Olfactory), **Area 17** (Striate visual), **18/19** (Visual assoc).",
      "mechanism": "**41/42:** Bilateral input → unilateral lesion = mild loss; bilateral = cortical deafness. **Wernicke (22):** **Fluent meaningless speech + poor comprehension + poor repetition**. **Area 37:** **Prosopagnosia** (can't recognize faces). **Area 28:** Early **Alzheimer's** (anterograde amnesia). **Area 34 (Uncus):** **Uncinate fits** (olfactory hallucinations, **bypasses thalamus**). **Area 17:** Contralateral **homonymous hemianopia (± macular sparing)**.",
      "outcome": "**Areas 18/19:** Visual agnosia, formed visual hallucinations, and loss of **smooth pursuit** eye movements.",
      "examTrap": "**Olfaction (Area 34)** is the ONLY sensory modality that reaches primary cortex **WITHOUT an initial thalamic relay**; **macular sparing** occurs in **PCA/Area 17** strokes.",
      "lectureSource": "functional localization of the brain.pdf",
      "planOrder": 2.2,
      "lectureTitle": "02. Functional Localization of the Brain",
      "origin": "Mid"
    },
    {
      "id": "s3_c02",
      "stageId": "stage_3",
      "stageTag": "Stage 3: Cerebrum & Psych",
      "category": "Anatomy & Physio",
      "emoji": "🕸️",
      "title": "Cerebral White Matter: Commissural, Association & Projection",
      "buzzwords": "**Commissural** (between hemispheres), **Association** (within same hemisphere), **Projection** (cortex ↔ thalamus/brainstem/cord).",
      "mechanism": "**Corpus Callosum** (largest commissure: Rostrum, Genu, Body, Splenium; **Tapetum** forms roof of posterior horn of lateral ventricle). **Anterior Commissure** (temporal lobes/olfactory). **Posterior Commissure** (pupillary light reflex!). **Fornix** (hippocampus → mammillary bodies; **commissural + association**). **Long Association:** Superior/Inferior Longitudinal Fasciculus, Uncinate, Cingulum.",
      "outcome": "**Internal Capsule** (anterior limb, genu, posterior limb, retrolenticular) + **Corona Radiata** form the main projection pathway.",
      "examTrap": "The **Posterior Commissure** connects **pupillary light reflex** nuclei (injury impairs light reflex), and the **Fornix** contains BOTH **commissural and association** fibers!",
      "lectureSource": "4WHITE MATTER UPDATED.pdf",
      "planOrder": 3,
      "lectureTitle": "03. TBL 02: White Matter of the Cerebral Cortex",
      "origin": "Mid"
    },
    {
      "id": "s3_c06",
      "stageId": "stage_3",
      "stageTag": "Stage 3: Cerebrum & Psych",
      "category": "Anatomy & Physio",
      "emoji": "🌡️",
      "title": "Diencephalon Anatomy & Functions (Thalamus, Hypothalamus, Pineal)",
      "buzzwords": "Surrounds **3rd ventricle**. 4 parts: **Thalamus (4/5)**, **Hypothalamus (2% volume)**, **Subthalamus**, **Epithalamus (Habenula + Pineal)**.",
      "mechanism": "**Thalamus:** Relay for all senses except smell (**VPL/VPM** = somatic, **LGB** = vision, **MGB** = hearing, **VA/VL** = motor, **Anterior** = Papez/limbic, **Intralaminar** = RAS arousal, **Mediodorsal** = prefrontal). **Hypothalamus:** **Anterior/Medial** = Parasympathetic, heat loss, sleep; **Posterior/Lateral** = Sympathetic, heat gain, waking; **SCN** = biological clock; **Lateral** = hunger; **Ventromedial** = satiety.",
      "outcome": "**Supraoptic/Paraventricular** → **ADH & Oxytocin**. **Pinealocytes** secrete **melatonin** in darkness; **corpora arenacea (brain sand)** calcify with age.",
      "examTrap": "**Ventromedial** hypothalamus = **Satiety** center (lesion → **hyperphagia/obesity**); **Lateral** hypothalamus = **Hunger** center (lesion → **anorexia**).",
      "lectureSource": "Functions_of_the_Diencephalon_Updated.pdf",
      "planOrder": 4,
      "lectureTitle": "04–05. Diencephalon & Functions",
      "origin": "Mid"
    },
    {
      "id": "s3_c10",
      "stageId": "stage_3",
      "stageTag": "Stage 3: Cerebrum & Psych",
      "category": "Pathology & Clinical",
      "emoji": "⚡",
      "title": "Thalamic Syndromes (Dejerine–Roussy & Sensory/Motor)",
      "buzzwords": "#1 cause = **PCA vascular stroke**. **Dejerine–Roussy** = **delayed severe contralateral burning pain** + **allodynia** + **hyperalgesia**.",
      "mechanism": "**VPL/VPM lesion:** Contralateral **hemisensory loss** (all modalities: superficial + deep, face + body) ± sensory ataxia. **Dejerine–Roussy (Thalamic Pain):** Initial contralateral sensory loss → weeks/months later develops refractory **burning pain**, **allodynia** (pain to light touch), **hyperalgesia**. **VA/VL lesion:** Contralateral tremor, choreoathetosis, ataxia. **Mediodorsal/Anterior:** Amnesia, apathy.",
      "outcome": "Thalamic pain is persistent and difficult to treat (requires neuropathic pain modulators rather than standard analgesics).",
      "examTrap": "A stroke causing **contralateral loss of ALL sensory modalities (face + body)** followed weeks later by **severe burning pain on light touch (allodynia)** = **Dejerine–Roussy (Thalamic) syndrome**.",
      "lectureSource": "disorders of disephalon.pdf",
      "planOrder": 6,
      "lectureTitle": "06. Disorders & Lesions of the Diencephalon",
      "origin": "Final"
    },
    {
      "id": "s3_c11",
      "stageId": "stage_3",
      "stageTag": "Stage 3: Cerebrum & Psych",
      "category": "Pathology & Clinical",
      "emoji": "💥",
      "title": "Hypothalamic, Subthalamic & Pineal Disorders",
      "buzzwords": "**STN stroke** → **Contralateral Hemiballismus**. **VMN lesion** → **Hypothalamic obesity**. **ADH loss** → **Central Diabetes Insipidus**.",
      "mechanism": "**Subthalamus (STN) lesion:** Sudden, violent, involuntary **flinging proximal movements** (**contralateral hemiballismus**). **Hypothalamus:** **Central DI** (polyuria, polydipsia), **Hypothalamic obesity** (VMN hyperphagia), **SCN** (sleep-wake disorders), **Mammillary bodies** (anterograde amnesia), ANS/temperature dysregulation. **Pineal:** **Seasonal Affective Disorder (SAD)** (↓melatonin in winter), **DSPS**.",
      "outcome": "Always suspect a **contralateral subthalamic nucleus (STN)** lacunar stroke (or nonketotic hyperglycemia) in acute **hemiballismus**.",
      "examTrap": "A **left** subthalamic nucleus stroke produces **RIGHT-sided** violent proximal flinging movements (**contralateral hemiballismus**).",
      "lectureSource": "disorders of disephalon.pdf",
      "planOrder": 6.5,
      "lectureTitle": "06. Disorders & Lesions of the Diencephalon",
      "origin": "Final"
    },
    {
      "id": "s3_c07",
      "stageId": "stage_3",
      "stageTag": "Stage 3: Cerebrum & Psych",
      "category": "Anatomy & Physio",
      "emoji": "⚙️",
      "title": "Basal Ganglia Anatomy & Motor Pathways (Direct/Indirect)",
      "buzzwords": "**Striatum** (Caudate + Putamen) = main input. **Lentiform** = Putamen + Globus Pallidus. **GPi / SNr** = inhibitory output to thalamus. **NO direct cord connection**.",
      "mechanism": "**Direct Pathway (Facilitates):** Cortex → Striatum (D1+) → **inhibits GPi/SNr** → **releases Thalamus** → ↑movement. **Indirect Pathway (Inhibits):** Cortex → Striatum (D2-) → inhibits GPe → disinhibits **STN** → excites **GPi/SNr** → **inhibits Thalamus** → ↓unwanted movement. **Hyperdirect:** Cortex → STN → GPi (rapid brake). **Dopamine (SNc):** D1 excites direct + D2 inhibits indirect → **promotes movement**.",
      "outcome": "Basal ganglia prepare **axial/proximal posture** before Area 4 executes distal skilled movements.",
      "examTrap": "**Dopamine** from SNc facilitates movement via BOTH pathways: it **excites** the **Direct** pathway (**D1**) and **inhibits** the **Indirect** pathway (**D2**).",
      "lectureSource": "Disorders of basal ganglia.pdf",
      "planOrder": 7,
      "lectureTitle": "07. Basal Ganglia",
      "origin": "Final"
    },
    {
      "id": "s3_c12",
      "stageId": "stage_3",
      "stageTag": "Stage 3: Cerebrum & Psych",
      "category": "Pathology & Clinical",
      "emoji": "👴",
      "title": "Parkinson's Disease (PD) & Drug-Induced Parkinsonism",
      "buzzwords": "Loss of **SNc dopaminergic neurons** + **Lewy bodies (α-synuclein/ubiquitin)** → **↓DA + relative ↑ACh dominance**. **TRAP** features.",
      "mechanism": "↓DA → ↓Direct pathway + ↑Indirect pathway → excessive thalamic inhibition. **Motor (TRAP):** **Tremor** (resting, **4–6 Hz pill-rolling**, asymmetric, ↓with movement), **Rigidity** (**lead-pipe / cogwheel**), **Akinesia/Bradykinesia** (shuffling gait, mask face, hypophonia), **Postural instability**. **Drug-induced:** **Antipsychotics, metoclopramide** (D2 block), **reserpine**, **methyldopa**.",
      "outcome": "Diagnosis is **clinical** (bradykinesia + resting tremor/rigidity + good L-dopa response). Death often from **bronchopneumonia/immobility**.",
      "examTrap": "**Parkinson's tremor** is a **4–6 Hz RESTING (pill-rolling) tremor** that **decreases** with voluntary movement—unlike **cerebellar intention tremor** (worsens near target)!",
      "lectureSource": "Parkinsonism Dr.pdf",
      "planOrder": 8,
      "lectureTitle": "08. Disorders of the Basal Ganglia (Parkinsonism, Chorea)",
      "origin": "Final"
    },
    {
      "id": "s3_c13",
      "stageId": "stage_3",
      "stageTag": "Stage 3: Cerebrum & Psych",
      "category": "Pathology & Clinical",
      "emoji": "💃",
      "title": "Hyperkinetic Movement Disorders (Chorea, Dystonia, Tics, Tremor, Myoclonus)",
      "buzzwords": "**Chorea** (dance-like + motor impersistence). **Dystonia** (**geste antagoniste**). **Tics** (premonitory urge, suppressible). **Asterixis** = negative myoclonus.",
      "mechanism": "**Chorea (Huntington's):** Irregular jerky movements; Rx = **VMAT2 inhibitors (tetrabenazine)**. **Dystonia:** Sustained twisting spasms (cervical, blepharospasm); Rx = **Botulinum toxin** (1st-line focal), GPi-DBS. **Tics (Tourette):** Rx = **CBIT** (1st-line), clonidine/guanfacine, aripiprazole. **Essential Tremor:** Postural/kinetic; Rx = **Propranolol or Primidone**. **Myoclonus:** Shock-like jerks; Rx = **Levetiracetam / Valproate / Clonazepam**.",
      "outcome": "**Levodopa-induced dyskinesia** → **Amantadine**; **Tardive dyskinesia** → **VMAT2 inhibitors (valbenazine/deutetrabenazine)**.",
      "examTrap": "**Essential tremor** is an **action/postural tremor** treated with **Propranolol/Primidone**; **Focal dystonia** is treated first-line with **Botulinum toxin**!",
      "lectureSource": "Disorders of basal ganglia.pdf",
      "planOrder": 8.5,
      "lectureTitle": "08. Disorders of the Basal Ganglia (Parkinsonism, Chorea)",
      "origin": "Final"
    },
    {
      "id": "s3_c18",
      "stageId": "stage_3",
      "stageTag": "Stage 3: Cerebrum & Psych",
      "category": "Pharmacology",
      "emoji": "💊",
      "title": "Antiparkinsonian Pharmacology",
      "buzzwords": "**Levodopa + Carbidopa** (mainstay). **Pramipexole/Ropinirole** (1st-line <60 yrs). **Benzhexol/Benztropine** (drug-induced parkinsonism).",
      "mechanism": "**Carbidopa/Benserazide:** Peripheral DOPA-decarboxylase inhibitor → ↓peripheral N/V & hypotension, ↑CNS L-dopa. **Non-ergot DA agonists (Pramipexole/Ropinirole):** fewer motor fluctuations (A/E: **sleepiness, ICDs**). **COMT-I (Entacapone, Tolcapone [hepatotoxic])** & **MAO-B-I (Selegiline, Rasagiline)** reduce **wearing-off**. **Amantadine:** ↑DA release + NMDA block (A/E: **livedo reticularis**).",
      "outcome": "**Diet/Interactions:** **Avoid high-protein meals** (compete with L-dopa absorption) and **Vitamin B6** (↑peripheral decarboxylation). **L-dopa psychosis** → **Clozapine / Quetiapine**.",
      "examTrap": "**Drug-induced parkinsonism** (from antipsychotics) is treated with **Anticholinergics (Benztropine/Benzhexol)**—NOT Levodopa—and avoid anticholinergics in patients **>70 yrs**!",
      "lectureSource": "Parkinsonism Dr.pdf",
      "planOrder": 9,
      "lectureTitle": "09. Drugs for Parkinsonism",
      "origin": "Final"
    },
    {
      "id": "s3_c08",
      "stageId": "stage_3",
      "stageTag": "Stage 3: Cerebrum & Psych",
      "category": "Anatomy & Physio",
      "emoji": "❤️",
      "title": "Limbic System, Papez Circuit & Motivation",
      "buzzwords": "\"Limbus\" = ring around brainstem (**allocortex**). Controls **emotion, motivation, memory, olfaction, ANS/endocrine**.",
      "mechanism": "**Cortical:** Orbitofrontal, Subcallosal, Cingulate, Parahippocampal, Uncus. **Subcortical:** Hypothalamus, Septum, Anterior thalamus, **Amygdala** (fear/affective response), **Hippocampus** (memory consolidation). **Papez Circuit:** **Hippocampus → Fornix → Mammillary bodies → Anterior Thalamus → Cingulate gyrus → Hippocampus**.",
      "outcome": "**Reward center** (lateral/ventromedial hypothalamus; DA/NE/enkephalins; blocked by chlorpromazine) vs **Punishment center** (medial periventricular hypothalamus → **sham rage**).",
      "examTrap": "**Papez circuit** links **Hippocampus ↔ Mammillary bodies ↔ Anterior Thalamic Nucleus ↔ Cingulate Gyrus** for memory and emotion.",
      "lectureSource": "44)Updated_Limbic_System_02_11_26.pdf",
      "planOrder": 10,
      "lectureTitle": "10. Limbic System",
      "origin": "Final"
    },
    {
      "id": "s3_c09",
      "stageId": "stage_3",
      "stageTag": "Stage 3: Cerebrum & Psych",
      "category": "Anatomy & Physio",
      "emoji": "🧩",
      "title": "Learning, Memory & Holistic Theory of Thought",
      "buzzwords": "**Implicit (non-declarative)** = habits/skills (striatum/cerebellum/amygdala). **Explicit (declarative)** = **Semantic** (facts, neocortex) & **Episodic** (events, prefrontal).",
      "mechanism": "**Habituation:** Repeated benign stimulus → **Ca²⁺ channel inactivation** → ↓NT release. **Sensitization:** Strong/noxious stimulus → **serotonin (5-HT)** facilitatory interneuron → ↑cAMP → ↑NT release. **Explicit Memory:** Encoding (**hippocampus**) → **Consolidation** (gene expression + **new protein synthesis** + ↑synaptic terminals) → Storage (neocortex) → Retrieval.",
      "outcome": "**Holistic Theory of Thought:** Conscious thought arises from simultaneous patterns across **cortex** (detail/shape), **thalamus**, **limbic system**, and **RAS** (general quality/pleasure/pain).",
      "examTrap": "**Long-term memory consolidation** requires **gene expression and new protein synthesis** (structural synaptic growth), whereas **habituation** is due to **Ca²⁺ channel inactivation**.",
      "lectureSource": "LEARNING_AND_MEMORY_UBCOM (2) 1.pdf",
      "planOrder": 11,
      "lectureTitle": "11. Learning & Memory",
      "origin": "Final"
    },
    {
      "id": "s3_c14",
      "stageId": "stage_3",
      "stageTag": "Stage 3: Cerebrum & Psych",
      "category": "Pathology & Clinical",
      "emoji": "⚡",
      "title": "Epilepsy & Generalized Seizures (ILAE 2025)",
      "buzzwords": "**Epilepsy:** ≥2 unprovoked seizures >24h apart (or 1 with >60% risk). **CAE:** **3 Hz spike-wave**. **JME:** **4–6 Hz polyspike-wave** + morning jerks.",
      "mechanism": "Imbalance of **↓GABA (Cl⁻)** & **↑Glutamate (Na⁺/Ca²⁺)**. **Typical Absence (CAE, 4–10y):** Brief (5–20s) staring, **no aura/no postictal confusion**, triggered by **hyperventilation**. **GTC (Grand Mal):** Tonic stiffening → clonic jerks (1–2 min, lateral tongue bite) → postictal sleep/confusion (**Todd's paralysis** if focal). **JME (12–18y):** Morning myoclonic jerks + GTCs; triggered by **sleep deprivation**.",
      "outcome": "**CAE Rx:** **Ethosuximide** (1st-line); **JME Rx:** **Levetiracetam / Valproate** (avoid Valproate in childbearing females). **AVOID Carbamazepine/Phenytoin** (worsen absence & myoclonic!).",
      "examTrap": "**Carbamazepine, Oxcarbazepine, and Phenytoin** **AGGRAVATE** **absence and myoclonic (JME)** seizures—use **Ethosuximide** (absence) or **Valproate/Levetiracetam**!",
      "lectureSource": "45)Epilepsy.pdf",
      "planOrder": 12,
      "lectureTitle": "12. Epilepsy",
      "origin": "Final"
    },
    {
      "id": "s3_c15",
      "stageId": "stage_3",
      "stageTag": "Stage 3: Cerebrum & Psych",
      "category": "Pathology & Clinical",
      "emoji": "🌩️",
      "title": "Focal Epilepsy, DRE & Status Epilepticus",
      "buzzwords": "**TLE** (#1 adult focal; **hippocampal sclerosis**): **déjà vu, rising epigastric aura, lip-smacking automatisms**. **Status Epilepticus:** **>5 min**.",
      "mechanism": "**ILAE 2025 Focal:** **FPC** (preserved consciousness), **FIC** (impaired consciousness), **FBTC** (focal-to-bilateral tonic-clonic). **Frontal (FLE):** Nocturnal clusters, bicycling/fencing, **adversive** gaze away from focus. **Occipital:** Flashes/zigzags (mimics migraine). **DRE** (30–40%): fails ≥2 ASMs → **Ketogenic diet**, **Temporal lobectomy** (70% cure), **VNS/RNS/DBS**.",
      "outcome": "**Status Epilepticus Rx:** ABCs + **IV Lorazepam / IM Midazolam** → **IV Phenytoin / Fosphenytoin / Valproate / Levetiracetam** → **Propofol / Midazolam infusion**.",
      "examTrap": "**TLE** (1–2 min + **aura + automatisms + postictal confusion**) vs **Absence** (5–20s + **NO aura + NO postictal confusion**).",
      "lectureSource": "45)Epilepsy.pdf",
      "planOrder": 12.5,
      "lectureTitle": "12. Epilepsy & Status Epilepticus",
      "origin": "Final"
    },
    {
      "id": "s3_c19",
      "stageId": "stage_3",
      "stageTag": "Stage 3: Cerebrum & Psych",
      "category": "Pharmacology",
      "emoji": "🛡️",
      "title": "Antiepileptic Drugs (ASMs): Mechanisms, Uses & Toxicities",
      "buzzwords": "**Valproate** = broad-spectrum (enzyme **inhibitor**, **spina bifida**). **Phenytoin/Carbamazepine** = enzyme **inducers**. **Ethosuximide** = **safest** (T-type Ca²⁺).",
      "mechanism": "**Na⁺ block:** Phenytoin, Carbamazepine, Valproate, Lamotrigine, Topiramate. **↑GABA:** Phenobarbital, Clonazepam, Valproate (↓GABA transaminase), Gabapentin (presynaptic Ca²⁺). **SV2A:** Levetiracetam. **T-type Ca²⁺ (thalamus):** Ethosuximide. **Non-epileptic:** Bipolar (Valproate/Carbamazepine/Lamotrigine), Trigeminal neuralgia (**Carbamazepine**), Migraine (**Valproate/Topiramate**), Eclampsia (**MgSO4**).",
      "outcome": "**Key A/Es:** **Phenytoin** (gum hyperplasia, hirsutism, osteomalacia, fetal hydantoin syndrome); **Carbamazepine** (**SIADH/hyponatremia**, agranulocytosis); **Lamotrigine** (**SJS/TEN**); **Topiramate** (**weight loss, kidney stones**).",
      "examTrap": "**Phenytoin, Carbamazepine, and Phenobarbital** are **CYP450 Inducers**, whereas **Valproate** is a **CYP450 Inhibitor** and carries the highest **neural tube defect** risk!",
      "lectureSource": "Antiepileptics 2026.pdf",
      "planOrder": 13,
      "lectureTitle": "13. Drugs Used in Epilepsy",
      "origin": "Final"
    },
    {
      "id": "s3_c17",
      "stageId": "stage_3",
      "stageTag": "Stage 3: Cerebrum & Psych",
      "category": "Pathology & Clinical",
      "emoji": "🗣️",
      "title": "Schizophrenia & Psychosis",
      "buzzwords": "Prevalence **~0.7%**. **Dopamine Hypothesis** (↑mesolimbic DA). **Positive** (delusions, auditory hallucinations) vs **Negative** (flat affect, avolition).",
      "mechanism": "Involves **Dopamine, Serotonin, and Glutamate** dysregulation; chronic cases may show mild **enlargement of cerebral ventricles/spaces** & cerebellar vermis changes. **Good prognosis:** acute onset, precipitating event, prominent affective/catatonic symptoms, female, prompt Rx. **Poor prognosis:** insidious onset, negative symptoms, family history, **high Expressed Emotion (EE)**.",
      "outcome": "Managed via **Biopsychosocial** model: **Antipsychotics** (1st/2nd gen) + psychoeducation + social/vocational rehabilitation.",
      "examTrap": "**Negative symptoms** (flat affect, social withdrawal) correlate more strongly with **poor long-term prognosis** and respond poorly to typical antipsychotics compared to positive symptoms.",
      "lectureSource": "43)_Schizophrenia CNS 20242025 4rd year.pdf",
      "planOrder": 14,
      "lectureTitle": "14. Schizophrenia",
      "origin": "Final"
    },
    {
      "id": "s3_c20",
      "stageId": "stage_3",
      "stageTag": "Stage 3: Cerebrum & Psych",
      "category": "Pharmacology",
      "emoji": "🧠",
      "title": "Antipsychotics: Typical vs Atypical, EPSEs & NMS",
      "buzzwords": "**Typical (D2 block):** Low potency (**Chlorpromazine** = more autonomic/4Cs) vs High potency (**Haloperidol** = more EPSE). **Atypical (5-HT2/D2):** **Risperidone, Olanzapine, Clozapine**.",
      "mechanism": "**EPSEs:** **Dystonia** (torticollis), **Akathisia**, **Parkinsonism** (Rx: **Benztropine**); **Tardive Dyskinesia** (late D2 supersensitivity, lip/tongue smacking; **worsened by anticholinergics** → switch to atypical / VMAT2-I). **4 Cs:** Convulsions, Corneal/lens deposits, Cardiotoxic (↑QT), Cholestatic jaundice. **Clozapine** (30% resistant cases): **agranulocytosis & seizures**.",
      "outcome": "**Neuroleptic Malignant Syndrome (NMS):** **Severe rigidity + high fever** after rapid D2 block → **Dantrolene / Diazepam** + antiparkinsonian drugs.",
      "examTrap": "**Anticholinergics (Benztropine)** treat acute **dystonia/parkinsonism** but **WORSEN Tardive Dyskinesia** (never give routinely as prophylaxis!).",
      "lectureSource": "4_5769218144656696002.pdf",
      "planOrder": 15,
      "lectureTitle": "15. Drug Therapy for Schizophrenia",
      "origin": "Final"
    },
    {
      "id": "s3_c21",
      "stageId": "stage_3",
      "stageTag": "Stage 3: Cerebrum & Psych",
      "category": "Pharmacology",
      "emoji": "☀️",
      "title": "Antidepressants: Classes, Uses & Toxicity",
      "buzzwords": "Immediate ↑**NE/5-HT** (12h) → **2-week delay** for clinical mood effect (β/5-HT2 downregulation + **BDNF**). **\"HOPA\"** = atypical depression.",
      "mechanism": "**TCAs (Imipramine, Amitriptyline):** ↓NE/5-HT uptake + **H1/M/α1 block** → narrow safety margin (atropine toxicity, arrhythmias, convulsions; **Rx: NaHCO3**). **SSRIs (Fluoxetine, Sertraline):** No autonomic/cardiac toxicity. **SNRIs (Venlafaxine):** HTN. **Bupropion:** NE/DA (smoking cessation, **NO sexual dysfunction**, ↑seizures). **Mirtazapine:** α2 blocker. **MAOIs (Phenelzine, Moclobemide):** **Cheese reaction** (tyramine → **hypertensive crisis**); **Serotonin syndrome** with SSRIs/Pethidine.",
      "outcome": "**Extra Uses:** Nocturnal enuresis (**Imipramine**), OCD/Bulimia/PTSD/Panic (**SSRIs**), Neuropathic pain (**TCAs/SNRIs**), Atypical depression (**MAOIs**).",
      "examTrap": "**TCA overdose** (arrhythmias + hypotension + convulsions) is treated with **Sodium Bicarbonate (NaHCO3)**; combining **MAOIs + SSRIs/Pethidine** causes **Serotonin Syndrome**!",
      "lectureSource": "4_5771765932141584939.pdf",
      "planOrder": 16,
      "lectureTitle": "16. Drug Therapy for Depression",
      "origin": "Final"
    },
    {
      "id": "s3_c16",
      "stageId": "stage_3",
      "stageTag": "Stage 3: Cerebrum & Psych",
      "category": "Pathology & Clinical",
      "emoji": "🌫️",
      "title": "Delirium Disorder (Acute Brain Failure)",
      "buzzwords": "**Medical emergency** (up to 40% 1-year mortality). **Acute onset (hrs–days)**, **fluctuating course** (worse at night), **impaired attention & awareness**.",
      "mechanism": "DSM-5: Acute disturbance in **attention & awareness** + additional cognitive deficit (recent memory, disorientation, **visual hallucinations**/illusions) due to medical illness, **polypharmacy (benzos, anticholinergics)**, intoxication, or withdrawal. Subtypes: **Hyperactive, Hypoactive, Mixed**.",
      "outcome": "**Workup:** Fingerstick glucose, pulse ox, ECG, BMP, CBC, UA/culture, tox screen, CXR (± head CT/MRI/LP if focal deficits). **Rx:** **Treat underlying cause** + safety + observation.",
      "examTrap": "The **hallmark** of **Delirium** is **acute, fluctuating impairment of ATTENTION & awareness** (often with **visual** hallucinations), distinguishing it from dementia/psychosis!",
      "lectureSource": "Delirium UB 4nd year.pdf",
      "planOrder": 17,
      "lectureTitle": "17. Neurocognitive Disorders & Delirium",
      "origin": "Final"
    },
    {
      "id": "s4_c01",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses",
      "category": "Anatomy & Physio",
      "emoji": "🦴",
      "title": "Bony Orbit, Extraocular Muscles & Ophthalmic Vessels",
      "buzzwords": "Eyeball = **anterior 1/3** of orbit. **Medial wall** (ethmoid) = thinnest. **Ophthalmic veins** drain to **cavernous sinus** (infection spread!).",
      "mechanism": "**Orbit walls:** Roof (frontal + lesser sphenoid), Lateral (zygomatic + greater sphenoid), Floor (maxilla/zygomatic/palatine), Medial (maxilla/lacrimal/**ethmoid**/sphenoid). **Muscles:** **CN IV** (SO), **CN VI** (LR), **CN III** (all others + LPS). **Ciliary ganglion:** Edinger-Westphal (CN III) → short ciliary nerves → sphincter pupillae & ciliary muscle. **Ophthalmic artery** (from ICA) gives **central retinal artery**.",
      "outcome": "Ophthalmic veins communicate with **facial vein** & **pterygoid plexus** → **cavernous sinus** (danger triangle of face).",
      "examTrap": "The **medial orbital wall** (lamina papyracea of ethmoid) is the **thinnest** wall and most common site for ethmoid sinusitis spread into the orbit.",
      "lectureSource": "Orbit.pdf",
      "planOrder": 1,
      "lectureTitle": "01. Orbit & Extraocular Muscles",
      "origin": "Final"
    },
    {
      "id": "s4_c02",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses",
      "category": "Anatomy & Physio",
      "emoji": "👁️",
      "title": "Anatomy of the Eyeball, Aqueous Humor & Lacrimal Apparatus",
      "buzzwords": "3 Coats: **Fibrous** (Sclera 5/6 + Cornea 1/6 [avascular]), **Uvea** (Iris, Ciliary body, Choroid), **Retina**. Normal **IOP = 9–20 mmHg**.",
      "mechanism": "**Aqueous Humor:** Produced by **ciliary body epithelium** → posterior chamber → pupil → anterior chamber → **trabecular meshwork → Canal of Schlemm** → extraocular veins (blockade → **glaucoma**). **Lacrimal Apparatus:** Lacrimal gland (superolateral orbit) → lacrimal ducts → conjunctival fornix → canaliculi → lacrimal sac → **nasolacrimal duct**.",
      "outcome": "**Vitreous humor** (~5 mL clear gel) maintains globe shape behind the lens; **ciliary muscle** alters lens convexity for accommodation.",
      "examTrap": "The **cornea** is completely **avascular** (nourished by aqueous humor & tears) and provides the main refractive power of the eye.",
      "lectureSource": "anatomy of eyeball.pdf",
      "planOrder": 2,
      "lectureTitle": "02. Anatomy of the Eyeball",
      "origin": "Final"
    },
    {
      "id": "s4_c03",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses",
      "category": "Anatomy & Physio",
      "emoji": "🔦",
      "title": "Retinal Layers, Fovea & Phototransduction",
      "buzzwords": "**10 retinal layers**. **Fovea** = **cones ONLY** (inner layers displaced laterally for max acuity). Light **HYPERPOLARIZES** photoreceptors!",
      "mechanism": "**Darkness:** High **cGMP** keeps **Na⁺ channels open** (**\"dark current\"**, RMP ≈ **−40 mV**). **Light:** Photon activates **rhodopsin** → **transducin (G-protein)** → **cGMP phosphodiesterase** → ↓cGMP → **Na⁺ channels CLOSE** → **hyperpolarization (−70 to −80 mV)**. **Horizontal cells** = lateral inhibition (contrast); **Ganglion cells** = ONLY retinal neurons firing **action potentials**.",
      "outcome": "**Rods** (peripheral retina, **rhodopsin** 505 nm, dim/B&W vision) vs **Cones** (fovea, color/high acuity). **Albinism:** absent RPE melanin → scattered light → ↓acuity (~20/100–20/200).",
      "examTrap": "Unlike almost all other sensory receptors (which depolarize), **rods and cones HYPERPOLARIZE** when stimulated by light because **cGMP drops** and **Na⁺ channels close**!",
      "lectureSource": "Retina_and_Visual_Pathway.pdf",
      "planOrder": 3,
      "lectureTitle": "03. Retina & Visual Pathway",
      "origin": "Final"
    },
    {
      "id": "s4_c09",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses",
      "category": "Pathology & Clinical",
      "emoji": "👓",
      "title": "Refractive Errors & Visual Pathway Field Defects",
      "buzzwords": "**Myopia** (nearsighted, focus **in front** of retina → **concave** lens). **Hypermetropia** (farsighted, focus **behind** retina → **convex** lens). **Astigmatism** → **cylindrical** lens.",
      "mechanism": "**Optic nerve** lesion → ipsilateral **monocular blindness**. **Optic chiasm** (nasal fibers cross) → **bitemporal hemianopia**. **Optic tract / LGB / Optic radiation / Area 17** → **contralateral homonymous hemianopia** (± **macular sparing** in Area 17/PCA stroke).",
      "outcome": "**Presbyopia:** age-related loss of lens accommodation requiring near-vision correction.",
      "examTrap": "**Myopia** = **Concave (diverging)** lens; **Hypermetropia** = **Convex (converging)** lens; **Optic chiasm** compression = **Bitemporal hemianopia**.",
      "lectureSource": "Retina_and_Visual_Pathway.pdf",
      "planOrder": 3.5,
      "lectureTitle": "03. Visual Pathway Field Defects",
      "origin": "Final"
    },
    {
      "id": "s4_c04",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses",
      "category": "Anatomy & Physio",
      "emoji": "🥕",
      "title": "Vitamin A Metabolism, Wald's Visual Cycle & Color Vision",
      "buzzwords": "**Fat-soluble**; stored in **liver stellate cells** (retinol palmitate); transported in blood bound to **RBP**. **11-cis retinal** = chromophore.",
      "mechanism": "**Wald's Visual Cycle:** Photon isomerizes **11-cis retinal → all-trans retinal** (rhodopsin → batho → lumi → meta I → **metarhodopsin II** [active] → opsin + all-trans retinal). Terminated by **rhodopsin kinase + β-arrestin**. Regenerated via **retinal isomerase** (RPE) or liver **ADH (zinc-dependent)**. **Tricolor Vision:** **Blue (445 nm, cyanopsin)**, **Green (535 nm, iodopsin)**, **Red (570 nm, porphyropsin)**.",
      "outcome": "**Dark adaptation:** Cones adapt **4× faster** (early), rods adapt longer (**25,000-fold** sensitivity by 40 min).",
      "examTrap": "Liver **alcohol dehydrogenase (ADH)** in the visual cycle requires **Zinc**; **metarhodopsin II** is the activated intermediate that triggers transducin!",
      "lectureSource": "Vitamin_A_cleaned.pdf",
      "planOrder": 4,
      "lectureTitle": "04. Seminar 04: Vitamin A (Visual Cycle)",
      "origin": "Final"
    },
    {
      "id": "s4_c10",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses",
      "category": "Pathology & Clinical",
      "emoji": "🌙",
      "title": "Vitamin A Deficiency (Nyctalopia & Xerophthalmia)",
      "buzzwords": "**Nyctalopia (night blindness)** = earliest symptom. **Bitot's spots** (triangular grey-white plaques). **Keratomalacia** → corneal ulceration & blindness.",
      "mechanism": "Malabsorption (obstructive jaundice, steatorrhea), cirrhosis (↓RBP), or malnutrition → ↓11-cis retinal → impaired **rod rhodopsin** synthesis → **prolonged dark adaptation** & night blindness. Epithelial keratinization → **xerophthalmia**, **Bitot's spots**, **follicular hyperkeratosis (phrynoderma)**.",
      "outcome": "**Bitot's spots** & early xerophthalmia are **reversible** with Vitamin A supplementation; **keratomalacia** causes permanent blindness.",
      "examTrap": "**Night blindness (nyctalopia)** is the earliest ocular sign of **Vitamin A deficiency**, followed by **Bitot's spots** and irreversible **keratomalacia**.",
      "lectureSource": "Vitamin_A_cleaned.pdf",
      "planOrder": 5,
      "lectureTitle": "05. Orbito-ocular Disorders (Vit A Def.)",
      "origin": "Final"
    },
    {
      "id": "s4_c11",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses",
      "category": "Pathology & Clinical",
      "emoji": "🚨",
      "title": "Acute Visual Loss Emergencies",
      "buzzwords": "**AACG:** painful red eye + **halos + N/V**. **Retinal detachment:** **flashes + floaters + curtain**. **CRVO:** **\"blood and thunder\"** fundus. **Optic neuritis:** **pain on eye movement + ↓color**.",
      "mechanism": "**Acute Angle-Closure Glaucoma (AACG):** blocked trabecular angle → sudden ↑IOP (emergency). **Retinal Detachment:** rhegmatogenous (tear), tractional, exudative → Rx: **laser, scleral buckle, vitrectomy**. **CRAO:** sudden profound painless monocular loss. **CRVO:** dilated tortuous veins + widespread hemorrhages. **Optic Neuritis:** young adults, **MS** association (MRI + steroids).",
      "outcome": "Any sudden vision loss, new curtain-like shadow, or painful red eye with halos/vomiting requires **urgent ophthalmic assessment**.",
      "examTrap": "**Pain on eye movement + reduced color vision** in a young adult = **Optic Neuritis (MS)**; **Painful red eye + halos + nausea** = **Acute Angle-Closure Glaucoma**!",
      "lectureSource": "Ocular_Visual_Loss_Quick_Review_٢٠٢٦١١٠٨١٥٢٣_١٨٠٤٦.pdf",
      "planOrder": 6,
      "lectureTitle": "06. Visual Failure (Acute)",
      "origin": "Final"
    },
    {
      "id": "s4_c12",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses",
      "category": "Pathology & Clinical",
      "emoji": "🌫️",
      "title": "Chronic Visual Loss (POAG, Cataract, Diabetic Retinopathy, AMD, RP)",
      "buzzwords": "**POAG:** painless **peripheral** field loss + **optic disc cupping** (irreversible). **Cataract:** lens clouding/glare (reversible). **RP:** **nyctalopia + tunnel vision**.",
      "mechanism": "**Open-angle glaucoma (POAG):** gradual peripheral loss, central spared late (IOP drops/laser/surgery). **Cataract:** **phacoemulsification + IOL**. **Diabetic Retinopathy:** microaneurysms, dot/blot hemorrhages, cotton-wool spots; **PDR** = neovascularization (anti-VEGF, PRP laser). **AMD:** **Dry** (drusen/RPE atrophy) vs **Wet** (leaky new vessels → **intravitreal anti-VEGF**). **Retinitis Pigmentosa:** inherited rod loss.",
      "outcome": "Glaucoma nerve damage is **irreversible**, whereas cataract lens opacity is **surgically reversible**.",
      "examTrap": "**Dry AMD** = **drusen** (slow central loss); **Wet AMD** = **neovascularization/bleeding** under macula (faster central loss, treated with **anti-VEGF**).",
      "lectureSource": "Ocular_Visual_Loss_Quick_Review_٢٠٢٦١١٠٨١٥٢٣_١٨٠٤٦.pdf",
      "planOrder": 6.5,
      "lectureTitle": "06. Visual Failure (Chronic)",
      "origin": "Final"
    },
    {
      "id": "s4_c06",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses",
      "category": "Anatomy & Physio",
      "emoji": "👂",
      "title": "External & Middle Ear Anatomy",
      "buzzwords": "**External canal:** outer **1/3 cartilage** (hair + ceruminous glands), inner **2/3 bone**. **Tympanic membrane:** **pars tensa** vs **pars flaccida**; **cone of light** anteroinferiorly.",
      "mechanism": "**Ear Sensory Supply:** **Auriculotemporal (V3)**, **Arnold's nerve (CN X)**, **CN VII**, **Greater auricular (C2,3)**, **Lesser occipital (C2)**. **Middle Ear Walls:** Roof (**tegmen tympani** → middle cranial fossa); Floor (**IJV bulb**); Anterior (**ICA** + **Eustachian tube** [1/3 bony, 2/3 cartilaginous] + **tensor tympani [V3]**); Posterior (mastoid aditus + **stapedius [CN VII]** + **chorda tympani**); Medial (**promontory**, **oval window** [stapes], **round window**).",
      "outcome": "Eustachian tube equalizes middle ear pressure with nasopharynx.",
      "examTrap": "**Tensor tympani** is innervated by **CN V3** (inserts on malleus), whereas **Stapedius** is innervated by **CN VII** (inserts on stapes)!",
      "lectureSource": "External and middle ear_261123_211818.pdf",
      "planOrder": 7,
      "lectureTitle": "07. Anatomy of External and Middle Ear",
      "origin": "Final"
    },
    {
      "id": "s4_c07",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses",
      "category": "Anatomy & Physio",
      "emoji": "🐚",
      "title": "Inner Ear Anatomy (Bony vs Membranous Labyrinth)",
      "buzzwords": "**Bony labyrinth** (Vestibule, 3 Semicircular canals, Cochlea) contains **perilymph**. **Membranous labyrinth** (Utricle, Saccule, Semicircular ducts, Cochlear duct) contains **endolymph**.",
      "mechanism": "**Cochlea** (2.5–2.75 turns around **modiolus**) divided into 3 chambers: **Scala vestibuli** (perilymph, ends at **oval window**), **Scala media / cochlear duct** (**endolymph**, houses **Organ of Corti** on basilar membrane), **Scala tympani** (perilymph, ends at **round window**). Scala vestibuli & tympani communicate at apex via **helicotrema**.",
      "outcome": "3 Semicircular canals (superior, posterior, lateral) open into vestibule via **5 orifices** (superior & posterior share a common crus).",
      "examTrap": "**Scala media** contains **endolymph** and does **NOT** communicate with scala vestibuli/tympani (which contain **perilymph** and communicate at the **helicotrema**).",
      "lectureSource": "4_5776269531768955000.pdf",
      "planOrder": 8,
      "lectureTitle": "08. Anatomy of Internal Ear",
      "origin": "Final"
    },
    {
      "id": "s4_c08",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses",
      "category": "Anatomy & Physio",
      "emoji": "🔊",
      "title": "Auditory Physiology: Impedance Matching & Auditory Pathway",
      "buzzwords": "**Impedance matching:** Ossicular lever (**1.3×**) + TM-to-oval-window area ratio (**55 / 3.2 mm² = 17×**) → **~22× pressure amplification**. Human hearing = **20–20,000 Hz**.",
      "mechanism": "Sound → TM → ossicles → oval window → perilymph → endolymph → basilar membrane moves → hair cell stereocilia bend → **K⁺ influx** (depolarization) → **Ca²⁺ influx** → **glutamate** release → **Spiral ganglion → Cochlear nuclei → Superior olivary complex / Lateral lemniscus → Inferior colliculus → MGB → Auditory cortex (bilateral)**.",
      "outcome": "Because auditory cortex receives **bilateral** input, a **unilateral** temporal lobe lesion causes only **partial bilateral hearing loss**, NOT complete unilateral deafness!",
      "examTrap": "Hair cell depolarization in the Organ of Corti is triggered by **K⁺ INFLUX** (from K⁺-rich endolymph), NOT Na⁺ influx!",
      "lectureSource": "sound.pdf",
      "planOrder": 9,
      "lectureTitle": "09. Physiology of Sound & Hearing",
      "origin": "Final"
    },
    {
      "id": "s4_c14",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses",
      "category": "Pathology & Clinical",
      "emoji": "🏊",
      "title": "External Ear Diseases (Wax, Hematoma, Otitis Externa, Malignant OE)",
      "buzzwords": "**Otitis Externa (\"Swimmer's ear\"):** **tragus/pinna tenderness**! **Malignant (Necrotizing) OE:** **elderly diabetic** + **Pseudomonas** + severe nocturnal pain / **CN VII palsy**.",
      "mechanism": "**Impacted wax:** sudden block after shower; irrigate at **37°C** (otherwise vertigo) **posterosuperiorly**. **Auricular hematoma:** blood between cartilage & perichondrium → **I&D + tight bandage** to prevent **cauliflower ear (perichondritis)**. **Diffuse OE:** topical **antibiotic + steroid drops** (± ear wick). **Otomycosis:** itching, fungal mass → aural toilet + **antifungal drops**.",
      "outcome": "**Malignant OE** = **same-day urgent referral**, prolonged **IV anti-pseudomonal antibiotics** + surgical debridement.",
      "examTrap": "**Tragus/pinna tenderness** = **Otitis Externa**; **Elderly diabetic + severe nocturnal otalgia + granulation tissue + CN VII palsy** = **Malignant Otitis Externa (Pseudomonas)**!",
      "lectureSource": "CNS  Ear diseases 2026 2.pdf",
      "planOrder": 10,
      "lectureTitle": "10. Common Ear Conditions (External)",
      "origin": "Final"
    },
    {
      "id": "s4_c15",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses",
      "category": "Pathology & Clinical",
      "emoji": "🩺",
      "title": "Middle Ear Diseases (AOM, OME, Safe vs Unsafe CSOM)",
      "buzzwords": "**AOM:** #1 ear problem in kids (Eustachian tube **shorter, wider, softer, horizontal**); **bulging red immobile TM**. **OME:** fluid without pus (>3 mo → **tympanostomy tubes**).",
      "mechanism": "**AOM Rx:** Analgesics 1st-line; watchful waiting if mild >2y; **Amoxicillin / Amox-Clav**; **Myringotomy** if pus under tension unresponsive at 48–72h. **CSOM Safe (Tubotympanic):** **central** pars tensa perforation, profuse odorless mucopurulent discharge, responds to medical Rx. **CSOM Unsafe (Atticoantral):** **marginal / pars flaccida** perforation (**cholesteatoma**), scanty **foul-smelling** discharge → **surgical**.",
      "outcome": "**Immediate Referral:** Suspected **mastoiditis** (postauricular swelling/redness), **CN VII palsy**, vertigo, sudden SNHL, or systemic toxicity.",
      "examTrap": "**Safe CSOM** = **central** pars tensa perforation + profuse odorless discharge; **Unsafe CSOM (Cholesteatoma)** = **marginal / pars flaccida** + scanty **offensive** discharge!",
      "lectureSource": "CNS  Ear diseases 2026 2.pdf",
      "planOrder": 10.5,
      "lectureTitle": "10. Common Ear Conditions (Middle Ear)",
      "origin": "Final"
    },
    {
      "id": "s4_c05",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses",
      "category": "Anatomy & Physio",
      "emoji": "👃",
      "title": "Olfaction & Taste Anatomy (Papillae & Innervation)",
      "buzzwords": "**CN I** detects specific scent; **CN V** detects pungent/irritating odors (ammonia/menthol). **Filiform papillae** have **NO taste buds**.",
      "mechanism": "**Olfactory neuroepithelium:** Upper nasal chamber (cribriform plate). **Lingual Papillae:** **Fungiform** (anterior 2/3, **CN VII chorda tympani**); **Circumvallate** (posterior 1/3, **CN IX**); **Foliate** (lateral folds, **CN IX**); **Filiform** (no taste buds). **Testing:** **UPSIT** (40 scratch-and-sniff odors), **Butanol threshold**, **Sniffin' Sticks**.",
      "outcome": "Much of perceived \"taste\" loss (flavor) is actually an **olfactory** defect.",
      "examTrap": "**Filiform papillae** have **NO taste buds**; **chorda tympani (CN VII)** supplies taste to **fungiform** papillae (anterior 2/3), while **CN IX** supplies **circumvallate & foliate**!",
      "lectureSource": "IMP.pdf",
      "planOrder": 11,
      "lectureTitle": "11. Anosmia & Taste Disorders (Anatomy)",
      "origin": "Final"
    },
    {
      "id": "s4_c13",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses",
      "category": "Pathology & Clinical",
      "emoji": "🤧",
      "title": "Olfactory & Gustatory Dysfunction",
      "buzzwords": "**Anosmia** (no smell), **Parosmia** (distorted), **Cacosmia** (phantom bad smell). **Conductive** (polyps/rhinosinusitis) vs **Sensorineural** (viral/COVID, trauma, Kallmann, PD).",
      "mechanism": "Conductive obstruction blocks airflow to olfactory cleft; sensorineural/central causes include viral URTI, head trauma (cribriform shearing), **Kallmann syndrome**, Parkinson's, endocrine (hypothyroid/DM). Refer if **red flags** or **>6 weeks**.",
      "outcome": "**Mainstay Rx:** **Intranasal corticosteroids** (trial if anosmia >2 weeks); short oral steroids for chronic rhinosinusitis / persistent post-COVID (>2 wks); **Smell Retraining Therapy (SRT)**.",
      "examTrap": "For persistent post-viral/idiopathic anosmia, **intranasal/oral corticosteroids & smell retraining therapy (SRT)** are recommended—zinc/vitamins lack supporting evidence.",
      "lectureSource": "IMP.pdf",
      "planOrder": 11.5,
      "lectureTitle": "11. Anosmia & Taste Disorders",
      "origin": "Final"
    },
    {
      "id": "s5_c01",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Stroke, ICP & CNS Inf.",
      "category": "Anatomy & Physio",
      "emoji": "💀",
      "title": "Cranial Cavity, Cranial Fossae & Major Skull Foramina",
      "buzzwords": "**Neurocranium** = 8 bones (frontal, 2 parietal, occipital, ethmoid, sphenoid, 2 temporal). **Middle cranial fossa** = weakest fossa.",
      "mechanism": "**Anterior Fossa Fracture:** cribriform plate → **CSF rhinorrhea**; orbital plate → subconjunctival hemorrhage/exophthalmos. **Middle Fossa Fracture:** **CSF otorrhea**, **CN VII/VIII** injury, **cavernous sinus/ICA/CN III-V**. **Posterior Fossa Fracture:** occipital fracture → blood to pharynx → **hematemesis**. **Foramina:** Optic canal (II, ophthalmic a.), Rotundum (V2), Ovale (V3, lesser petrosal), **Spinosum (middle meningeal a.)**, IAM (VII, VIII, labyrinthine a.), Jugular (IX, X, XI, IJV), Hypoglossal (XII).",
      "outcome": "Key trauma pearls: **Foramen spinosum** transmits the **middle meningeal artery** (epidural hematoma!).",
      "examTrap": "**Middle cranial fossa** is the **weakest** cranial fossa and fractures cause **CSF otorrhea + CN VII/VIII palsy**; **Anterior fossa** fractures cause **CSF rhinorrhea**!",
      "lectureSource": "Cranial cavity 2026.pdf",
      "planOrder": 1,
      "lectureTitle": "01. Cranial Cavity",
      "origin": "Mid"
    },
    {
      "id": "s5_c02",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Stroke, ICP & CNS Inf.",
      "category": "Anatomy & Physio",
      "emoji": "🛡️",
      "title": "Meninges (Dura, Arachnoid, Pia) & Dural Venous Sinuses",
      "buzzwords": "**Dura:** outer endosteal + inner meningeal (4 septa: **Falx cerebri, Tentorium cerebelli, Falx cerebelli, Diaphragma sellae**). Sinuses are **valveless**.",
      "mechanism": "**SSS** (upper falx, **arachnoid granulations** drain CSF) → right **Transverse sinus**; **ISS + Great cerebral vein → Straight sinus** → left **Transverse sinus** → **Sigmoid sinus → IJV**. **Cavernous Sinus:** contains **ICA + sympathetic plexus + CN VI** inside; **CN III, IV, V1, V2** in lateral wall; communicates with **facial vein via superior ophthalmic vein**.",
      "outcome": "**Arachnoid mater** sheaths CN II to the eyeball (transmitting raised ICP → **papilledema**). **Pia + ependyma** = **tela choroidea / choroid plexus**.",
      "examTrap": "Inside the **Cavernous Sinus**, **CN VI & ICA** run **through the lumen**, whereas **CN III, IV, V1, V2** run in the **lateral wall**—so **CN VI palsy** is often the earliest CN sign!",
      "lectureSource": "IL Meninges.pdf",
      "planOrder": 2,
      "lectureTitle": "02. Meninges of the Brain & Dural Venous Sinuses",
      "origin": "Mid"
    },
    {
      "id": "s5_c04",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Stroke, ICP & CNS Inf.",
      "category": "Anatomy & Physio",
      "emoji": "🩸",
      "title": "Arterial Blood Supply of the Brain & Circle of Willis",
      "buzzwords": "**2 Internal Carotid** + **2 Vertebral arteries** anastomose in **interpeduncular fossa** to form **Circle of Willis** (ACA, ACom, ICA, PCom, PCA, Basilar).",
      "mechanism": "**Vertebral a. branches:** Meningeal, **ASA, PSA, PICA**, Medullary. **Basilar a. branches:** Pontine, Labyrinthine, **AICA, SCA, PCA**. **ICA branches:** Ophthalmic, PCom, Anterior choroidal, **ACA, MCA**. **Cortex:** **MCA** = superolateral surface; **ACA** = medial frontal/parietal; **PCA** = occipital + inferior temporal. **Internal capsule/striatum:** **medial & lateral striate (lenticulostriate)** branches of MCA/ACA.",
      "outcome": "Cerebral veins have **no muscular tissue and no valves**, lying in the subarachnoid space before piercing dura to enter sinuses.",
      "examTrap": "**PICA** branches from the **Vertebral artery**, whereas **AICA & SCA** branch from the **Basilar artery**!",
      "lectureSource": "6🛑Blood supply of the Brain.pdf",
      "planOrder": 3,
      "lectureTitle": "03. Blood Supply to the Brain (Circle of Willis)",
      "origin": "Mid"
    },
    {
      "id": "s5_c12",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Stroke, ICP & CNS Inf.",
      "category": "Pathology & Clinical",
      "emoji": "🦠",
      "title": "Bacterial Meningitis (Pathogens, CSF & Empiric Therapy)",
      "buzzwords": "Classic triad: **Fever + Headache + Neck stiffness** (**Kernig's & Brudzinski's**). **Petechial/purpuric rash** = ***N. meningitidis*** (**Waterhouse-Friderichsen**).",
      "mechanism": "**Pathogens:** Neonates (**GBS, E. coli, Listeria**); Children (**N. meningitidis, S. pneumoniae, Hib**); Adults (**S. pneumoniae, N. meningitidis**); Elderly/Immunocompromised (**Listeria, S. pneumoniae**). **CSF:** **↑↑Neutrophils, ↓Glucose, ↑Protein**. CT before LP ONLY if papilledema, focal deficit, seizure, altered mental status, or immunocompromised.",
      "outcome": "**Empiric Rx (DO NOT delay!):** **Ceftriaxone/Cefotaxime + Vancomycin** (+ **Ampicillin** if neonate/>50y/immunocompromised) + **Dexamethasone** (reduces **hearing loss** in pneumococcal). **Contact prophylaxis:** **Ciprofloxacin** (500 mg), **Rifampicin**, or **Ceftriaxone IM** (pregnant).",
      "examTrap": "NEVER delay **empiric IV antibiotics** waiting for CT or LP; add **Ampicillin** for **Listeria** in neonates, elderly, and immunocompromised!",
      "lectureSource": "4_5780544153804874215.pdf",
      "planOrder": 4,
      "lectureTitle": "04. Microorganisms Causing Meningitis",
      "origin": "Mid"
    },
    {
      "id": "s5_c16",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Stroke, ICP & CNS Inf.",
      "category": "Pathology & Clinical",
      "emoji": "🔬",
      "title": "Brain Tumors: Histopathology & Special Subtypes",
      "buzzwords": "**Astrocytoma (GFAP+)**; **Oligodendroglioma** (**calcification + \"fried-egg\" halos**); **Medulloblastoma** (**cerebellum, small blue cells**); **Lymphoma (EBV/HIV)**.",
      "mechanism": "**Astrocytoma (I–IV):** Infiltrative, **GFAP+**; Grade IV = **GBM** (12–18 mo survival); childhood pilocytic = cerebellar cyst. **Oligodendroglioma:** Cerebral hemispheres, gelatinous, **calcified**, round nuclei with **clear perinuclear halos**. **Ependymoma:** 4th ventricle/cord, **rosettes**. **Ganglioglioma & DNET:** Temporal lobe (epilepsy). **Medulloblastoma:** Exclusively **cerebellum** in children, **small blue cells**.",
      "outcome": "**Meningioma:** Parasagittal/sphenoid ridge, **hyperostosis** of adjacent skull, hormone-sensitive (↑females); **Schwannoma:** CPA (**NF2** if bilateral).",
      "examTrap": "**Oligodendroglioma** = **calcifications + clear perinuclear halos**; **Astrocytoma** = **GFAP-positive**; **Medulloblastoma** = **childhood cerebellar small blue cells**!",
      "lectureSource": "37)Tumors of the brain.pdf",
      "planOrder": 5,
      "lectureTitle": "05. Tumors of the Brain (General)",
      "origin": "Mid"
    },
    {
      "id": "s5_c03",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Stroke, ICP & CNS Inf.",
      "category": "Anatomy & Physio",
      "emoji": "💧",
      "title": "Ventricular System & CSF Circulation",
      "buzzwords": "2 Lateral ventricles → **Foramina of Monro** → 3rd ventricle → **Cerebral aqueduct (Sylvius)** → 4th ventricle → **Magendie (1) & Luschka (2)** → Subarachnoid space.",
      "mechanism": "**Lateral Ventricle:** Roof = corpus callosum; Medial wall = **septum pellucidum**; Posterior horn roof = **tapetum**; Inferior horn floor = **hippocampus**; Choroid plexus via **choroidal fissure**. **3rd Ventricle:** between thalami; floor = optic chiasm, tuber cinereum, infundibulum, mammillary bodies. **4th Ventricle:** **T-shaped choroid plexus** (supplied by **PICA**).",
      "outcome": "CSF is actively secreted by **choroid plexuses** and absorbed via **arachnoid villi/granulations** into the **superior sagittal sinus**.",
      "examTrap": "4th ventricle choroid plexus is supplied by **PICA**, whereas lateral and 3rd ventricle choroid plexuses are supplied by **ICA & basilar choroidal branches**.",
      "lectureSource": "IL4 Ventricles of the brain.pdf",
      "planOrder": 6,
      "lectureTitle": "06. Ventricles of the Brain & CSF Dynamics",
      "origin": "Final"
    },
    {
      "id": "s5_c05",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Stroke, ICP & CNS Inf.",
      "category": "Anatomy & Physio",
      "emoji": "🌊",
      "title": "Cerebral Blood Flow (CBF), Autoregulation & BBB",
      "buzzwords": "Normal CBF = **50–55 mL/100g/min** (**15% of CO**). **<18 mL/100g/min** → unconsciousness. Autoregulation between **BP 60–140 mmHg**.",
      "mechanism": "**Metabolic:** **PaCO2** = **most potent cerebral vasodilator** (CO2 crosses BBB → CSF H⁺ → vasodilation); ↓PaO2 → **adenosine** vasodilation. **Monro-Kellie:** Skull rigid (80% brain, 10% blood, 10% CSF). **BBB:** Tight junctions, no vesicular transport; **ABSENT** in **posterior pituitary & circumventricular organs** (isolated by **tanycytes**); disrupted by **tumors, bacterial meningitis, BP >140 mmHg**.",
      "outcome": "**5–10 sec** ischemia → unconsciousness; **3–4 min** → irreversible brain damage.",
      "examTrap": "**CO2** crosses the BBB to form **H⁺** in CSF and dilate cerebral vessels—**H⁺ ions in blood CANNOT cross the BBB**!",
      "lectureSource": "cerebral blood flow and BBBJ Student 2627.pdf",
      "planOrder": 7,
      "lectureTitle": "07. Cerebral Blood Flow & Blood-Brain Barrier (BBB)",
      "origin": "Final"
    },
    {
      "id": "s5_c08",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Stroke, ICP & CNS Inf.",
      "category": "Pathology & Clinical",
      "emoji": "⬇️",
      "title": "Brain Herniation Syndromes & Kernohan Notch",
      "buzzwords": "**Subfalcine** (earliest, compresses **ACA**). **Uncal** (blown **CN III pupil** + coma). **Tonsillar** (foramen magnum → **sudden cardiorespiratory arrest**).",
      "mechanism": "**Subfalcine:** Cingulate gyrus under falx → compresses **ACA** → contralateral leg weakness. **Uncal:** Medial temporal uncus → tentorial notch → **ipsilateral dilated fixed pupil (CN III)** + coma + contralateral hemiparesis (or **ipsilateral** hemiparesis via **Kernohan notch** compressing contralateral peduncle!). **Central:** Rostrocaudal deterioration (**Cheyne-Stokes → decorticate → decerebrate → apnea**). **Tonsillar:** Compresses medulla → **Cushing's triad → arrest**.",
      "outcome": "**Lumbar puncture is CONTRAINDICATED** in mass lesions with raised ICP due to fatal **tonsillar herniation (coning)**.",
      "examTrap": "**Kernohan notch phenomenon** is a **false localizing sign** where uncal herniation pushes the **opposite cerebral peduncle** against the tentorium, causing **IPSILATERAL** hemiparesis!",
      "lectureSource": "Increased Intracranial Pressure (ICP)3.pdf",
      "planOrder": 8,
      "lectureTitle": "08. Head Injury & Complications (Herniation)",
      "origin": "Final"
    },
    {
      "id": "s5_c06",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Stroke, ICP & CNS Inf.",
      "category": "Anatomy & Physio",
      "emoji": "🔋",
      "title": "Brain Energy Metabolism (Glucose, Lactate & Ketones)",
      "buzzwords": "Brain = **2–3% body weight**, uses **20% of total energy & O2**. **Fatty acids CANNOT cross BBB**.",
      "mechanism": "**Fed/Short fast:** **Blood glucose** ONLY (glycogen in astrocytes is minimal, ~3 mM/kg). **Astrocyte-Neuron Lactate Shuttle:** Astrocytes (**LDH-5**) convert glucose → lactate → **Neurons/Oligodendrocytes (LDH-1)** oxidize it. **Prolonged Starvation (>3 days / 2–3 wks):** **Ketone bodies** become major neuronal fuel (ketolysis → TCA/ETC). **Acute Hypoxia:** Anaerobic glycolysis → **lactate + H⁺** → acidosis.",
      "outcome": "Half of all brain ATP powers **nerve impulse transmission** (ion pumps + neurotransmitter synthesis/reuptake).",
      "examTrap": "**Fatty acids do NOT cross the BBB**; during prolonged starvation, **neurons** switch to oxidizing **ketone bodies** (NOT fatty acids)!",
      "lectureSource": "CNS.pdf",
      "planOrder": 9,
      "lectureTitle": "09. Brain Energy Metabolism",
      "origin": "Final"
    },
    {
      "id": "s5_c09",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Stroke, ICP & CNS Inf.",
      "category": "Pathology & Clinical",
      "emoji": "⏱️",
      "title": "Transient Ischemic Attack (TIA) & ABCD² Score",
      "buzzwords": "Transient focal ischemia **WITHOUT infarction** (usually minutes). **10–15%** stroke risk in 3 months (half within **48 hrs**). **ABCD² ≥4** = high risk.",
      "mechanism": "Caused by **microemboli** (carotid/cardiac) or brief hypoperfusion. **Workup (<24h):** Non-contrast CT (exclude bleed) + **MRI-DWI** (preferred, rules out minor stroke) + **Carotid Doppler / CTA / MRA** + **ECG / Echo / Holter** (for AF/PFO).",
      "outcome": "**Rx:** **Aspirin** (or **DAPT: Aspirin + Clopidogrel for 21–90 days** if high-risk TIA) + **Statins** + **Carotid endarterectomy/stenting within 2 weeks** if symptomatic stenosis **>70%**.",
      "examTrap": "The old \"<24 hours\" rule for TIA is **obsolete**—TIA is defined by **absence of infarction on MRI-DWI**!",
      "lectureSource": "Stroke.pdf",
      "planOrder": 10,
      "lectureTitle": "10. Stroke (TIA & Pathophysiology)",
      "origin": "Final"
    },
    {
      "id": "s5_c10",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Stroke, ICP & CNS Inf.",
      "category": "Pathology & Clinical",
      "emoji": "🧠",
      "title": "Ischemic & Hemorrhagic Stroke (Mechanisms & KSA Epidemiology)",
      "buzzwords": "**85% Ischemic** (large vessel, **lacunar/lipohyalinosis**, **cardioembolic/AF**, watershed, **1% venous**); **15% Hemorrhagic** (10% ICH, 5% SAH). **HTN** = #1 modifiable risk factor.",
      "mechanism": "**Ischemic Penumbra:** Viable tissue surrounding infarct core salvageable by reperfusion. **Lacunar Infarcts (<1.5 cm³):** **Pure motor**, **pure sensory**, **ataxic hemiparesis**, **dysarthria-clumsy hand** (**NO cortical signs**). **Watershed:** Parieto-occipital (MCA-PCA) during hypotension. **KSA:** Pooled incidence ~29/100,000/yr, rising with lifestyle/DM/HTN.",
      "outcome": "Simultaneous infarcts in **multiple vascular territories** strongly suggest a **cardioembolic** or aortic arch source.",
      "examTrap": "**Pure motor hemiparesis** or **pure sensory loss** WITHOUT aphasia/neglect/visual field cut = **Lacunar stroke** (deep penetrating arteries, **lipohyalinosis from HTN**)!",
      "lectureSource": "Stroke.pdf",
      "planOrder": 10.5,
      "lectureTitle": "10–11. Stroke & KSA Epidemiology",
      "origin": "Final"
    },
    {
      "id": "s5_c11",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Stroke, ICP & CNS Inf.",
      "category": "Pathology & Clinical",
      "emoji": "💉",
      "title": "Acute Ischemic Stroke Management (tPA, EVT, BP & 1-3-6-12 Rule)",
      "buzzwords": "**Check glucose first** (rule out hypoglycemia mimic) + **Non-contrast CT** (exclude bleed). **IV tPA ≤4.5h**; **Mechanical Thrombectomy (EVT) ≤6h** (up to **24h** with perfusion mismatch).",
      "mechanism": "**IVT:** **Alteplase (0.9 mg/kg)** or **Tenecteplase (0.25 mg/kg)**. **BP Targets:** **<185/110** pre-tPA (<180/105 post-tPA for 24h); if **NO tPA**, do NOT lower unless **>220/120**. **Antiplatelets:** Aspirin within 24h (or **delay 24h post-tPA** until repeat CT). **Anticoagulation (AF):** **1-3-6-12 Day Rule** (TIA 1d, Minor 3d, Moderate 6d, Large 12d); **immediate** for **arterial dissection or venous sinus thrombosis**.",
      "outcome": "Secondary prevention: high-intensity **statin (atorvastatin 40–80 mg)**, BP/DM control, antiplatelet or DOAC.",
      "examTrap": "If **IV tPA** is given, **WAIT 24 hours** (and repeat CT to exclude hemorrhage) before starting **Aspirin**!",
      "lectureSource": "Stroke.pdf",
      "planOrder": 11,
      "lectureTitle": "11. Acute Stroke Management",
      "origin": "Final"
    },
    {
      "id": "s5_c07",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Stroke, ICP & CNS Inf.",
      "category": "Pathology & Clinical",
      "emoji": "🎈",
      "title": "Increased Intracranial Pressure (ICP), CPP & Cushing's Triad",
      "buzzwords": "Normal ICP = **5–15 mmHg** (treat >22 mmHg in TBI). **CPP = MAP − ICP** (target **60–70 mmHg**). **IIH (Pseudotumor cerebri):** obese young woman, headache + papilledema + CN VI palsy, normal MRI.",
      "mechanism": "**Early Signs:** Morning headache (worse coughing/straining), **projectile vomiting** (esp. posterior fossa), **papilledema** (absent acutely!), **CN VI palsy** (false localizing sign). **Cushing's Triad (Late/Ominous):** ↑ICP → ↓CPP → ischemia → sympathetic surge (**Hypertension** with wide pulse pressure) → baroreceptor **Bradycardia** + **Irregular respirations**.",
      "outcome": "**Hydrocephalus:** **Obstructive** (aqueduct stenosis, posterior fossa tumor) vs **Communicating** (meningitis, SAH) vs ↑production (**choroid plexus papilloma**).",
      "examTrap": "**Papilledema** takes time to develop and may be **ABSENT** in acute ICP spikes; **Cushing's triad** is a **late, ominous sign** of impending herniation!",
      "lectureSource": "Increased Intracranial Pressure (ICP)3.pdf",
      "planOrder": 12,
      "lectureTitle": "12. TBL 03: Raised Intracranial Pressure (ICP)",
      "origin": "Final"
    },
    {
      "id": "s5_c13",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Stroke, ICP & CNS Inf.",
      "category": "Pathology & Clinical",
      "emoji": "🍄",
      "title": "Viral, Tuberculous (TBM) & Fungal Meningitis",
      "buzzwords": "**Viral (Enterovirus, HSV-2):** **Lymphocytic + NORMAL glucose**. **TBM & Cryptococcus:** **Lymphocytic + LOW glucose**.",
      "mechanism": "**Viral:** Self-limiting (acyclovir for HSV/VZV). **TBM:** Subacute (2–8 wks), **basal meningeal exudate → CN III/VI palsies + hydrocephalus + vasculitis**; **Xpert MTB/RIF Ultra**; Rx: **12 months RIPE (HRZE 2m + HR 10m) + Steroids (4–6 wks)**. **Fungal (Cryptococcus in HIV/AIDS):** **India ink** (encapsulated yeast) + **CrAg**; Rx: **Amphotericin B + Flucytosine** → **Fluconazole**.",
      "outcome": "Start TBM therapy empirically without waiting 6 weeks for AFB culture.",
      "examTrap": "**Lymphocytic CSF with LOW glucose** = **Tuberculous or Fungal (Cryptococcal) meningitis** (vs **normal** glucose in viral meningitis)!",
      "lectureSource": "4_5780544153804874215.pdf",
      "planOrder": 13,
      "lectureTitle": "13. CNS Infections (Viral/TBM/Fungal)",
      "origin": "Final"
    },
    {
      "id": "s5_c14",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Stroke, ICP & CNS Inf.",
      "category": "Pathology & Clinical",
      "emoji": "🧬",
      "title": "Viral Encephalitis (HSV-1, Rabies, CMV)",
      "buzzwords": "Brain **parenchyma** inflammation: **Fever + Altered mental status + Focal seizures/deficits**. **HSV-1** = #1 sporadic cause (**temporal lobe**).",
      "mechanism": "**HSV-1:** Targets **temporal lobes** → behavioral changes, aphasia, focal seizures; **MRI** (temporal hyperintensity) + **EEG** (periodic slow waves) + **CSF PCR** (**lymphocytic normoglycemic**). **Rabies:** Hydrophobia, aerophobia, hypersalivation. **CMV:** Periventricular **ventriculitis** in immunocompromised.",
      "outcome": "**Rx:** Immediate **IV Acyclovir** (10 mg/kg TID × 2–3 wks; cuts HSV mortality from **70% → 10%**). **CMV:** Ganciclovir or Foscarnet.",
      "examTrap": "Fever + confusion/personality change + temporal lobe MRI/EEG changes = **HSV-1 Encephalitis** → start **IV Acyclovir IMMEDIATELY**!",
      "lectureSource": "4_5780544153804874215.pdf",
      "planOrder": 13.5,
      "lectureTitle": "13. CNS Infections (Viral Encephalitis)",
      "origin": "Final"
    },
    {
      "id": "s5_c15",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Stroke, ICP & CNS Inf.",
      "category": "Pathology & Clinical",
      "emoji": "🎯",
      "title": "Brain Tumors: Clinical Localization, Imaging & Management",
      "buzzwords": "**Metastases** > primary tumors in adults (lung, breast, melanoma, kidney, colon). **MRI with contrast** = best imaging; **LP CONTRAINDICATED** if mass/↑ICP.",
      "mechanism": "**Localization:** **Frontal** (personality, motor aphasia, grasp reflex, Jacksonian fits); **Parietal** (cortical sensory loss, **lower** homonymous quadrantanopia); **Temporal** (**upper** quadrantanopia, TLE, auditory agnosia); **Occipital** (homonymous hemianopia, visual agnosia); **CPA (Acoustic neuroma, NF2)** (ipsilateral **CN VIII, VII, V + ataxia**).",
      "outcome": "**Acute Rx:** **IV/Oral Dexamethasone** rapidly reduces vasogenic **peritumoral edema** + anticonvulsants + surgery / radiotherapy (**Gamma Knife** ≤3 cm) / chemo.",
      "examTrap": "**Temporal lobe** tumors cause **UPPER** quadrantanopia (Meyer's loop), whereas **Parietal lobe** tumors cause **LOWER** quadrantanopia!",
      "lectureSource": "Brain tumors_261126_205821.pdf",
      "planOrder": 14,
      "lectureTitle": "14. Intracranial Malignant Tumors",
      "origin": "Final"
    },
    {
      "id": "s5_c17",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Stroke, ICP & CNS Inf.",
      "category": "Pathology & Clinical",
      "emoji": "🛏️",
      "title": "Disorders of Consciousness (Coma, VS, MCS, Locked-In)",
      "buzzwords": "Consciousness = **Arousal (RAS)** + **Awareness (Cortex)**. **Coma:** **GCS ≤8**. **Vegetative State:** **\"Awake but NOT aware\"**. **Locked-In:** **NOT** a disorder of consciousness!",
      "mechanism": "**Coma:** Absent arousal & awareness (eyes closed); metabolic/toxic has best prognosis. **Vegetative State (VS):** Brainstem intact (sleep-wake cycles, spontaneous breathing) + cortex damaged; **Persistent** (>4 wks) → **Permanent** (**>12 mo** trauma; **>6 mo** non-trauma). **Minimally Conscious (MCS):** Inconsistent reproducible awareness. **Locked-In (Ventral Pons):** Fully aware, quadriplegic, communicates ONLY via **vertical eye movements/blinking**.",
      "outcome": "Distinguishing VS from MCS is critical before decisions on prognosis or withdrawing life support.",
      "examTrap": "**Locked-in syndrome** (ventral pontine infarct) preserves **vertical eye movements and blinking** with **100% intact cortical awareness**!",
      "lectureSource": "Brain death and vegetative state.pdf",
      "planOrder": 15,
      "lectureTitle": "15. Brain Death & Vegetative State",
      "origin": "Final"
    },
    {
      "id": "s5_c18",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Stroke, ICP & CNS Inf.",
      "category": "Pathology & Clinical",
      "emoji": "⚖️",
      "title": "Brain Death Criteria, Apnea Test & Ancillary Testing",
      "buzzwords": "**Irreversible loss of ALL brain & brainstem function** = **legal death** (even if heart beats on ventilator). **2 consultant exams** (~6h apart).",
      "mechanism": "**1. Prerequisites:** Known irreversible cause + **EXCLUDE** hypothermia (**<35°C**), sedatives/opioids, shock, severe metabolic derangement. **2. Absent Brainstem Reflexes:** Pupillary, Corneal, **Oculocephalic (Doll's eye)**, **Cold Caloric**, Gag, Cough, Facial grimace. **3. Apnea Test:** Disconnect ventilator (give O2) → **PaCO2 >60 mmHg (or +20 above baseline)** with **NO breathing** = positive.",
      "outcome": "**Ancillary Tests** (if apnea/exam incomplete): **EEG** (electrocerebral silence), **Cerebral angiography / CTA / TCD** (no intracranial flow), **BAEPs**. Transplant team must remain independent of ICU team.",
      "examTrap": "Before diagnosing brain death, you MUST rule out **hypothermia (<35°C)**, **sedative drugs**, and **metabolic/shock** states!",
      "lectureSource": "Brain death and vegetative state.pdf",
      "planOrder": 15.5,
      "lectureTitle": "15. Brain Death Criteria",
      "origin": "Final"
    },
    {
      "id": "s6_c08",
      "stageId": "stage_6",
      "stageTag": "Stage 6: Sleep, Headache & Pharm",
      "category": "Pharmacology",
      "emoji": "😷",
      "title": "General Anesthesia: Inhalational Agents",
      "buzzwords": "Mainly **Maintenance**. **↑GABA-A** (Halogenated) or **↓NMDA** (**N2O**). **Isoflurane** = DOC for **neurosurgery & cardiac**. **Sevoflurane** = safe in **kids**.",
      "mechanism": "**Halothane:** Bronchodilator (**DOC in asthma**), uterine relaxation (PPH risk), sensitizes heart to catecholamines (**CI in pheochromocytoma**), **hepatotoxic**, **↑ICP**, **malignant hyperthermia (Rx: Dantrolene)**. **Enflurane:** seizures (**CI in epilepsy**). **Desflurane:** airway irritant (laryngospasm). **N2O:** safest CVS/resp, **NO MH/hepatitis**, strong analgesic; **CI in pneumothorax/bowel obstruction** (expands gas spaces), **diffusion hypoxia**, **B12 megaloblastic anemia**.",
      "outcome": "Balanced anesthesia combines **Premedication** (opioid/BZD/atropine) + **IV Induction** + **Inhalational Maintenance** + **NM blocker**.",
      "examTrap": "**Halothane** is **CI in pheochromocytoma & head injury**, **Enflurane** is **CI in epilepsy**, and **N2O** is **CI in pneumothorax/bowel obstruction**!",
      "lectureSource": "General Anesthesia.pdf",
      "planOrder": 1,
      "lectureTitle": "01. General Anesthetics Pharmacology (Inhalational)",
      "origin": "Mid"
    },
    {
      "id": "s6_c09",
      "stageId": "stage_6",
      "stageTag": "Stage 6: Sleep, Headache & Pharm",
      "category": "Pharmacology",
      "emoji": "💉",
      "title": "General Anesthesia: IV Induction Agents",
      "buzzwords": "**Thiopental:** ultra-short (redistribution), **↓ICP**, **CI in porphyria**. **Propofol:** **antiemetic**, day-care/ICU. **Ketamine:** **dissociative**, **↑BP/HR (shock)**, **bronchodilator**, **↑ICP**.",
      "mechanism": "**Thiopental (Barbiturate):** ↑GABA-A; cerebroprotective (↓CMRO2, ↓ICP); narrow margin; intra-arterial injection → **vasospasm/gangrene**. **Propofol:** ↑GABA-A; 15s induction, antiemetic; A/E: **pain on injection**, ↓BP/resp. **Ketamine:** **NMDA blocker**; DOC in **children, asthma, shock**; **CI in head injury/glaucoma**; **emergence hallucinations** (prevent with **diazepam**). **BZDs (Midazolam):** conscious sedation (**antidote: Flumazenil**). **Fentanyl + Droperidol** = neurolept analgesia.",
      "outcome": "Thiopental & Propofol **decrease** ICP, whereas **Ketamine increases ICP and IOP**.",
      "examTrap": "**Ketamine** is the ONLY IV anesthetic that **stimulates CVS (↑HR/BP)** and **bronchodilates**—making it ideal for **shock & asthma**, but **CI in head trauma/glaucoma**!",
      "lectureSource": "General Anesthesia.pdf",
      "planOrder": 1.5,
      "lectureTitle": "01. General Anesthetics Pharmacology (IV)",
      "origin": "Mid"
    },
    {
      "id": "s6_c07",
      "stageId": "stage_6",
      "stageTag": "Stage 6: Sleep, Headache & Pharm",
      "category": "Pharmacology",
      "emoji": "⚡",
      "title": "CNS Stimulants: Cortical, Brainstem & Spinal Cord",
      "buzzwords": "**Amphetamine/Methylphenidate** (ADHD 1st-line). **Modafinil** (narcolepsy). **Caffeine** (adenosine blocker). **Doxapram** (analeptic). **Strychnine** (**glycine** antagonist → **opisthotonos**).",
      "mechanism": "**Cortical:** **Amphetamines** (↑DA/NE release + block reuptake; **CI with MAOIs** → hypertensive crisis/ICH, severe HTN, glaucoma); **Modafinil** (↑DA); **Caffeine** (blocks central **adenosine** receptors). **Brainstem (Analeptics):** **Doxapram** (stimulates carotid/aortic chemoreceptors & medulla; high dose → **clonic** convulsions); Picrotoxin (GABA antagonist). **Spinal:** **Strychnine** (competitive **glycine** antagonist → **symmetric sustained tonic** convulsions, **opisthotonos**, asphyxia).",
      "outcome": "**Strychnine Poisoning Rx:** **Quiet dark room** + **IV Diazepam / Phenobarbital** + mechanical ventilation + activated charcoal.",
      "examTrap": "**Strychnine** blocks **Glycine** in the spinal cord (**symmetric tonic** spasms + opisthotonos), whereas **Brainstem analeptics (Doxapram)** cause **asymmetric clonic** convulsions!",
      "lectureSource": "CNS stimulants 2027.pdf",
      "planOrder": 2,
      "lectureTitle": "02. CNS Stimulants",
      "origin": "Mid"
    },
    {
      "id": "s6_c10",
      "stageId": "stage_6",
      "stageTag": "Stage 6: Sleep, Headache & Pharm",
      "category": "Pharmacology",
      "emoji": "🌺",
      "title": "Opioid Analgesics (Morphine, Pethidine, Fentanyl, Tramadol)",
      "buzzwords": "**Gi-coupled (μ, δ, κ):** ↓presynaptic **Ca²⁺** + ↑postsynaptic **K⁺** → hyperpolarization. **Tolerance** to all EXCEPT **miosis & constipation**.",
      "mechanism": "**Morphine:** Analgesia, sedation, euphoria (↑NAcc DA), **miosis**, **constipation**, **urinary retention**, **respiratory depression (↑CO2 → ↑ICP)**, **histamine release (↓BP, bronchospasm)**. **CI in:** **head injury, labor, undiagnosed acute abdomen, biliary colic, asthma, BPH**. **Pethidine (Meperidine):** Preferred in **labor**, atropine-like, **norpethidine → seizures** in renal failure. **Fentanyl:** **100× morphine**. **Tramadol:** Weak μ + **↓5-HT/NE uptake** (↑seizures).",
      "outcome": "Codeine/Dextromethorphan = **antitussive**; Diphenoxylate = **antidiarrheal**; **Buprenorphine** = partial agonist (less addiction/resp depression).",
      "examTrap": "Tolerance develops to **every** opioid effect EXCEPT **miosis (pinpoint pupils)** and **constipation**; **Pethidine** metabolite **norpethidine** causes **seizures**!",
      "lectureSource": "Modified Narcotic analgesics 2027 1.pdf",
      "planOrder": 3,
      "lectureTitle": "03. Narcotic Analgesics",
      "origin": "Mid"
    },
    {
      "id": "s6_c11",
      "stageId": "stage_6",
      "stageTag": "Stage 6: Sleep, Headache & Pharm",
      "category": "Pharmacology",
      "emoji": "🚑",
      "title": "Opioid Antagonists & Addiction/Withdrawal Management",
      "buzzwords": "**Naloxone** (IV, **short-acting**) = **acute overdose & neonatal asphyxia**. **Naltrexone** (oral, **long-acting**) = **relapse prevention** (opioid & alcohol).",
      "mechanism": "**Acute Toxicity:** **Naloxone IV** (must be **repeated** because its t½ is shorter than morphine/heroin!). **Addiction Detoxification:** Substitute with long-acting **Methadone** or **Buprenorphine** and taper gradually. **Withdrawal Sympathetic Overactivity:** Treat with central **α2-agonists (Clonidine or Lofexidine)**. **Maintenance:** **Naltrexone** blocks opioid euphoria.",
      "outcome": "Always monitor overdose patients after Naloxone for **re-narcotization** as Naloxone wears off.",
      "examTrap": "**Naloxone** has a **shorter half-life** than most opioids, so **repeated doses** are required to prevent recurrent respiratory depression!",
      "lectureSource": "Modified Narcotic analgesics 2027 1.pdf",
      "planOrder": 3.5,
      "lectureTitle": "03. Narcotic Analgesics (Antagonists)",
      "origin": "Mid"
    },
    {
      "id": "s6_c12",
      "stageId": "stage_6",
      "stageTag": "Stage 6: Sleep, Headache & Pharm",
      "category": "Pharmacology",
      "emoji": "💊",
      "title": "Aspirin: Dose-Dependent Actions, Kinetics & Toxicities",
      "buzzwords": "**Irreversible COX-1/COX-2** inhibitor. **Low (75–150 mg):** antiplatelet (↓TXA2). **Intermediate (325 mg):** analgesic/antipyretic. **High (4–8 g/d):** anti-inflammatory.",
      "mechanism": "**Kinetics:** <4 g/d = **1st-order** (t½ 4h); >4 g/d = **zero-order saturation** (t½ >15h); **urine alkalinization** ↑excretion. **A/Es:** GI ulcers (↓COX-1 PGE2/PGI2), **aspirin-induced asthma** (↑leukotrienes), **nephrotoxicity** in hypovolemia, **displaces warfarin**. **Aspirin-Specific:** **Reye's syndrome** (**CI <12 yrs** in viral fever), **hyperuricemia** (<4 g/d vs uricosuric >4 g/d), **salicylism** (tinnitus, hyperventilation, mixed acid-base).",
      "outcome": "Stop aspirin **1 week before surgery**; prevent NSAID ulcers with **Misoprostol** or **Omeprazole**.",
      "examTrap": "**Low-dose (<4 g/d) Aspirin** causes **hyperuricemia** (worsens gout), and aspirin is **CONTRAINDICATED in children <12 yrs** with viral fever (**Reye's syndrome**)!",
      "lectureSource": "Non narcotic analgesics 2027.pdf",
      "planOrder": 4,
      "lectureTitle": "04. Non-narcotic Analgesics (Aspirin)",
      "origin": "Mid"
    },
    {
      "id": "s6_c13",
      "stageId": "stage_6",
      "stageTag": "Stage 6: Sleep, Headache & Pharm",
      "category": "Pharmacology",
      "emoji": "🧪",
      "title": "NSAIDs, Selective COX-2 (Celecoxib) & Paracetamol",
      "buzzwords": "**Celecoxib:** spares gastric COX-1, **↑stroke/MI risk (↓PGI2)**, **sulfa** allergy. **Paracetamol:** **COX-3 (CNS)**, **NO anti-inflammatory/platelet effect**; **>150 mg/kg** → **NAPQI**.",
      "mechanism": "**NSAIDs:** Reversible COX-1/2 (Ibuprofen best tolerated; Naproxen BID; Piroxicam GI bleed; **Indomethacin** = acute gout, **closes PDA**, aplastic anemia). **Celecoxib:** COX-2 is constitutive in **kidney** (still nephrotoxic!) & endothelium (↓PGI2 → **thrombosis**). **Paracetamol (Max 4 g/d):** 95% conjugated, 5% CYP2E1 → **NAPQI** (detoxified by **glutathione**); overdose depletes glutathione → **centrilobular hepatic necrosis** (↑**ALT**).",
      "outcome": "**Paracetamol Overdose Antidote:** **N-acetylcysteine (NAC)** (oral/IV) or methionine (restores glutathione; glutathione itself cannot enter cells).",
      "examTrap": "**Celecoxib** is **CONTRAINDICATED in TIA/stroke/IHD** (inhibits endothelial COX-2 → ↓PGI2 → thrombosis); **Paracetamol** is preferred in **gout, children, peptic ulcer & bleeding**!",
      "lectureSource": "Non narcotic analgesics 2027.pdf",
      "planOrder": 4.5,
      "lectureTitle": "04. Non-narcotic Analgesics (NSAIDs/Paracetamol)",
      "origin": "Mid"
    },
    {
      "id": "s6_c01",
      "stageId": "stage_6",
      "stageTag": "Stage 6: Sleep, Headache & Pharm",
      "category": "Anatomy & Physio",
      "emoji": "📈",
      "title": "EEG Brain Waves, Alpha Block & Wakefulness Substrates",
      "buzzwords": "**Alpha (8–13 Hz):** relaxed, eyes closed. **Beta (14–30 Hz):** alert/REM. **Theta (4–7 Hz):** drowsiness/stress. **Delta (1–4 Hz):** deep NREM sleep.",
      "mechanism": "**Alpha block:** Opening eyes or mental activity attenuates alpha (8–13 Hz) → replaced by fast low-amplitude **beta** waves. **Wakefulness Substrates:** **RAS**, Thalamus, **Posterior Hypothalamus** (histaminergic waking center), Subthalamus, Basal forebrain. **Mediators:** Catecholamines (amphetamine/L-dopa ↑arousal; reserpine ↓), **ACh** (Alzheimer's = basal forebrain ACh loss), **Histamine** (antihistamines = sedation), Glutamate.",
      "outcome": "**SCN (anterior hypothalamus)** drives the ~24h circadian rhythm using **light (zeitgeber)**.",
      "examTrap": "**Beta waves** (high-frequency, low-amplitude) appear BOTH during **alert wakefulness** AND during **REM (paradoxical) sleep**!",
      "lectureSource": "Wakefulness_and_Sleep_UBCOM.pdf",
      "planOrder": 5,
      "lectureTitle": "05. Sleep & Wakefulness Physiology (EEG)",
      "origin": "Final"
    },
    {
      "id": "s6_c02",
      "stageId": "stage_6",
      "stageTag": "Stage 6: Sleep, Headache & Pharm",
      "category": "Anatomy & Physio",
      "emoji": "🌙",
      "title": "Sleep Physiology: NREM (Slow-Wave) vs REM Sleep",
      "buzzwords": "Normal adult sleep begins with **NREM**. **REM sleep** = **80% vivid dream recall**, **muscle atonia**, **rapid eye movements**, **penile erection**, **bruxism**.",
      "mechanism": "**NREM (SWS):** ↓HR, ↓BP, ↓RR, ↓metabolism, **pulsatile GH & gonadotropin release**, ↓muscle tone, **NO dreaming**; generated by **anterior hypothalamus**, medullary synchronizing zone (NTS), and basal forebrain (inhibiting posterior hypothalamic histamine & RPO). **REM:** **β-rhythm EEG**, irregular HR/RR, **impaired thermoregulation**, **harder to wake** (yet immediately alert upon waking).",
      "outcome": "NREM = **metabolic restoration**; REM = **mental well-being & learning/memory**.",
      "examTrap": "It is **MORE difficult** to awaken a person from **REM sleep** than NREM sleep, even though the REM EEG looks awake (**paradoxical sleep**)!",
      "lectureSource": "Wakefulness_and_Sleep_UBCOM.pdf",
      "planOrder": 5.5,
      "lectureTitle": "05. Sleep & Wakefulness Physiology (NREM/REM)",
      "origin": "Final"
    },
    {
      "id": "s6_c03",
      "stageId": "stage_6",
      "stageTag": "Stage 6: Sleep, Headache & Pharm",
      "category": "Pathology & Clinical",
      "emoji": "🤕",
      "title": "Headache Classification & Migraine Pathophysiology",
      "buzzwords": "Headache = **above orbitomeatal line** (CN V + C1–C3; brain parenchyma has **NO pain receptors**). **Cortical Spreading Depression (CSD)** = aura; **CGRP** = pain/vasodilation.",
      "mechanism": "**Migraine (15–20% women, onset <40y):** **CSD** (slow wave of depolarization → suppression) causes **visual aura** (**teichopsia / fortification spectra**, scotomas, 5–60 min) → activates **trigeminovascular system** → releases **CGRP** → dural vasodilation + neurogenic inflammation → unilateral **throbbing** headache + **nausea/vomiting + photophobia/phonophobia**. **Chronic migraine:** ≥15 d/mo for >3 mo (≥8 migraine days).",
      "outcome": "Avoid **Medication-Overuse Headache (MOH):** limit triptans/ergots to **<10 days/mo** and simple analgesics/NSAIDs to **<15 days/mo**.",
      "examTrap": "Migraine is a **neurovascular** disorder: **Cortical Spreading Depression (CSD)** causes the **aura**, and **CGRP** release drives the trigeminovascular **headache**!",
      "lectureSource": "71)Headaches  2.pdf",
      "planOrder": 6,
      "lectureTitle": "06. Headache (Types & Clinical Approach)",
      "origin": "Final"
    },
    {
      "id": "s6_c04",
      "stageId": "stage_6",
      "stageTag": "Stage 6: Sleep, Headache & Pharm",
      "category": "Pathology & Clinical",
      "emoji": "⚡",
      "title": "Tension-Type Headache (TTH) & Cluster Headache",
      "buzzwords": "**TTH:** bilateral band-like, **Amitriptyline** 1st-line preventive. **Cluster:** males 20–40y, **excruciating retro-orbital pain (15–180 min)** + **ipsilateral autonomic signs** + **restlessness/pacing**.",
      "mechanism": "**TTH:** Peripheral/central sensitization of myofascial nociceptors; Acute = **NSAIDs/acetaminophen**; Preventive = **Amitriptyline**. **Cluster:** **Hypothalamic activation** (circadian/seasonal periodicity, nocturnal attacks) → **conjunctival injection, lacrimation, rhinorrhea, partial Horner's (ptosis/miosis)**.",
      "outcome": "**Cluster Acute Rx:** **100% O2 (12–15 L/min)** (1st-line) + **Sumatriptan 6 mg SC** (conventional analgesics ineffective!). **Cluster Prophylaxis:** **Verapamil** (1st-line, monitor ECG), **Prednisone** bridge, **Lithium** (chronic), **Galcanezumab** (episodic).",
      "examTrap": "Unlike migraine patients (who lie still in a dark room), **Cluster headache** patients are **agitated and pace/rock**, and require **100% O2 + SC Sumatriptan** (plus **Verapamil** prophylaxis)!",
      "lectureSource": "71)Headaches  2.pdf",
      "planOrder": 6.5,
      "lectureTitle": "06. Headache (TTH & Cluster)",
      "origin": "Final"
    },
    {
      "id": "s6_c05",
      "stageId": "stage_6",
      "stageTag": "Stage 6: Sleep, Headache & Pharm",
      "category": "Pharmacology",
      "emoji": "💊",
      "title": "Acute Migraine Pharmacology (Triptans, Ergots, Ditans, Gepants)",
      "buzzwords": "**Sumatriptan** = DOC for moderate-severe outpatient migraine. **Lasmiditan (5-HT1F)** & **Gepants** cause **NO vasoconstriction** (safe in CAD/stroke!).",
      "mechanism": "**Triptans (Sumatriptan, Rizatriptan):** **5-HT1B/1D agonists** → cranial vasoconstriction + ↓CGRP. **Ergotamine / DHE:** Prolonged (>48h) attacks; chronic use → **valvular heart disease**; **NO ergots within 24h of triptans**. **Ditans (Lasmiditan):** **5-HT1F** (no driving for 8h). **Gepants (Ubrogepant, Rimegepant):** **CGRP receptor blockers**. **Metoclopramide:** IV monotherapy in ER + prokinetic for oral drugs.",
      "outcome": "**Triptan/Ergot Contraindications:** IHD, Prinzmetal angina, stroke/TIA, uncontrolled HTN, pregnancy, MAOIs, hemiplegic/brainstem migraine.",
      "examTrap": "In a migraine patient with **coronary artery disease or stroke history**, **Triptans and Ergots are CONTRAINDICATED**—use **Gepants (Rimegepant/Ubrogepant)** or **Lasmiditan**!",
      "lectureSource": "71)Headaches  2.pdf",
      "planOrder": 7,
      "lectureTitle": "07. Antimigraine Drugs (Acute)",
      "origin": "Final"
    },
    {
      "id": "s6_c06",
      "stageId": "stage_6",
      "stageTag": "Stage 6: Sleep, Headache & Pharm",
      "category": "Pharmacology",
      "emoji": "🛡️",
      "title": "Migraine Prophylaxis Pharmacology",
      "buzzwords": "Indicated if **≥2–3 attacks/month**; trial for **3–6 months** (goal **≥50% reduction**). **Propranolol / Timolol** = classic DOC.",
      "mechanism": "**1. β-blockers:** Propranolol, Metoprolol, Timolol. **2. Anticonvulsants:** **Valproate** (avoid in pregnancy), **Topiramate** (↓trigeminal firing). **3. TCAs:** **Amitriptyline** (great if insomnia/depression). **4. Anti-CGRP mAbs:** **Erenumab** (CGRP receptor), **Fremanezumab / Galcanezumab / Eptinezumab** (CGRP ligand). **5. Gepants:** Atogepant, Rimegepant. **6. OnabotulinumtoxinA:** **Chronic migraine** (31 sites q12 wks).",
      "outcome": "Address **medication overuse** first, as analgesic overuse blunts preventive therapy efficacy.",
      "examTrap": "**OnabotulinumtoxinA (Botox)** is approved specifically for **CHRONIC migraine** (≥15 headache days/mo), NOT episodic migraine!",
      "lectureSource": "71)Headaches  2.pdf",
      "planOrder": 7.5,
      "lectureTitle": "07. Antimigraine Drugs (Prophylaxis)",
      "origin": "Final"
    }
  ],
  "cheatSheets": [
    {
      "id": "cs_s1_tracts",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "title": "Spinal Cord Tracts: Origin, Decussation & Lesion Deficit",
      "subtitle": "High-yield neuroanatomy & clinical localization for ascending and descending pathways",
      "headers": [
        "Tract",
        "Function / Modality",
        "1st / 2nd / 3rd Order or Origin",
        "Site of Decussation",
        "Cord Lesion Deficit"
      ],
      "rows": [
        [
          "**Posterior Column (DCML)** (Gracilis <T6, Cuneatus ≥T6)",
          "Fine touch, 2-pt discrimination, stereognosis, vibration, conscious proprioception",
          "1° DRG → 2° Medulla (gracile/cuneate nuclei) → 3° VPL thalamus",
          "**Medulla** (internal arcuate fibers / sensory decussation)",
          "**Ipsilateral** loss below lesion (sensory ataxia, +ve Romberg)"
        ],
        [
          "**Lateral Spinothalamic**",
          "Pain & temperature",
          "1° DRG → Lissauer's (1–2 seg) → 2° Substantia gelatinosa → 3° VPL",
          "**Spinal cord** (anterior white commissure, within 1–2 segments)",
          "**Contralateral** loss starting **1–2 segments below** lesion"
        ],
        [
          "**Anterior Spinothalamic**",
          "Crude touch, pressure, tickle, itch",
          "1° DRG → 2° Posterior horn → 3° VPL thalamus",
          "**Spinal cord** (anterior white commissure)",
          "**Contralateral** mild/partial crude touch loss"
        ],
        [
          "**Posterior Spinocerebellar**",
          "Unconscious proprioception (lower limb/trunk)",
          "Clarke's nucleus (T1–L2/L3) → **ICP** → Cerebellum",
          "**Uncrossed** (ipsilateral)",
          "**Ipsilateral** cerebellar ataxia"
        ],
        [
          "**Anterior Spinocerebellar**",
          "Unconscious proprioception / locomotion",
          "Spinal border cells → **SCP** → Cerebellum",
          "**Double-crossed** (cord + cerebellum)",
          "**Ipsilateral** cerebellar ataxia"
        ],
        [
          "**Lateral Corticospinal (85–90%)**",
          "Fine skilled voluntary movement (distal limbs)",
          "Area 4 (Betz), Area 6, Parietal 3,1,2 → AHC",
          "**Lower Medulla** (pyramidal decussation)",
          "**Ipsilateral** UMNL below lesion; **Contralateral** if above medulla"
        ],
        [
          "**Anterior Corticospinal (10–15%)**",
          "Postural / axial & proximal muscles",
          "Motor cortex → cervical/upper thoracic AHC",
          "**Segmental** in spinal cord",
          "Mild axial weakness (bilateral compensation)"
        ],
        [
          "**Rubrospinal**",
          "Facilitates **flexors**, inhibits extensors",
          "Red nucleus (midbrain)",
          "**Midbrain** (ventral tegmental decussation)",
          "Loss of flexor facilitation"
        ],
        [
          "**Lateral Vestibulospinal**",
          "Facilitates **extensors** (balance/posture)",
          "Lateral vestibular nucleus",
          "**Uncrossed** (ipsilateral)",
          "Impaired balance/extensor tone"
        ]
      ]
    },
    {
      "id": "cs_s1_syndromes",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "title": "Spinal Cord Syndromes Comparison",
      "subtitle": "Side-by-side pattern recognition for incomplete and complete cord lesions",
      "headers": [
        "Syndrome",
        "Classic Causes",
        "Motor Deficit",
        "Pain & Temperature",
        "Vibration & Proprioception"
      ],
      "rows": [
        [
          "**Complete Transection**",
          "Trauma, transverse myelitis, hemorrhage",
          "Bilateral **LMN at level**, bilateral **UMN below** (flaccid in shock → spastic)",
          "**Lost** bilaterally below lesion",
          "**Lost** bilaterally below lesion (+ sphincter loss)"
        ],
        [
          "**Brown-Séquard (Hemisection)**",
          "Stab/gunshot wound, MS, tumor",
          "**Ipsilateral** LMN at level; **Ipsilateral** UMN below",
          "**Contralateral** loss (1–2 segments below)",
          "**Ipsilateral** loss below lesion"
        ],
        [
          "**Anterior Cord Syndrome**",
          "**Anterior spinal artery occlusion**, flexion-compression",
          "Bilateral **UMN paralysis** below (LMN at level)",
          "**Lost** bilaterally below lesion",
          "**PRESERVED** (posterior columns spared) — *Worst prognosis*"
        ],
        [
          "**Posterior Cord Syndrome**",
          "**Tabes dorsalis**, PSA infarct, MS",
          "**Spared** (normal power)",
          "**Spared**",
          "**Lost** bilaterally (sensory ataxia, +ve Romberg, stamping gait)"
        ],
        [
          "**Posterolateral (SACD)**",
          "**Vitamin B12** or copper deficiency, HIV, MTX",
          "Bilateral **UMN weakness** (spastic paraparesis)",
          "**Spared**",
          "**Lost** bilaterally (sensory ataxia + Babinski)"
        ],
        [
          "**Central Cord Syndrome**",
          "**Syringomyelia**, hyperextension trauma, intramedullary tumor",
          "Small: spared; Large: LMN hands / UE > LE weakness",
          "**Cape-like / jacket** dissociated loss at level",
          "**PRESERVED**"
        ],
        [
          "**Anterior Horn Cell**",
          "**Poliomyelitis**, SMA, PMA",
          "Pure **LMN** (flaccid, atrophy, fasciculations)",
          "**Spared**",
          "**Spared**"
        ],
        [
          "**ALS (Combined AHC + CST)**",
          "Amyotrophic lateral sclerosis",
          "**Mixed UMN + LMN** (spasticity + fasciculations/atrophy)",
          "**Spared**",
          "**Spared**"
        ]
      ]
    },
    {
      "id": "cs_s1_umn_lmn",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "title": "UMNL vs LMNL & Hemiplegia Localization",
      "subtitle": "Distinguishing upper vs lower motor neuron signs and localizing pyramidal lesions",
      "headers": [
        "Feature / Site",
        "Key Clinical Findings",
        "Superficial & Deep Reflexes",
        "Distinguishing Pearl / Exam Trap"
      ],
      "rows": [
        [
          "**UMNL (Chronic / Spastic)**",
          "Spasticity (**clasp-knife**), distal > proximal weakness, **minimal disuse atrophy**, **no fasciculations**",
          "**Hyperreflexia**, **clonus**, **+ve Babinski**, **absent** abdominal/cremasteric",
          "Acute UMNL starts in **Flaccid Shock Stage (2–6 wks)** before spasticity"
        ],
        [
          "**LMNL**",
          "Flaccidity (**hypotonia**), **severe denervation atrophy**, **fasciculations**",
          "**Hypo/areflexia**, **absent Babinski**",
          "Peripheral neuropathy = distal + glove-stocking; Myopathy = proximal + no sensory loss"
        ],
        [
          "**Cortical Hemiplegia**",
          "Contralateral mono/hemiplegia (face/arm > leg), cortical sensory loss, **aphasia**, **seizures**, coma",
          "Contralateral UMN signs",
          "**5 Cs** (Contralateral weakness, Cortical sensory, Cognitive, Convulsions, Coma)"
        ],
        [
          "**Capsular Hemiplegia**",
          "Dense **equal** contralateral hemiplegia (face/arm/leg) + hemihypoesthesia + homonymous hemianopia",
          "Contralateral UMN signs",
          "**3 Hs + 3 No's** (**NO** seizures, **NO** coma, **NO** aphasia)"
        ],
        [
          "**Brainstem Crossed Hemiplegia**",
          "**Ipsilateral LMN CN palsy** + **Contralateral hemiplegia**",
          "Contralateral UMN + Ipsilateral LMN CN",
          "*Weber/Benedikt* (CN III), *Millard-Gubler* (CN VII ± VI), *Avellis* (IX, X), *Jackson* (XI, XII)"
        ]
      ]
    },
    {
      "id": "cs_s1_conus_afp",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "title": "Conus Medullaris vs Cauda Equina & AFP Differential",
      "subtitle": "High-yield surgical emergencies and Acute Flaccid Paralysis (AFP) look-alikes",
      "headers": [
        "Condition",
        "Anatomical Site",
        "Motor & Reflexes",
        "Sensory & Sphincters",
        "Key Differentiator"
      ],
      "rows": [
        [
          "**Conus Medullaris**",
          "S3–S5 cord segments (at L1)",
          "Minimal leg weakness; **absent anal reflex**",
          "**Symmetric** saddle anesthesia; **early** severe incontinence",
          "Sudden onset, bilateral symmetric, mild pain"
        ],
        [
          "**Cauda Equina**",
          "L2–Co1 nerve roots (LMN)",
          "**Asymmetric** LMN leg weakness; **absent ankle jerk (S1)**",
          "**Asymmetric** saddle anesthesia; **late** retention/overflow",
          "Severe **sciatica**; L4/5 or L5/S1 disc → **Emergent surgery**"
        ],
        [
          "**Poliomyelitis**",
          "Anterior horn cells (Enterovirus)",
          "**Asymmetric** AFP; **absent DTRs**",
          "**Preserved sensation**; CSF lymphocytic pleocytosis",
          "**2 stool samples** ≥24h apart within 14d; **IPV** prevents VAPP"
        ],
        [
          "**Guillain–Barré (GBS)**",
          "Peripheral nerve myelin",
          "**Symmetric ascending** AFP; **absent DTRs**",
          "Mild paresthesias / sensory symptoms",
          "Ascending symmetric + albuminocytologic dissociation"
        ],
        [
          "**Botulism**",
          "NMJ (presynaptic ACh block)",
          "**Symmetric descending** AFP + **bulbar CN palsies**",
          "**Preserved sensation**",
          "Descending paralysis + diplopia/dysphagia"
        ]
      ]
    },
    {
      "id": "cs_s1_fractures_tumors",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord",
      "title": "Spinal Fractures & Spinal Cord Tumors",
      "subtitle": "Orthopedic trauma mechanisms and CNS tumor histopathology",
      "headers": [
        "Entity",
        "Mechanism / Cell of Origin",
        "Key Pathology / Imaging Feature",
        "Management / Exam Pearl"
      ],
      "rows": [
        [
          "**Jefferson Fracture**",
          "C1 ring (**axial loading**)",
          "CT shows C1 lateral mass displacement",
          "Unstable → **Halo jacket 3 months**"
        ],
        [
          "**Hangman's Fracture**",
          "C2/C3 bilateral pedicle (**hyperextension**)",
          "Traumatic spondylolisthesis of C2 on C3",
          "Mostly non-operative (halo jacket / brace)"
        ],
        [
          "**Burst vs Chance Fracture**",
          "Burst: **axial load**; Chance: **flexion-distraction**",
          "Burst: bony fragments in canal; Chance: **GI/aortic injury**",
          "Deteriorating neuro deficit = **surgery**"
        ],
        [
          "**Astrocytoma (WHO I–IV)**",
          "Astrocytes (most common glioma)",
          "Infiltrative; Grade IV = **Glioblastoma Multiforme**",
          "Spread via CSF; rarely metastasize outside CNS"
        ],
        [
          "**Ependymoma**",
          "Ependymal lining of ventricles/central canal",
          "**Rosettes & perivascular pseudorosettes**",
          "Kids: **4th ventricle**; Adults: **lumbar spinal cord**"
        ],
        [
          "**Meningioma**",
          "Arachnoid cap cells (mostly benign)",
          "**Cell whorls + Psammoma bodies**",
          "Foramen magnum meningioma → **U-syndrome**"
        ],
        [
          "**Schwannoma vs Neurofibroma**",
          "Schwann cells (benign nerve sheath)",
          "Schwannoma: whorled fibrocellular bundles (thoracic intradural); Neurofibroma: **rich in collagen**",
          "Both benign peripheral nerve sheath tumors"
        ]
      ]
    },
    {
      "id": "cs_s2_brainstem",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Brainstem & CN",
      "title": "Brainstem Anatomy & Crossed Syndromes",
      "subtitle": "External landmarks, cranial nerve exits, and classic vascular/compressive syndromes",
      "headers": [
        "Level / Syndrome",
        "Key Anatomical Landmarks / Embryology",
        "Ipsilateral Deficit",
        "Contralateral Deficit"
      ],
      "rows": [
        [
          "**Midbrain (Weber Syndrome)**",
          "PCA branch; **Crus cerebri + CN III** (Superior colliculus level)",
          "**CN III palsy** (ptosis, dilated pupil, down-and-out eye)",
          "**Contralateral hemiplegia** (face, arm, leg)"
        ],
        [
          "**Midbrain (CN IV Nucleus)**",
          "Inferior colliculus level; **exits dorsally & decussates**",
          "Superior oblique palsy is **contralateral** to nucleus",
          "**Contralateral** superior oblique palsy (diplopia looking down/in)"
        ],
        [
          "**Pons (Millard-Gubler / Foville)**",
          "Metencephalon; **Ventral pons / basilar perforators**",
          "**CN VI** (medial strabismus) + **CN VII** (LMN facial palsy)",
          "**Contralateral hemiplegia**"
        ],
        [
          "**Pontocerebellar Angle (CPA)**",
          "Groove between pons, medulla & cerebellum",
          "**CN VIII** (deafness, tinnitus, vertigo) + **CN VII** + **CN V** + **ataxia**",
          "None (unless brainstem compressed)"
        ],
        [
          "**Medulla (Pre- vs Post-Olivary)**",
          "Myelencephalon; **90% pyramidal decussation**",
          "**Pre-olivary:** CN XII; **Post-olivary:** CN IX, X, XI",
          "Pyramidal lesion above decussation → contralateral hemiplegia"
        ]
      ]
    },
    {
      "id": "cs_s2_cerebellum",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Brainstem & CN",
      "title": "Cerebellar Divisions, Peduncles & Syndromes",
      "subtitle": "Phylogenetic lobes, input/output tracts, and ipsilateral localization",
      "headers": [
        "Division / Syndrome",
        "Anatomical Correlate",
        "Key Connections",
        "Clinical Manifestations"
      ],
      "rows": [
        [
          "**Archicerebellum (Vestibulocerebellum)**",
          "**Flocculonodular lobe**",
          "Vestibular apparatus ↔ **ICP (Juxtarestiform)**",
          "**Truncal & gait ataxia**, **vertigo**, **nystagmus**, disequilibrium"
        ],
        [
          "**Paleocerebellum (Spinocerebellum)**",
          "**Anterior lobe + Vermis**",
          "Dorsal/Ventral SCT (**ICP / SCP**)",
          "**Hypotonia**, **truncal/gait ataxia**, **titubation**, impaired posture"
        ],
        [
          "**Neocerebellum (Cerebrocerebellum)**",
          "**Posterior lobe (Lateral hemispheres)**",
          "Corticopontocerebellar (**MCP**) → Dentothalamic (**SCP**)",
          "**Ipsilateral limb ataxia**: **intention tremor**, **dysmetria**, **dysdiadochokinesia**, **staccato speech**, **pendular reflexes**, **rebound**"
        ],
        [
          "**Cerebellar Cortex & Fibers**",
          "3 layers: Molecular, **Purkinje (output)**, Granular",
          "**Climbing fibers** = **Inferior olive ONLY**; **Mossy** = all others",
          "Blood supply: **SCA & AICA** (Basilar) + **PICA** (Vertebral)"
        ]
      ]
    },
    {
      "id": "cs_s2_cranial_nerves",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Brainstem & CN",
      "title": "Cranial Nerves Master Table (CN I–XII)",
      "subtitle": "Brainstem level, skull exit, primary functions, and hallmark lesion signs",
      "headers": [
        "CN",
        "Brainstem Level / Exit",
        "Nuclei / Key Components",
        "Lesion / Clinical Pearl"
      ],
      "rows": [
        [
          "**I (Olfactory)**",
          "Forebrain (Cribriform plate)",
          "Olfactory bulb (mitral/tufted) → periamygdaloid/prepiriform",
          "Anosmia; only sense bypassing thalamus"
        ],
        [
          "**II (Optic)**",
          "Forebrain (Optic canal)",
          "Nasal retina crosses at chiasm → **LGB** → Area 17",
          "Afferent limb of pupillary light reflex"
        ],
        [
          "**III (Oculomotor)**",
          "Midbrain (Sup. colliculus; SOF)",
          "Motor (SR, IR, MR, IO, LPS) + **Edinger-Westphal** (pupil)",
          "Ptosis, dilated fixed pupil, down-and-out eye"
        ],
        [
          "**IV (Trochlear)**",
          "Midbrain (Inf. colliculus; **dorsal exit**)",
          "Superior oblique (GSE); **decussates**",
          "Vertical diplopia (trouble looking down/reading)"
        ],
        [
          "**V (Trigeminal)**",
          "Pons (V1 SOF, V2 Rotundum, V3 **Ovale**)",
          "Main sensory, Spinal (pain/temp), Mesencephalic (proprio), Motor (**V3**)",
          "Loss of facial sensation; **afferent corneal reflex**; jaw deviates to lesion"
        ],
        [
          "**VI (Abducens)**",
          "Pontomedullary junction (SOF)",
          "Lateral rectus (GSE)",
          "Medial deviation (esotropia), horizontal diplopia"
        ],
        [
          "**VII (Facial)**",
          "Pons/CPA (**IAM → Stylomastoid**)",
          "Motor (face, stapedius), **Sup. salivatory**, **Solitarius** (ant 2/3 taste)",
          "**UMN:** lower face; **LMN (Bell's):** entire ipsilateral face; **efferent corneal**"
        ],
        [
          "**IX (Glossopharyngeal)**",
          "Medulla post-olivary (**Jugular**)",
          "**Ambiguus** (stylopharyngeus), **Inf. salivatory** (parotid), **Solitarius** (post 1/3)",
          "**Loss of gag reflex (afferent)** + post 1/3 taste/sensation"
        ],
        [
          "**X (Vagus)**",
          "Medulla post-olivary (**Jugular**)",
          "**Ambiguus** (pharynx/palate/larynx), **Dorsal motor** (viscera)",
          "Dysphagia, hoarseness, **uvula deviates to NORMAL side**, loss of cough"
        ]
      ]
    },
    {
      "id": "cs_s2_ans",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Brainstem & CN",
      "title": "Autonomic Nervous System (ANS) Receptors & Organ Effects",
      "subtitle": "Sympathetic vs Parasympathetic outflows, neurotransmitters, receptors, and key drugs",
      "headers": [
        "System / Receptor",
        "Outflow / Location",
        "Neurotransmitter / Mechanism",
        "Major Organ Effects & Drugs"
      ],
      "rows": [
        [
          "**Sympathetic (Thoracolumbar)**",
          "**T1–L2** (short pre, long post)",
          "Pre: **ACh (Nn)**; Post: **NE** (except **sweat glands = ACh**)",
          "Fight or flight; Adrenal medulla releases **Epi > NE**"
        ],
        [
          "**Parasympathetic (Craniosacral)**",
          "**CN III, VII, IX, X & S2–S4** (long pre, short post)",
          "Pre: **ACh (Nn)**; Post: **ACh (M2/M3)**",
          "Rest & digest; **Atropine** blocks muscarinic (NOT Nn)"
        ],
        [
          "**α1 & α2 Adrenergic**",
          "Vessels, iris radial, sphincters (α1); Presynaptic (α2)",
          "α1: smooth muscle contraction; α2: ↓NE & ↓insulin",
          "α1: **vasoconstriction, mydriasis, sphincter closure, ejaculation**"
        ],
        [
          "**β1, β2, β3 Adrenergic**",
          "Heart/JG cells (β1); Bronchi (β2); Fat/Detrusor (β3)",
          "β1: ↑HR/contractility/renin; β2: **bronchodilation**; β3: detrusor relax",
          "**Salbutamol** (β2 agonist) treats asthma; **nonselective β-blockers** worsen asthma"
        ],
        [
          "**M2 & M3 Muscarinic**",
          "Heart SA/AV (M2); Glands/Bronchi/Detrusor (M3)",
          "M2: **↓HR & AV conduction**; M3: ↑secretion, bronchoconstriction, voiding",
          "**Atropine** blocks M2 → **tachycardia**"
        ]
      ]
    },
    {
      "id": "cs_s3_cortex",
      "stageId": "stage_3",
      "stageTag": "Stage 3: Cerebrum & Psych",
      "title": "Cerebral Cortical Areas (Brodmann Localization & Lesions)",
      "subtitle": "High-yield motor, sensory, language, and visual cortical syndromes",
      "headers": [
        "Brodmann Area / Region",
        "Primary Function",
        "Irritative Lesion",
        "Destructive Lesion / Syndrome"
      ],
      "rows": [
        [
          "**Area 4 (Precentral)**",
          "Contralateral voluntary skilled movement",
          "**Jacksonian motor march**",
          "Contralateral monoplegia / UMN signs"
        ],
        [
          "**Area 6 (Premotor / SMA)**",
          "Motor planning & sequencing",
          "—",
          "**Apraxia** + contralateral hypertonia"
        ],
        [
          "**Area 8 (Frontal Eye Field)**",
          "Voluntary conjugate saccades to opposite side",
          "Eyes deviate **AWAY** from focus",
          "Eyes deviate **TOWARD** lesion"
        ],
        [
          "**Areas 44, 45 (Broca)**",
          "Speech production (dominant hemisphere)",
          "—",
          "**Broca (non-fluent) aphasia** (comprehension intact)"
        ],
        [
          "**Areas 1, 2, 3 (Postcentral)**",
          "Cortical sensation (2-pt, graphesthesia)",
          "**Jacksonian sensory march**",
          "Contralateral cortical sensory loss"
        ],
        [
          "**Areas 5, 7 (Sup. Parietal)**",
          "Stereognosis & visuospatial integration",
          "—",
          "**Astereognosis** (5); **Left hemineglect** (Rt 7)"
        ],
        [
          "**Area 39 (Angular Gyrus)**",
          "Reading, writing, calculation (dominant)",
          "—",
          "**Alexia** + **Gerstmann syndrome** (agraphia, acalculia, finger agnosia, R-L disorientation)"
        ],
        [
          "**Area 40 (Supramarginal)**",
          "Praxis & phonological repetition (dominant)",
          "—",
          "**Ideomotor apraxia** & **Conduction aphasia**"
        ],
        [
          "**Area 22 (Wernicke)**",
          "Language comprehension (dominant)",
          "—",
          "**Wernicke (fluent) aphasia** (poor comprehension & repetition)"
        ],
        [
          "**Area 37 / Area 28 / Area 34**",
          "Face recognition (37); Memory (28); Smell (34)",
          "**Uncinate fits** (olfactory, 34)",
          "**Prosopagnosia** (37); **Alzheimer's** (28)"
        ],
        [
          "**Area 17 / Areas 18, 19**",
          "Primary visual (17); Recognition/pursuit (18,19)",
          "Unformed flashes (17); Formed (18,19)",
          "**Homonymous hemianopia** (17); **Visual agnosia** (18,19)"
        ]
      ]
    },
    {
      "id": "cs_s3_diencephalon_bg",
      "stageId": "stage_3",
      "stageTag": "Stage 3: Cerebrum & Psych",
      "title": "Diencephalon & Movement Disorders Summary",
      "subtitle": "Thalamic/hypothalamic localization and hypokinetic vs hyperkinetic basal ganglia syndromes",
      "headers": [
        "Disorder / Nucleus",
        "Pathology / Mechanism",
        "Hallmark Clinical Features",
        "First-Line Treatment"
      ],
      "rows": [
        [
          "**Dejerine–Roussy Syndrome**",
          "Thalamic stroke (VPL/VPM)",
          "Contralateral sensory loss → delayed **burning pain + allodynia**",
          "Neuropathic pain agents (refractory)"
        ],
        [
          "**Hypothalamic Lesions**",
          "VMN (satiety) / SCN / Supraoptic",
          "**VMN:** obesity; **ADH loss:** Central DI; **Mammillary:** amnesia",
          "Hormone replacement / treat cause"
        ],
        [
          "**Hemiballismus**",
          "**Contralateral Subthalamic Nucleus (STN)** stroke",
          "Violent, involuntary proximal **flinging** movements",
          "Treat cause + **Tetrabenazine / Haloperidol**"
        ],
        [
          "**Parkinson's Disease**",
          "SNc loss (**Lewy bodies**); ↓DA / ↑ACh",
          "**TRAP:** 4–6 Hz **resting pill-rolling tremor**, rigidity, bradykinesia, postural instability",
          "**Levodopa/Carbidopa** (mainstay); **Pramipexole/Ropinirole** (<60y)"
        ],
        [
          "**Chorea (Huntington's)**",
          "Striatal degeneration",
          "Dance-like jerks + **motor impersistence** + dementia",
          "**VMAT2 inhibitors** (Tetrabenazine, Deutetrabenazine)"
        ],
        [
          "**Dystonia / Essential Tremor**",
          "Sustained spasms vs Postural/kinetic tremor",
          "Dystonia: **geste antagoniste**; ET: action tremor",
          "Focal dystonia: **Botulinum toxin**; ET: **Propranolol / Primidone**"
        ]
      ]
    },
    {
      "id": "cs_s3_epilepsy",
      "stageId": "stage_3",
      "stageTag": "Stage 3: Cerebrum & Psych",
      "title": "Epilepsy Syndromes & Antiepileptic Drugs (ASMs)",
      "subtitle": "ILAE 2025 seizure classification, EEG signatures, drug mechanisms, and exam traps",
      "headers": [
        "Syndrome / Drug",
        "Key Clinical & EEG Signature",
        "1st-Line / Mechanism",
        "Drugs to Avoid / Key Adverse Effects"
      ],
      "rows": [
        [
          "**Typical Absence (CAE)**",
          "5–20s staring, **no aura/postictal**, hyperventilation; **3 Hz spike-wave**",
          "**Ethosuximide** (T-type Ca²⁺ block) or Valproate",
          "**AVOID** Carbamazepine, Oxcarbazepine, Phenytoin"
        ],
        [
          "**Juvenile Myoclonic (JME)**",
          "Morning myoclonic jerks + GTCs, sleep deprivation; **4–6 Hz polyspike-wave**",
          "**Levetiracetam (SV2A)** or **Valproate**",
          "**AVOID** Carbamazepine/Phenytoin; avoid Valproate in pregnancy"
        ],
        [
          "**Temporal Lobe (TLE)**",
          "**Hippocampal sclerosis**; déjà vu, rising epigastric aura, **automatisms**, postictal confusion",
          "**Carbamazepine, Lamotrigine, Levetiracetam**; **Lobectomy** if DRE",
          "Often drug-resistant (30–40% DRE)"
        ],
        [
          "**Status Epilepticus**",
          "Seizure **>5 min** or ≥2 without recovery",
          "**IV Lorazepam / IM Midazolam** → **IV Phenytoin / Fosphenytoin / Valproate / Levetiracetam**",
          "Refractory → **Propofol / Midazolam** infusion"
        ],
        [
          "**Phenytoin / Carbamazepine**",
          "Na⁺ channel blockers (**CYP450 Inducers**)",
          "Focal & GTC seizures; Trigeminal neuralgia (Carbamazepine)",
          "Phenytoin: **gum hyperplasia, hirsutism, fetal hydantoin**; CBZ: **SIADH, agranulocytosis**"
        ],
        [
          "**Valproate / Lamotrigine / Topiramate**",
          "Broad-spectrum ASMs",
          "Valproate (**CYP Inhibitor**): ↑GABA + Na⁺/Ca²⁺ block",
          "Valproate: **spina bifida, hepatotoxicity**; Lamotrigine: **SJS**; Topiramate: **stones, wt loss**"
        ]
      ]
    },
    {
      "id": "cs_s3_psychopharm",
      "stageId": "stage_3",
      "stageTag": "Stage 3: Cerebrum & Psych",
      "title": "Psychopharmacology: Antipsychotics & Antidepressants",
      "subtitle": "Receptor profiles, extrapyramidal side effects, and life-threatening toxicities",
      "headers": [
        "Drug Class / Agent",
        "Mechanism of Action",
        "Key Clinical Uses",
        "Hallmark Adverse Effects & Management"
      ],
      "rows": [
        [
          "**Typical Antipsychotics** (Chlorpromazine, Haloperidol)",
          "Potent **D2 antagonism** (mesolimbic + BG)",
          "Psychosis, acute agitation, antiemetic",
          "**EPSEs** (dystonia/akathisia/parkinsonism → **Benztropine**); **Tardive Dyskinesia** (avoid routine anticholinergics!); **NMS** (**Dantrolene**); **4 Cs**"
        ],
        [
          "**Atypical Antipsychotics** (Risperidone, Olanzapine, Clozapine)",
          "Equal **5-HT2 & D2** antagonism",
          "Positive & negative schizophrenia; **Clozapine** = 30% resistant",
          "Less EPSE; Clozapine: **agranulocytosis & seizures**; Olanzapine/Clozapine: **weight gain, insulin resistance**"
        ],
        [
          "**TCAs** (Imipramine, Amitriptyline)",
          "↓NE & 5-HT reuptake + **H1, M, α1 block**",
          "Depression, **neuropathic pain**, **enuresis** (Imipramine)",
          "Atropine-like, postural hypotension, **arrhythmias, convulsions** → Overdose Rx: **NaHCO3**"
        ],
        [
          "**SSRIs / SNRIs / Bupropion**",
          "SSRIs (↓5-HT); SNRIs (↓5-HT/NE); Bupropion (↑NE/DA)",
          "Depression, OCD/Bulimia/PTSD (SSRIs); **Smoking cessation** (Bupropion)",
          "SSRIs: **sexual dysfunction**; Bupropion: **NO sexual dysfunction**, ↑seizures; SNRIs: **HTN**"
        ],
        [
          "**MAOIs** (Tranylcypromine, Moclobemide)",
          "Inhibit MAO-A/B → ↑monoamine stores",
          "**Atypical depression** (\"HOPA\"), panic/phobias",
          "**Cheese reaction** (tyramine → hypertensive crisis); **Serotonin syndrome** with SSRIs/Pethidine"
        ]
      ]
    },
    {
      "id": "cs_s4_eye",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses",
      "title": "Acute vs Chronic Visual Loss & Refractive Errors",
      "subtitle": "High-yield ophthalmology differential diagnosis and emergency management",
      "headers": [
        "Condition",
        "Onset & Pain",
        "Hallmark Clinical / Fundus Clue",
        "Key Management / Exam Pearl"
      ],
      "rows": [
        [
          "**Acute Angle-Closure Glaucoma**",
          "Acute, **SEVERE pain**",
          "Red eye, **halos**, headache, nausea/vomiting, ↑↑IOP",
          "**Ophthalmic emergency**; lower IOP urgently"
        ],
        [
          "**Retinal Detachment**",
          "Acute, **painless**",
          "**Flashes, floaters, curtain/shadow** over vision",
          "Urgent **laser, scleral buckle, or vitrectomy**"
        ],
        [
          "**CRAO vs CRVO**",
          "Acute, **painless**",
          "CRAO: sudden profound loss; CRVO: **\"blood and thunder\"**",
          "CRAO = artery; CRVO = dilated tortuous veins"
        ],
        [
          "**Optic Neuritis**",
          "Acute/subacute, **pain on eye movement**",
          "**↓Color vision** in young adult (**MS** association)",
          "MRI + **corticosteroids**"
        ],
        [
          "**Open-Angle Glaucoma (POAG)**",
          "Chronic, **painless**",
          "Gradual **peripheral** field loss, **optic disc cupping**",
          "IOP-lowering drops/laser (**irreversible** nerve damage)"
        ],
        [
          "**Cataract**",
          "Chronic, **painless**",
          "Cloudy lens, blur, glare",
          "**Phacoemulsification + IOL** (**reversible**)"
        ],
        [
          "**Dry vs Wet AMD**",
          "Chronic vs Faster central loss",
          "Dry: **drusen**; Wet: **leaky neovascularization**",
          "Wet AMD → **intravitreal anti-VEGF**"
        ],
        [
          "**Refractive Errors**",
          "Chronic blur",
          "Myopia (focus in front); Hypermetropia (focus behind)",
          "Myopia: **concave**; Hypermetropia: **convex**; Astigmatism: **cylindrical**"
        ]
      ]
    },
    {
      "id": "cs_s4_ear_anat",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses",
      "title": "Ear Anatomy & Sound Conduction Summary",
      "subtitle": "Middle ear walls, inner ear fluids, and auditory transduction",
      "headers": [
        "Structure / Compartment",
        "Key Anatomical Components",
        "Fluid / Innervation",
        "Physiological Role"
      ],
      "rows": [
        [
          "**External Ear**",
          "Auricle, EAC (outer 1/3 cartilage, inner 2/3 bone), TM",
          "CN V3 (auriculotemporal), CN X (Arnold), CN VII, C2–C3",
          "Collects & conducts sound; cerumen barrier"
        ],
        [
          "**Middle Ear Walls**",
          "Roof: **tegmen tympani**; Floor: **IJV**; Ant: **ICA + Eustachian**; Med: **promontory, oval/round windows**",
          "**Tensor tympani (CN V3)**; **Stapedius (CN VII)**; Chorda tympani",
          "**Impedance matching (~22×)**: lever (1.3×) + area ratio (17×)"
        ],
        [
          "**Bony Labyrinth**",
          "Vestibule, 3 Semicircular canals (5 orifices), Cochlea (scala vestibuli & tympani)",
          "**Perilymph** (Na⁺-rich; communicates via **helicotrema**)",
          "Transmits pressure waves from oval → round window"
        ],
        [
          "**Membranous Labyrinth**",
          "Utricle, Saccule, Semicircular ducts, **Scala media (Cochlear duct)**",
          "**Endolymph** (K⁺-rich; closed system)",
          "Houses **Organ of Corti** (K⁺ influx depolarizes hair cells → glutamate)"
        ]
      ]
    },
    {
      "id": "cs_s4_ear_diseases",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses",
      "title": "Common Ear Diseases & Urgent Referral Red Flags",
      "subtitle": "Primary care management vs emergency ENT escalation",
      "headers": [
        "Condition",
        "Classic Presentation",
        "First-Line Management",
        "Red Flags / Referral"
      ],
      "rows": [
        [
          "**Impacted Wax / Auricular Hematoma**",
          "Wax: sudden block post-shower; Hematoma: post-trauma fluctuant pinna",
          "Wax: **37°C** posterosuperior irrigation; Hematoma: **I&D + tight bandage**",
          "Hematoma untreated → **cauliflower ear (perichondritis)**"
        ],
        [
          "**Diffuse Otitis Externa**",
          "Swimmer's ear; **tragus/pinna tenderness**, edema, otorrhea",
          "Aural toilet + **topical antibiotic/steroid drops** (± wick)",
          "No improvement in **48–72 hrs**"
        ],
        [
          "**Malignant (Necrotizing) OE**",
          "**Elderly diabetic**, severe **nocturnal pain**, granulation tissue, **CN VII palsy**",
          "**Urgent hospitalization + IV anti-pseudomonal** + debridement",
          "**Same-day urgent ENT referral** (*Pseudomonas*)"
        ],
        [
          "**Acute Otitis Media (AOM)**",
          "Child; severe otalgia, fever, **bulging red immobile TM**",
          "Analgesics; **Amoxicillin / Amox-Clav**; **Myringotomy** if refractory",
          "**Mastoiditis** (postauricular swelling), CN VII palsy, vertigo"
        ],
        [
          "**OME (Glue Ear)**",
          "Asymptomatic / muffled CHL, fullness",
          "Observe **3 months** + autoinflation",
          "Persists **>3 months** or speech delay → **tympanostomy tubes**"
        ],
        [
          "**CSOM: Safe vs Unsafe**",
          "Safe: **central** perf, profuse odorless; Unsafe: **marginal/pars flaccida**, **foul**",
          "Safe: medical Rx; Unsafe (**cholesteatoma**): **surgery**",
          "Persistent perf >6 wks or suspected cholesteatoma → ENT"
        ]
      ]
    },
    {
      "id": "cs_s5_anatomy_vasc",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Stroke, ICP & CNS Inf.",
      "title": "Cranial Foramina, Dural Sinuses & Circle of Willis",
      "subtitle": "High-yield neurovascular anatomy, CSF circulation, and cavernous sinus relations",
      "headers": [
        "Structure / Vessel",
        "Pathway / Contents",
        "Supply / Drainage",
        "Clinical Pearl"
      ],
      "rows": [
        [
          "**Foramen Spinosum / Ovale / Rotundum**",
          "Spinosum: **Middle meningeal a.**; Ovale: **V3**; Rotundum: **V2**",
          "Middle cranial fossa (**weakest fossa**)",
          "Pterion trauma tears middle meningeal a. → epidural hematoma"
        ],
        [
          "**Cavernous Sinus**",
          "Lumen: **ICA + sympathetics + CN VI**; Wall: **CN III, IV, V1, V2**",
          "Drains ophthalmic veins → petrosal sinuses / IJV",
          "Communicates with facial vein → septic thrombosis; **CN VI** affected early"
        ],
        [
          "**Circle of Willis**",
          "ACA, ACom, ICA, PCom, PCA, Basilar",
          "**MCA** (lateral cortex); **ACA** (medial); **PCA** (occipital)",
          "**PICA** = Vertebral a.; **AICA & SCA** = Basilar a."
        ],
        [
          "**CSF Pathway**",
          "Lateral → **Monro** → 3rd → **Aqueduct** → 4th → **Magendie/Luschka**",
          "Secreted by choroid plexus; absorbed by **arachnoid granulations** (SSS)",
          "Aqueductal stenosis → **obstructive** hydrocephalus"
        ]
      ]
    },
    {
      "id": "cs_s5_csf",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Stroke, ICP & CNS Inf.",
      "title": "CSF Profiles in CNS Infections",
      "subtitle": "Rapid differentiation of Bacterial, Viral, Tuberculous, and Fungal Meningitis",
      "headers": [
        "Type",
        "Dominant WBCs",
        "CSF Glucose",
        "CSF Protein",
        "Key Diagnostic & First-Line Rx"
      ],
      "rows": [
        [
          "**Bacterial Meningitis**",
          "**↑↑ Neutrophils** (Purulent)",
          "**↓↓ Low**",
          "**↑↑ High**",
          "**Gram stain/PCR**; **Ceftriaxone + Vancomycin** (+ **Ampicillin** if neonate/elderly) + **Dexamethasone**"
        ],
        [
          "**Viral Meningitis / Encephalitis**",
          "**↑ Lymphocytes**",
          "**Normal** (Normoglycemic)",
          "Normal / Mildly ↑",
          "**PCR** (Enterovirus, HSV, VZV); **IV Acyclovir** immediately if **HSV-1 encephalitis**"
        ],
        [
          "**Tuberculous Meningitis (TBM)**",
          "**↑ Lymphocytes**",
          "**↓↓ Low** (Hypoglycemic)",
          "**↑↑ Very High**",
          "**Xpert MTB/RIF Ultra**, basal enhancement; **12m RIPE + Steroids** (4–6 wks)"
        ],
        [
          "**Fungal (Cryptococcus)**",
          "**↑ Lymphocytes**",
          "**↓ Low** (Hypoglycemic)",
          "**↑ High**",
          "**India ink** + **Cryptococcal Antigen (CrAg)**; **Amphotericin B + Flucytosine → Fluconazole**"
        ]
      ]
    },
    {
      "id": "cs_s5_stroke",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Stroke, ICP & CNS Inf.",
      "title": "Acute Stroke Reperfusion, BP Targets & 1-3-6-12 Rule",
      "subtitle": "Emergency stroke workflow, thrombolysis/thrombectomy windows, and anticoagulation timing",
      "headers": [
        "Intervention / Scenario",
        "Time Window / Threshold",
        "Drug / Protocol",
        "Critical Contraindication / Pearl"
      ],
      "rows": [
        [
          "**Initial Workup**",
          "Immediate (Door-to-CT)",
          "**Glucose** + **Non-contrast CT** (rule out bleed)",
          "**MRI-DWI** detects early infarct / differentiates TIA"
        ],
        [
          "**IV Thrombolysis (IVT)**",
          "**≤4.5 hours** from Last Known Well",
          "**Alteplase** (0.9 mg/kg) or **Tenecteplase** (0.25 mg/kg)",
          "BP must be **<185/110** pre-tPA (**<180/105** post-tPA); **delay Aspirin 24h**"
        ],
        [
          "**Mechanical Thrombectomy (EVT)**",
          "**≤6h** (or **6–24h** with perfusion mismatch)",
          "Endovascular clot retrieval for **LVO (ICA/MCA)**",
          "BP if NO tPA: do NOT lower unless **>220/120 mmHg**"
        ],
        [
          "**Cardioembolic Anticoagulation**",
          "**1-3-6-12 Day Rule**",
          "TIA **1d**, Minor **3d**, Moderate **6d**, Large **12d**",
          "**Immediate** anticoagulation for **arterial dissection or venous sinus thrombosis**"
        ]
      ]
    },
    {
      "id": "cs_s5_consciousness",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Stroke, ICP & CNS Inf.",
      "title": "Herniation Syndromes & Disorders of Consciousness",
      "subtitle": "Differentiating Coma, Vegetative State, MCS, Locked-In Syndrome, and Brain Death",
      "headers": [
        "State / Syndrome",
        "Arousal (RAS) & Awareness",
        "Brainstem Reflexes & Breathing",
        "Key Clinical / Diagnostic Hallmark"
      ],
      "rows": [
        [
          "**Coma (GCS ≤8)**",
          "Arousal **Absent**; Awareness **Absent**",
          "Present (usually)",
          "Eyes closed, no sleep-wake cycles; metabolic coma has best prognosis"
        ],
        [
          "**Vegetative State (VS)**",
          "Arousal **Present**; Awareness **Absent**",
          "Present (normal breathing)",
          "\"Awake but not aware\"; **Permanent** after **12m** (trauma) / **6m** (non-trauma)"
        ],
        [
          "**Minimally Conscious (MCS)**",
          "Arousal **Present**; Awareness **Minimal/Fluctuating**",
          "Present",
          "Inconsistent reproducible purposeful responses"
        ],
        [
          "**Locked-In Syndrome**",
          "Arousal **Present**; Awareness **100% INTACT**",
          "Ventral pons infarct",
          "Quadriplegic; communicates ONLY via **vertical eye movements / blinking**"
        ],
        [
          "**Brain Death**",
          "Arousal **Absent**; Awareness **Absent**",
          "**ALL Absent + Apnea**",
          "Exclude **temp <35°C / drugs**; **Apnea test (PaCO2 >60)**; **isoelectric EEG**"
        ]
      ]
    },
    {
      "id": "cs_s6_headache",
      "stageId": "stage_6",
      "stageTag": "Stage 6: Sleep, Headache & Pharm",
      "title": "Primary Headaches & Antimigraine Pharmacology",
      "subtitle": "Migraine vs Tension-Type vs Cluster Headache — presentation, acute abortives, and prophylaxis",
      "headers": [
        "Headache Type",
        "Key Clinical & Temporal Features",
        "Acute (Abortive) Rx",
        "Prophylactic Rx & Exam Trap"
      ],
      "rows": [
        [
          "**Migraine (± Aura)**",
          "Unilateral throbbing, **N/V, photo/phonophobia**; **CSD** aura (teichopsia 5–60m); **CGRP**",
          "Mild: NSAIDs; Mod-Sev: **Sumatriptan (5-HT1B/1D)**; **CAD/Stroke:** **Lasmiditan / Gepants**",
          "**Propranolol/Timolol**, Topiramate, Valproate, Amitriptyline, **Anti-CGRP mAbs**, **Botox** (chronic)"
        ],
        [
          "**Tension-Type (TTH)**",
          "Bilateral, band-like, mild-moderate, no N/V",
          "**NSAIDs / Acetaminophen** (limit <15 d/mo)",
          "**Amitriptyline** (1st-line); CBT / PT"
        ],
        [
          "**Cluster Headache**",
          "Males 20–40y; **15–180m** retro-orbital + **ipsilateral lacrimation/Horner's** + **pacing**",
          "**100% O2 (12–15 L/min)** + **SC Sumatriptan** (NSAIDs fail!)",
          "**Verapamil** (1st-line, check ECG), Prednisone bridge, **Lithium** (chronic)"
        ]
      ]
    },
    {
      "id": "cs_s6_anesthesia_stim",
      "stageId": "stage_6",
      "stageTag": "Stage 6: Sleep, Headache & Pharm",
      "title": "General Anesthetics & CNS Stimulants",
      "subtitle": "Inhalational/IV anesthetics, contraindications, antidotes, and site-specific CNS stimulants",
      "headers": [
        "Agent / Class",
        "Mechanism / Key Property",
        "Preferred Clinical Use",
        "Contraindication / Toxicity / Antidote"
      ],
      "rows": [
        [
          "**Halothane / Isoflurane / Sevoflurane**",
          "↑GABA-A (Halogenated maintenance)",
          "Halothane: **asthma**; Isoflurane: **neuro/cardiac**; Sevo: **kids**",
          "Halothane: **hepatitis, ↑ICP, MH (Dantrolene), CI pheochromocytoma**; Enflurane: **seizures**"
        ],
        [
          "**Nitrous Oxide (N2O)**",
          "↓NMDA; rapid, strong analgesic, weakest anesthetic",
          "Combined with halogenated agents",
          "**NO MH/hepatitis**; **CI pneumothorax/bowel obstruction**; diffusion hypoxia; B12 anemia"
        ],
        [
          "**Thiopental / Propofol / Ketamine**",
          "Thio/Prop: ↑GABA-A (**↓ICP**); Ketamine: **↓NMDA (↑ICP)**",
          "Propofol: **antiemetic** day-care; Ketamine: **shock, asthma, kids**",
          "Thiopental: **CI porphyria**; Ketamine: **CI head injury/glaucoma**, emergence hallucinations (**Diazepam**)"
        ],
        [
          "**Cortical / Brainstem / Spinal Stimulants**",
          "Amphetamine (↑DA/NE); Caffeine (↓adenosine); Doxapram; Strychnine (**↓Glycine**)",
          "ADHD (Methylphenidate), Narcolepsy (Modafinil), Resp. stim (Doxapram)",
          "Amphetamine + **MAOI** → HTN crisis; **Strychnine** → **opisthotonos** (Rx: **Diazepam** + dark room)"
        ]
      ]
    },
    {
      "id": "cs_s6_analgesics",
      "stageId": "stage_6",
      "stageTag": "Stage 6: Sleep, Headache & Pharm",
      "title": "Opioid vs Non-Opioid Analgesics & Antidotes",
      "subtitle": "Receptor actions, dose-dependent aspirin effects, COX-2 risks, and overdose management",
      "headers": [
        "Drug / Class",
        "Mechanism & Key Effects",
        "Clinical Indications",
        "Key Contraindications / Overdose Antidote"
      ],
      "rows": [
        [
          "**Morphine / Fentanyl / Pethidine**",
          "Gi-coupled μ-agonists (↓Ca²⁺, ↑K⁺); **no tolerance to miosis/constipation**",
          "Severe pain, acute pulm edema, labor (**Pethidine**), breakthrough (**Fentanyl**)",
          "**CI:** head injury, undiagnosed abdomen, asthma; Pethidine → **norpethidine seizures**; Antidote: **Naloxone** (repeat!) / **Naltrexone**"
        ],
        [
          "**Aspirin (ASA)**",
          "Irreversible **COX-1/2**; <4g 1st-order, >4g zero-order",
          "75–150 mg: **antiplatelet**; 325 mg: analgesic; 4–8 g: anti-inflammatory",
          "**Reye's (<12 yrs)**, gout (<4g), ulcers, asthma; alkalinize urine in toxicity"
        ],
        [
          "**Celecoxib (COX-2)**",
          "Selective COX-2 (spares gastric COX-1)",
          "OA/RA with high GI ulcer risk",
          "**CI in TIA/stroke/IHD** (↓PGI2 → thrombosis); still **nephrotoxic**; sulfa rash"
        ],
        [
          "**Paracetamol (Acetaminophen)**",
          "**COX-3 (CNS)**; weak peripheral COX (no anti-inflammatory/platelet)",
          "Preferred in **gout, kids, ulcers, bleeding** (max **4 g/d**)",
          ">150 mg/kg → **NAPQI** hepatic necrosis (↑ALT) → Antidote: **N-acetylcysteine (NAC)**"
        ]
      ]
    }
  ],
  "saqs": [
    {
      "id": "saq_01",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Cerebrovascular, Meninges & ICP",
      "linkedCardId": "s5_c06",
      "linkedSection": "outcome",
      "title": "Brain ATP Demand",
      "prompt": "Why do brain cells require a huge amount of ATP?",
      "markingScheme": [
        "**Transmission of nerve impulses** → consumes ~**50%** of total brain energy (Na⁺/K⁺-ATPase ion gradients).",
        "**Neurotransmitter turnover** → **synthesis, release, and reuptake** of neurotransmitters.",
        "**Continuous macromolecular synthesis** → ongoing synthesis of **proteins, lipids, and carbohydrates**."
      ]
    },
    {
      "id": "saq_02",
      "sourceType": "prof",
      "sourceLabel": "🔥 تحديد الدكتور (Prof Highlight)",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Cerebrovascular, Meninges & ICP",
      "linkedCardId": "s5_c06",
      "linkedSection": "mechanism",
      "title": "Brain Metabolic Fuels & Ketone Bodies",
      "prompt": "1) Mention the metabolic fuel utilized by the brain in fasting, starvation, and hypoxia.\n2) Explain the role of ketone bodies in brain metabolism.",
      "markingScheme": [
        "**Fasting:** **Glucose** remains the primary fuel.",
        "**Starvation:** **Ketone bodies** (β-hydroxybutyrate & acetoacetate) become the major alternative fuel.",
        "**Hypoxia:** **Anaerobic glycolysis** (glucose → lactate).",
        "**Role of Ketone Bodies:** Alternative fuel that **crosses the BBB** → converted to acetyl-CoA (**ketolysis**) to produce **ATP** → spares glucose/muscle protein during **starvation**."
      ]
    },
    {
      "id": "saq_03",
      "sourceType": "prof",
      "sourceLabel": "🔥 تحديد الدكتور (Prof Highlight)",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Cerebrovascular, Meninges & ICP",
      "linkedCardId": "s5_c06",
      "linkedSection": "buzzwords",
      "title": "Brain Energy Sources & Fatty Acid Exclusion",
      "prompt": "List the major sources of brain energy, and explain why the brain cannot use fat (fatty acids) as a fuel.",
      "markingScheme": [
        "**Major Sources:** **Glucose** (primary, ~120 g/day), **Ketone bodies** (starvation), and **Lactate** (astrocyte-neuron shuttle).",
        "**Why NOT Fatty Acids:** Long-chain **fatty acids do not cross the Blood-Brain Barrier (BBB)** (albumin-bound) + brain has low β-oxidation capacity."
      ]
    },
    {
      "id": "saq_04",
      "sourceType": "prof",
      "sourceLabel": "🔥 تحديد الدكتور (Prof Highlight)",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Cerebrovascular, Meninges & ICP",
      "linkedCardId": "s5_c06",
      "linkedSection": "mechanism",
      "title": "Brain Energy Pathways",
      "prompt": "List the metabolic pathways that supply the brain with energy.",
      "markingScheme": [
        "**Glycolysis** (cytosolic glucose → pyruvate).",
        "**TCA (Krebs) Cycle** (mitochondrial acetyl-CoA oxidation).",
        "**Ketolysis** (β-hydroxybutyrate/acetoacetate → acetyl-CoA during starvation).",
        "**Oxidative Phosphorylation** (ETC → ~95% of ATP)."
      ]
    },
    {
      "id": "saq_05",
      "sourceType": "predictions",
      "sourceLabel": "🔮 توقعات (Prediction)",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Cerebrovascular, Meninges & ICP",
      "linkedCardId": "s5_c06",
      "linkedSection": "mechanism",
      "title": "Acute Cerebral Hypoxia Mechanism",
      "prompt": "Explain the biochemical mechanism of acute cerebral hypoxia and resulting acidosis.",
      "markingScheme": [
        "**Hypoxia** → halts oxidative phosphorylation → cell switches to **anaerobic glycolysis**.",
        "**Pyruvate → Lactate** via **lactate dehydrogenase (LDH)** → releases **H⁺** ions.",
        "**Result:** **Intracellular & extracellular lactic acidosis** → neuronal swelling and ATP depletion."
      ]
    },
    {
      "id": "saq_06",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses (Eye, Ear, Smell)",
      "linkedCardId": "s4_c04",
      "linkedSection": "buzzwords",
      "title": "Vitamin A Compounds",
      "prompt": "List the 3 active/interconvertible Vitamin A compounds (retinoids).",
      "markingScheme": [
        "**Retinol** (alcohol form; transport & reproduction).",
        "**Retinal** (aldehyde form; **vision / Wald's visual cycle**).",
        "**Retinoic acid** (acid form; **gene expression & epithelial differentiation**)."
      ]
    },
    {
      "id": "saq_07",
      "sourceType": "prof",
      "sourceLabel": "🔥 تحديد الدكتور (Prof Highlight)",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses (Eye, Ear, Smell)",
      "linkedCardId": "s4_c04",
      "linkedSection": "mechanism",
      "title": "Functions of Vitamin A",
      "prompt": "Mention the biological functions of Vitamin A.",
      "markingScheme": [
        "**Vision:** **11-cis-retinal** forms rhodopsin for dim-light vision.",
        "**Gene expression & cell differentiation:** **Retinoic acid** binds nuclear RAR/RXR receptors.",
        "**Reproduction:** **Retinol** supports spermatogenesis and fetal development.",
        "**Epithelial integrity:** Maintains **mucus-secreting epithelium** and skin.",
        "**Antioxidant:** **β-carotene** scavenges free radicals."
      ]
    },
    {
      "id": "saq_08",
      "sourceType": "prof",
      "sourceLabel": "🔥 تحديد الدكتور (Prof Highlight)",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses (Eye, Ear, Smell)",
      "linkedCardId": "s4_c10",
      "linkedSection": "buzzwords",
      "title": "Vitamin A Deficiency: Causes & Manifestations",
      "prompt": "List the causes and ocular/clinical manifestations of Vitamin A deficiency.",
      "markingScheme": [
        "**Causes:** **↓ Dietary intake**, **obstructive jaundice** (↓ bile salts → fat malabsorption), **liver cirrhosis** (↓ RBP synthesis), **severe malnutrition**, and **chronic nephrosis** (RBP loss).",
        "**Manifestations:** **Nyctalopia** (night blindness, earliest), **Xerophthalmia** (dry eye), **Bitot's spots** (foamy keratin plaques), and **Keratomalacia** (corneal softening/ulceration → blindness)."
      ]
    },
    {
      "id": "saq_09",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Cerebrovascular, Meninges & ICP",
      "linkedCardId": "s5_c16",
      "linkedSection": "mechanism",
      "title": "Primary Brain Tumors",
      "prompt": "List the 3 main histological groups of primary brain tumors.",
      "markingScheme": [
        "**Gliomas** (Astrocytoma/GBM, Oligodendroglioma, Ependymoma).",
        "**Neuronal & Glioneuronal tumors** (e.g., Ganglioglioma, Central neurocytoma).",
        "**Embryonal tumors** (e.g., **Medulloblastoma**)."
      ]
    },
    {
      "id": "saq_10",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord & Plexuses",
      "linkedCardId": "s1_c30",
      "linkedSection": "mechanism",
      "title": "Tumors of Neuroglia (Gliomas)",
      "prompt": "List the 3 tumors of neuroglia (Gliomas).",
      "markingScheme": [
        "**Astrocytoma** (including Glioblastoma multiforme).",
        "**Oligodendroglioma** (fried-egg cells, calcifications).",
        "**Ependymoma** (perivascular pseudorosettes, 4th ventricle/spinal cord)."
      ]
    },
    {
      "id": "saq_11",
      "sourceType": "prof",
      "sourceLabel": "🔥 تحديد الدكتور (Prof Highlight)",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord & Plexuses",
      "linkedCardId": "s1_c30",
      "linkedSection": "mechanism",
      "title": "Classification of CNS & Spinal Tumors",
      "prompt": "Classify CNS/spinal tumors arising from: (1) Neurons, (2) Embryonal tissue, (3) Meninges, and (4) Nerve sheath.",
      "markingScheme": [
        "**Neurons:** **Neuroblastoma**, **Ganglioneuroblastoma**, **Ganglioneuroma**.",
        "**Embryonal:** **Medulloblastoma**, **Neuroblastoma**.",
        "**Meninges:** **Meningioma** (benign, psammoma bodies), **Meningeal sarcoma**.",
        "**Nerve sheath:** **Schwannoma** (Antoni A/B, Verocay bodies), **Neurofibroma**, **Malignant peripheral nerve sheath tumor (MPNST)**."
      ]
    },
    {
      "id": "saq_12",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses (Eye, Ear, Smell)",
      "linkedCardId": "s4_c15",
      "linkedSection": "buzzwords",
      "title": "AOM Symptoms in Primary Health Care",
      "prompt": "List 3 ear symptoms commonly seen in Primary Health Care (PHC) for Acute Otitis Media (AOM).",
      "markingScheme": [
        "**Severe ear pain (otalgia)** (throbbing, worse at night).",
        "**Ear discharge (otorrhea)** (in the **suppurative/perforation stage**).",
        "**Hearing loss** (conductive type)."
      ]
    },
    {
      "id": "saq_13",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses (Eye, Ear, Smell)",
      "linkedCardId": "s4_c14",
      "linkedSection": "mechanism",
      "title": "Causes of Conductive Hearing Loss",
      "prompt": "List 4 causes of conductive hearing loss.",
      "markingScheme": [
        "**Impacted earwax (cerumen)**.",
        "**Otitis media** (AOM or Otitis Media with Effusion).",
        "**Tympanic membrane perforation**.",
        "**Otosclerosis** (stapes footplate fixation)."
      ]
    },
    {
      "id": "saq_14",
      "sourceType": "prof",
      "sourceLabel": "🔥 تحديد الدكتور (Prof Highlight)",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses (Eye, Ear, Smell)",
      "linkedCardId": "s4_c15",
      "linkedSection": "outcome",
      "title": "Pediatric Eustachian Tube & Same-Day Referral Red Flags",
      "prompt": "1) Why does the Eustachian tube predispose children to AOM?\n2) List the Same-Day Referral Red Flag Signs in ear conditions.",
      "markingScheme": [
        "**Pediatric Eustachian Tube:** **Shorter, wider, softer (more compliant), and more horizontal** → easier reflux of nasopharyngeal bacteria.",
        "**Same-Day Referral Red Flags:** Suspected **malignant otitis externa**, **severe uncontrolled or nocturnal pain**, **CN VII (facial) palsy**, **granulation tissue** in ear canal, and **immunocompromised** host."
      ]
    },
    {
      "id": "saq_15",
      "sourceType": "prof",
      "sourceLabel": "🔥 تحديد الدكتور (Prof Highlight)",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses (Eye, Ear, Smell)",
      "linkedCardId": "s4_c15",
      "linkedSection": "outcome",
      "title": "ENT Referral Criteria in Otitis Media",
      "prompt": "List the criteria for Immediate Referral and Routine ENT Referral in Otitis Media, plus PHC responsibilities.",
      "markingScheme": [
        "**Immediate Referral:** **Mastoiditis** (post-auricular swelling/erythema), **sudden/worsening hearing loss**, **immunocompromised/necrotizing OE**, **severe systemic symptoms**, or **neurological warning signs** (meningitis/brain abscess).",
        "**Routine ENT Referral:** **Recurrent AOM**, **persistent OME >3 months**, **persistent TM perforation or cholesteatoma >6 weeks**, or **high-risk children** (cleft palate/Down syndrome).",
        "**PHC Responsibilities:** Accurate otoscopy, analgesia/antibiotics when indicated, safety-netting, and timely referral."
      ]
    },
    {
      "id": "saq_16",
      "sourceType": "prof",
      "sourceLabel": "🔥 تحديد الدكتور (Prof Highlight)",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses (Eye, Ear, Smell)",
      "linkedCardId": "s4_c13",
      "linkedSection": "mechanism",
      "title": "Conductive vs Sensorineural Olfactory Defects",
      "prompt": "List the causes of Conductive vs. Central/Sensorineural olfactory defects.",
      "markingScheme": [
        "**Conductive Defects (airflow blocked):** **Nasal polyps**, **rhinitis / chronic rhinosinusitis**, and **laryngectomy / tracheostomy** (bypassed nasal airflow).",
        "**Central / Sensorineural Defects:** **Viral URTI / granulomas**, **head trauma** (cribriform plate shearing), **aging**, **Kallmann syndrome**, **endocrine disorders** (hypothyroidism, hypoadrenalism, DM), **intranasal zinc**, and **Parkinson's disease**."
      ]
    },
    {
      "id": "saq_17",
      "sourceType": "prof",
      "sourceLabel": "🔥 تحديد الدكتور (Prof Highlight)",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses (Eye, Ear, Smell)",
      "linkedCardId": "s4_c13",
      "linkedSection": "buzzwords",
      "title": "Gustatory Dysfunction & Olfactory Red Flags",
      "prompt": "1) List causes of gustatory (taste) dysfunction.\n2) List the Red Flag symptoms in olfactory dysfunction.",
      "markingScheme": [
        "**Gustatory Dysfunction:** **Primary olfaction defect** (#1 perceived taste loss), **oral infections**, **radiation mucositis**, **poor oral hygiene**, **aging**, **head/neck malignancy**, **idiopathic**, **ear surgery** (chorda tympani injury), **gastrostomy**, and **nutritional deficiency** (Zn).",
        "**Olfactory Red Flags:** **Unilateral nasal symptoms**, **bleeding (epistaxis)**, **crusting**, **cacosmia** (foul smell), **orbital symptoms** (diplopia/proptosis), **severe frontal headache/swelling**, and **meningitic/neurological symptoms**."
      ]
    },
    {
      "id": "saq_18",
      "sourceType": "prof",
      "sourceLabel": "🔥 تحديد الدكتور (Prof Highlight)",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses (Eye, Ear, Smell)",
      "linkedCardId": "s4_c13",
      "linkedSection": "outcome",
      "title": "Management of Olfactory Dysfunction",
      "prompt": "Outline the management strategies for olfactory dysfunction.",
      "markingScheme": [
        "**1. Treat underlying cause:** **Intranasal steroids**, **FESS** (for polyps/sinusitis), or **antibiotics**.",
        "**2. Olfactory training:** Sniffing **4 distinct odors BID × 3 months** (rose, lemon, clove, eucalyptus).",
        "**3. Topical / systemic steroids** (for post-inflammatory/sinonasal disease).",
        "**4. Emerging therapies:** **PRP** (platelet-rich plasma), **stem cell therapy**, and **anti-IL-5 (mepolizumab)** for eosinophilic polyps.",
        "**5. Supportive safety measures:** **Smoke & gas alarms**, nutritional counseling, psychological support."
      ]
    },
    {
      "id": "saq_19",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses (Eye, Ear, Smell)",
      "linkedCardId": "s4_c11",
      "linkedSection": "buzzwords",
      "title": "Etiologies of Conjunctivitis",
      "prompt": "List the 3 main etiologies of conjunctivitis.",
      "markingScheme": [
        "**Viral** (adenovirus — watery discharge, preauricular lymphadenopathy).",
        "**Bacterial** (purulent discharge, matted eyelids).",
        "**Allergic** (bilateral itching, chemosis, papillae)."
      ]
    },
    {
      "id": "saq_20",
      "sourceType": "prof",
      "sourceLabel": "🔥 تحديد الدكتور (Prof Highlight)",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses (Eye, Ear, Smell)",
      "linkedCardId": "s4_c12",
      "linkedSection": "buzzwords",
      "title": "Acute vs Chronic Visual Loss Causes",
      "prompt": "Compare the major causes of Acute Visual Loss vs. Chronic Visual Loss.",
      "markingScheme": [
        "**Acute Visual Loss:** **Media opacity** (vitreous hemorrhage), **Acute angle-closure glaucoma (AACG)**, **Retinal detachment**, **CRAO** (cherry-red spot), **CRVO** (blood & thunder), and **Optic neuritis**.",
        "**Chronic Visual Loss:** **Primary open-angle glaucoma (POAG)**, **Cataract**, **Diabetic retinopathy**, **Dry & Wet AMD**, **Retinitis pigmentosa**, and **Corneal scar / dystrophy**."
      ]
    },
    {
      "id": "saq_21",
      "sourceType": "prof",
      "sourceLabel": "🔥 تحديد الدكتور (Prof Highlight)",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord & Plexuses",
      "linkedCardId": "s1_c29",
      "linkedSection": "outcome",
      "title": "Clinical Clearance of Cervical Collar",
      "prompt": "What are the criteria for removing a cervical collar WITHOUT radiographic studies (NEXUS-like clinical clearance)?",
      "markingScheme": [
        "**Awake, alert, and NOT intoxicated** (GCS 15).",
        "**NO neck pain, midline tenderness, or neurological deficit**.",
        "**NO distracting injuries** (e.g., long bone fracture, visceral injury)."
      ]
    },
    {
      "id": "saq_22",
      "sourceType": "predictions",
      "sourceLabel": "🔮 توقعات (Prediction)",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord & Plexuses",
      "linkedCardId": "s1_c29",
      "linkedSection": "mechanism",
      "title": "Pediatric C-Spine & High Suspicion Criteria",
      "prompt": "1) Why is the pediatric (<8 y/o) C-spine more susceptible to injury?\n2) What clinical findings give a high index of suspicion for spinal injury?",
      "markingScheme": [
        "**Pediatric (<8 y/o) Susceptibility:** **Larger head relative to trunk** (higher fulcrum) + **increased motion** due to **horizontal facet joints**, **ligamentous laxity**, and **weaker neck muscles**.",
        "**High Index of Suspicion:** **Neurological deficit**, **polytrauma**, **head/facial injury (~26%)**, **high-energy fall**, and **seatbelt bruising**."
      ]
    },
    {
      "id": "saq_23",
      "sourceType": "predictions",
      "sourceLabel": "🔮 توقعات (Prediction)",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord & Plexuses",
      "linkedCardId": "s1_c29",
      "linkedSection": "buzzwords",
      "title": "Chance Fracture & Incomplete SCI Types",
      "prompt": "1) Describe a Chance fracture.\n2) List the 5 types of incomplete spinal cord injury (SCI).",
      "markingScheme": [
        "**Chance Fracture:** **Flexion-distraction** injury (lap seatbelt) with center of rotation at the **abdomen** → associated with **GI / hollow viscus injuries**.",
        "**5 Incomplete SCI Types:** **Central cord syndrome** (most common), **Brown-Séquard syndrome**, **Anterior spinal cord syndrome**, **Posterior cord syndrome**, and **Cauda equina syndrome**."
      ]
    },
    {
      "id": "saq_24",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Cerebrovascular, Meninges & ICP",
      "linkedCardId": "s5_c10",
      "linkedSection": "outcome",
      "title": "Stroke Risk Factors & Primary Prevention",
      "prompt": "1) List non-modifiable and major modifiable risk factors for stroke.\n2) Outline primary prevention measures for stroke.",
      "markingScheme": [
        "**Non-modifiable:** **Age**, **male gender**, **family history**, **prior stroke/MI**.",
        "**Modifiable:** **Hypertension** (60%, #1), **Diabetes mellitus** (4× risk), **dyslipidemia**, **smoking** (2× risk), and **embolic sources** (AF, MI, carotid stenosis).",
        "**Primary Prevention:** **Control HTN**, **early TIA detection & Rx**, **control DM**, **stop smoking**, and **health education**."
      ]
    },
    {
      "id": "saq_25",
      "sourceType": "prof",
      "sourceLabel": "🔥 تحديد الدكتور (Prof Highlight)",
      "stageId": "stage_6",
      "stageTag": "Stage 6: Sleep, Headache, Anesthesia & Pain",
      "linkedCardId": "s6_c08",
      "linkedSection": "outcome",
      "title": "Advantages of Isoflurane",
      "prompt": "List the clinical advantages of Isoflurane as an inhalational anesthetic.",
      "markingScheme": [
        "**Cardiac surgery:** Maintains **cardiac output (CO)** without sensitizing myocardium to catecholamines.",
        "**Neurosurgery:** Causes the **least ↑ in ICP**.",
        "**Controlled hypotension:** Useful in microsurgery to reduce bleeding.",
        "**Safe in pheochromocytoma** (no arrhythmia risk with catecholamines)."
      ]
    },
    {
      "id": "saq_26",
      "sourceType": "prof",
      "sourceLabel": "🔥 تحديد الدكتور (Prof Highlight)",
      "stageId": "stage_6",
      "stageTag": "Stage 6: Sleep, Headache, Anesthesia & Pain",
      "linkedCardId": "s6_c09",
      "linkedSection": "outcome",
      "title": "Advantages & Uses of Ketamine",
      "prompt": "List the pharmacological advantages and clinical uses of Ketamine.",
      "markingScheme": [
        "**Short-acting IV anesthetic** (dissociative anesthesia).",
        "**DOC for induction in children** (can be given IM).",
        "**Bronchodilator:** Preferred in **asthmatic patients**.",
        "**Profound analgesic** (NMDA antagonist).",
        "**CVS stimulant (↑ HR & ↑ BP):** Preferred in **hypovolemic / hemorrhagic shock**."
      ]
    },
    {
      "id": "saq_27",
      "sourceType": "prof",
      "sourceLabel": "🔥 تحديد الدكتور (Prof Highlight)",
      "stageId": "stage_6",
      "stageTag": "Stage 6: Sleep, Headache, Anesthesia & Pain",
      "linkedCardId": "s6_c08",
      "linkedSection": "mechanism",
      "title": "Nitrous Oxide vs Halothane",
      "prompt": "List the advantages of Nitrous Oxide (N₂O) over Halothane.",
      "markingScheme": [
        "**Less CVS & respiratory depression**.",
        "**Less uterine relaxation** (safer in obstetrics).",
        "**No halothane hepatitis** (hepatotoxicity).",
        "**Does NOT trigger malignant hyperthermia**."
      ]
    },
    {
      "id": "saq_28",
      "sourceType": "prof",
      "sourceLabel": "🔥 تحديد الدكتور (Prof Highlight)",
      "stageId": "stage_3",
      "stageTag": "Stage 3: Forebrain, Epilepsy & Psych",
      "linkedCardId": "s3_c18",
      "linkedSection": "outcome",
      "title": "L-Dopa Adverse Effects & Contraindications",
      "prompt": "List the adverse effects (peripheral, central, and motor fluctuations) and contraindications of Levodopa (L-dopa).",
      "markingScheme": [
        "**Peripheral:** **Nausea/vomiting** (**CI in active peptic ulcer**), **postural hypotension & arrhythmias**.",
        "**Central:** **Psychosis / hallucinations** (Rx: **clozapine or quetiapine**), **dyskinesias** (choreoathetosis).",
        "**Motor Fluctuations:** **Wearing-off** (end-of-dose akinesia) and **on-off phenomenon**."
      ]
    },
    {
      "id": "saq_29",
      "sourceType": "prof",
      "sourceLabel": "🔥 تحديد الدكتور (Prof Highlight)",
      "stageId": "stage_3",
      "stageTag": "Stage 3: Forebrain, Epilepsy & Psych",
      "linkedCardId": "s3_c20",
      "linkedSection": "mechanism",
      "title": "EPSEs & Atypical vs Typical Antipsychotics",
      "prompt": "1) Explain the mechanisms of Extrapyramidal Side Effects (EPSEs).\n2) List the advantages of Atypical over Typical antipsychotics.",
      "markingScheme": [
        "**Acute EPSEs (Akathisia, Dystonia, Parkinsonism):** **D2 blockade in basal ganglia → ↑ ACh** → relieved by **anticholinergics** (benztropine).",
        "**Tardive Dyskinesia:** Chronic D2 blockade → **D2 receptor supersensitivity → ↑↑ DA / ↓ ACh** → **worsened by anticholinergics**.",
        "**Atypical Advantages:** **Less EPSE**, **less hyperprolactinemia/galactorrhea** (except risperidone), **5-HT2A blockade** improves **negative symptoms**; **Clozapine** treats 30% resistant cases (monitor for **agranulocytosis & seizures**)."
      ]
    },
    {
      "id": "saq_30",
      "sourceType": "prof",
      "sourceLabel": "🔥 تحديد الدكتور (Prof Highlight)",
      "stageId": "stage_3",
      "stageTag": "Stage 3: Forebrain, Epilepsy & Psych",
      "linkedCardId": "s3_c21",
      "linkedSection": "examTrap",
      "title": "MAOI Drug & Food Interactions",
      "prompt": "List the major drug and food interactions of MAO inhibitors (MAOIs) and their clinical consequences.",
      "markingScheme": [
        "**Tyramine-rich foods** (aged cheese/wine) → **Cheese reaction (hypertensive crisis)**.",
        "**Sympathomimetics** (ephedrine/phenylephrine) → **Hypertensive crisis**.",
        "**TCAs** → **HTN, convulsions, hyperthermia**.",
        "**SSRIs** → **Serotonin syndrome** (hyperthermia, rigidity, myoclonus).",
        "**Pethidine (Meperidine)** → toxic **norpethidine** / ↑ 5-HT / **respiratory depression**."
      ]
    },
    {
      "id": "saq_31",
      "sourceType": "prof",
      "sourceLabel": "🔥 تحديد الدكتور (Prof Highlight)",
      "stageId": "stage_3",
      "stageTag": "Stage 3: Forebrain, Epilepsy & Psych",
      "linkedCardId": "s3_c21",
      "linkedSection": "outcome",
      "title": "Therapeutic Uses of Antidepressants",
      "prompt": "List the clinical therapeutic uses of Antidepressants (including specific drug-indication pairs).",
      "markingScheme": [
        "**Major Depressive Disorder (MDD)**.",
        "**Nocturnal enuresis** (**Imipramine**).",
        "**Phobias, generalized anxiety, & bulimia nervosa** (**SSRIs**).",
        "**PTSD & OCD** (**SSRIs / Clomipramine**).",
        "**Smoking cessation** (**Bupropion**).",
        "**Neuropathic pain** (**TCAs / SNRIs** like duloxetine)."
      ]
    },
    {
      "id": "saq_32",
      "sourceType": "prof",
      "sourceLabel": "🔥 تحديد الدكتور (Prof Highlight)",
      "stageId": "stage_6",
      "stageTag": "Stage 6: Sleep, Headache, Anesthesia & Pain",
      "linkedCardId": "s6_c05",
      "linkedSection": "outcome",
      "title": "Contraindications of Triptans",
      "prompt": "List the contraindications of Triptans (e.g., Sumatriptan).",
      "markingScheme": [
        "**Uncontrolled hypertension**.",
        "**Ischemic heart disease (IHD) / Prinzmetal angina**.",
        "**Ischemic stroke / TIA** (vasoconstriction).",
        "**Pregnancy** & **epilepsy**.",
        "**Severe liver or renal impairment**.",
        "**Co-administration with ergots within 24 hours** or **SSRIs/MAOIs** (serotonin syndrome risk)."
      ]
    },
    {
      "id": "saq_33",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_6",
      "stageTag": "Stage 6: Sleep, Headache, Anesthesia & Pain",
      "linkedCardId": "s6_c06",
      "linkedSection": "mechanism",
      "title": "Migraine Prophylaxis Drugs",
      "prompt": "List the drug classes (with examples) used for migraine prophylaxis (>2–3 attacks/month).",
      "markingScheme": [
        "**β-blockers (DOC):** **Propranolol**, Timolol.",
        "**TCAs:** **Amitriptyline**, Imipramine.",
        "**Anticonvulsants:** **Valproate**, **Topiramate**.",
        "**α2-agonists:** **Clonidine**.",
        "**CCBs:** **Flunarizine**, Verapamil.",
        "**Anti-CGRP mAbs:** **Erenumab**."
      ]
    },
    {
      "id": "saq_34",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Embryology, Brainstem, Cerebellum & ANS",
      "linkedCardId": "s2_c08",
      "linkedSection": "buzzwords",
      "title": "Deep Cerebellar Nuclei",
      "prompt": "List the 4 deep cerebellar nuclei from medial to lateral.",
      "markingScheme": [
        "**1. Fastigial** (most medial).",
        "**2. Globose**.",
        "**3. Emboliform** (Globose + Emboliform = Interposed).",
        "**4. Dentate** (most lateral, largest)."
      ]
    },
    {
      "id": "saq_35",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Cerebrovascular, Meninges & ICP",
      "linkedCardId": "s5_c04",
      "linkedSection": "mechanism",
      "title": "Branches of Vertebral Artery",
      "prompt": "List the intracranial branches of the Vertebral Artery.",
      "markingScheme": [
        "**Meningeal branches**.",
        "**Posterior spinal artery**.",
        "**Anterior spinal artery**.",
        "**Posterior inferior cerebellar artery (PICA)**.",
        "**Medullary branches**."
      ]
    },
    {
      "id": "saq_36",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Cerebrovascular, Meninges & ICP",
      "linkedCardId": "s5_c04",
      "linkedSection": "mechanism",
      "title": "Branches of Internal Carotid Artery (ICA)",
      "prompt": "List the cerebral/terminal branches of the Internal Carotid Artery (ICA).",
      "markingScheme": [
        "**Ophthalmic artery**.",
        "**Posterior communicating artery (PCom)**.",
        "**Anterior choroidal artery**.",
        "**Anterior cerebral artery (ACA)**.",
        "**Middle cerebral artery (MCA)**."
      ]
    },
    {
      "id": "saq_37",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Cerebrovascular, Meninges & ICP",
      "linkedCardId": "s5_c04",
      "linkedSection": "mechanism",
      "title": "Branches of Basilar Artery",
      "prompt": "List the branches of the Basilar Artery.",
      "markingScheme": [
        "**Pontine branches**.",
        "**Labyrinthine (internal auditory) artery**.",
        "**Anterior inferior cerebellar artery (AICA)**.",
        "**Superior cerebellar artery (SCA)**.",
        "**Posterior cerebral artery (PCA)** (terminal bifurcation)."
      ]
    },
    {
      "id": "saq_38",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_3",
      "stageTag": "Stage 3: Forebrain, Epilepsy & Psych",
      "linkedCardId": "s3_c06",
      "linkedSection": "buzzwords",
      "title": "Divisions of the Diencephalon",
      "prompt": "List the 4 divisions of the Diencephalon.",
      "markingScheme": [
        "**1. Thalamus**.",
        "**2. Subthalamus**.",
        "**3. Epithalamus** (pineal gland & habenula).",
        "**4. Hypothalamus**."
      ]
    },
    {
      "id": "saq_39",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Cerebrovascular, Meninges & ICP",
      "linkedCardId": "s5_c02",
      "linkedSection": "buzzwords",
      "title": "Dural Infoldings",
      "prompt": "List the 4 dural infoldings (septa).",
      "markingScheme": [
        "**Falx cerebri**.",
        "**Tentorium cerebelli**.",
        "**Falx cerebelli**.",
        "**Diaphragma sellae**."
      ]
    },
    {
      "id": "saq_40",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Cerebrovascular, Meninges & ICP",
      "linkedCardId": "s5_c03",
      "linkedSection": "buzzwords",
      "title": "Parts of the Lateral Ventricle",
      "prompt": "List the 4 parts of the Lateral Ventricle.",
      "markingScheme": [
        "**Anterior (frontal) horn**.",
        "**Body (central part)**.",
        "**Posterior (occipital) horn**.",
        "**Inferior (temporal) horn**."
      ]
    },
    {
      "id": "saq_41",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Embryology, Brainstem, Cerebellum & ANS",
      "linkedCardId": "s2_c04",
      "linkedSection": "mechanism",
      "title": "Pontine Cranial Nerve Nuclei & Functions",
      "prompt": "1) List 3 cranial nerve nuclei located in the pons.\n2) List the cranial nerves emerging from the pons and their functions.",
      "markingScheme": [
        "**Nuclei in Pons:** **Trigeminal motor & sensory nuclei (CN V)**, **Abducens nucleus (CN VI)**, and **Facial motor nucleus (CN VII)**.",
        "**CNs & Functions:** **CN V (Trigeminal):** mastication & facial sensation; **CN VI (Abducens):** lateral rectus (abducts eye); **CN VII (Facial):** facial expression, taste ant. 2/3 tongue, salivation (submandibular/sublingual); **CN VIII (Vestibulocochlear):** hearing & balance."
      ]
    },
    {
      "id": "saq_42",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Cerebrovascular, Meninges & ICP",
      "linkedCardId": "s5_c02",
      "linkedSection": "mechanism",
      "title": "Meningeal Spaces & Functional Significance",
      "prompt": "List the meningeal spaces with their anatomical boundaries and functional/clinical significance.",
      "markingScheme": [
        "**Epidural space:** Between skull/vertebrae & dura mater → **analgesics/anesthetics injected along the spine** (or site of middle meningeal artery bleed).",
        "**Subdural space:** **Potential space** between dura & arachnoid → opened by trauma/brain bleed (bridging veins).",
        "**Subarachnoid space:** Between arachnoid & pia mater → **filled with CSF** (continuous down the spinal cord)."
      ]
    },
    {
      "id": "saq_43",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Cerebrovascular, Meninges & ICP",
      "linkedCardId": "s5_c03",
      "linkedSection": "mechanism",
      "title": "4th Ventricle Foramina",
      "prompt": "List the 2 foramina (apertures) that connect the 4th ventricle with the subarachnoid space.",
      "markingScheme": [
        "**Foramen of Magendie** (median aperture in the inferior medullary velum).",
        "**Foramina of Luschka** (2 lateral apertures at the lateral recesses)."
      ]
    },
    {
      "id": "saq_44",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Cerebrovascular, Meninges & ICP",
      "linkedCardId": "s5_c01",
      "linkedSection": "buzzwords",
      "title": "Posterior Cranial Fossa: Formation & Contents",
      "prompt": "Describe the formation (bones) and contents of the Posterior Cranial Fossa.",
      "markingScheme": [
        "**Formation:** **Base of sphenoid & occipital** (clivus), **posterior petrous temporal**, **inner mastoid temporal**, and **occipital bone below superior nuchal line**.",
        "**Contents:** **Cerebellum**, **Pons & Medulla**, **Basilar artery**, and structures passing through **jugular foramen, foramen magnum, & internal acoustic meatus**."
      ]
    },
    {
      "id": "saq_45",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Cerebrovascular, Meninges & ICP",
      "linkedCardId": "s5_c01",
      "linkedSection": "buzzwords",
      "title": "Anterior Cranial Fossa: Formation & Contents",
      "prompt": "Describe the formation (bones) and contents of the Anterior Cranial Fossa.",
      "markingScheme": [
        "**Formation:** **Cribriform plate of ethmoid**, **orbital plate of frontal bone**, and **lesser wing of sphenoid**.",
        "**Contents:** **Frontal lobe** with meninges, **olfactory bulb & tract**, **anterior ethmoidal vessels & nerve**, and **posterior ethmoidal vessels & nerve**."
      ]
    },
    {
      "id": "saq_46",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Embryology, Brainstem, Cerebellum & ANS",
      "linkedCardId": "s2_c09",
      "linkedSection": "buzzwords",
      "title": "Cells of the Cerebellar Cortex",
      "prompt": "List the 5 different types of cells of the cerebellum.",
      "markingScheme": [
        "**1. Purkinje cells** (sole inhibitory GABA output).",
        "**2. Granule cells** (only excitatory glutamate cells).",
        "**3. Basket cells** (molecular layer).",
        "**4. Stellate cells** (molecular layer).",
        "**5. Golgi cells** (granular layer)."
      ]
    },
    {
      "id": "saq_47",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord & Plexuses",
      "linkedCardId": "s1_c14",
      "linkedSection": "examTrap",
      "title": "Double-Crossing Ascending Tracts",
      "prompt": "What are the 2 ascending tracts that double-cross?",
      "markingScheme": [
        "**Anterior spinocerebellar tract** (crosses in cord → crosses back via superior cerebellar peduncle → ipsilateral cerebellum).",
        "**Spino-olivary tract**."
      ]
    },
    {
      "id": "saq_48",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Embryology, Brainstem, Cerebellum & ANS",
      "linkedCardId": "s2_c05",
      "linkedSection": "mechanism",
      "title": "Midbrain at Level of Inferior Colliculus",
      "prompt": "List the internal structures seen in a transverse section of the midbrain at the level of the inferior colliculus.",
      "markingScheme": [
        "**Inferior colliculi** (two large masses of gray matter).",
        "**Trochlear nucleus (CN IV)** with fibers decussating in superior medullary velum.",
        "**Mesencephalic nucleus of trigeminal nerve (CN V)**.",
        "**Decussation of the superior cerebellar peduncles**.",
        "**Reticular formation** (smaller than in pons) & **Medial lemniscus**."
      ]
    },
    {
      "id": "saq_49",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Embryology, Brainstem, Cerebellum & ANS",
      "linkedCardId": "s2_c11",
      "linkedSection": "buzzwords",
      "title": "Nuclei of the Trigeminal Nerve (CN V)",
      "prompt": "List the 4 nuclei of the Trigeminal Nerve (CN V).",
      "markingScheme": [
        "**1. Mesencephalic nucleus** (proprioception).",
        "**2. Main (chief) sensory nucleus** (fine touch).",
        "**3. Spinal nucleus** (pain & temperature).",
        "**4. Motor nucleus** (muscles of mastication)."
      ]
    },
    {
      "id": "saq_50",
      "sourceType": "prof",
      "sourceLabel": "🔥 تحديد الدكتور (Prof Highlight)",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Embryology, Brainstem, Cerebellum & ANS",
      "linkedCardId": "s2_c13",
      "linkedSection": "mechanism",
      "title": "Parasympathetic Supply of Parotid Gland",
      "prompt": "Trace the complete parasympathetic pathway supplying the Parotid gland.",
      "markingScheme": [
        "**Inferior salivatory nucleus** → **Glossopharyngeal nerve (CN IX)** → **Tympanic branch (Jacobson's)** → **Tympanic plexus**.",
        "→ **Lesser petrosal nerve** → exits via **Foramen ovale** → synapses in **Otic ganglion**.",
        "→ Postganglionic fibers join **Auriculotemporal nerve (V3)** → **Parotid gland**."
      ]
    },
    {
      "id": "saq_51",
      "sourceType": "prof",
      "sourceLabel": "🔥 تحديد الدكتور (Prof Highlight)",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Embryology, Brainstem, Cerebellum & ANS",
      "linkedCardId": "s2_c12",
      "linkedSection": "mechanism",
      "title": "Branches of the Facial Nerve (CN VII)",
      "prompt": "List the branches of the Facial Nerve (CN VII), including its 5 terminal branches.",
      "markingScheme": [
        "**Intrapetrous/Extracranial:** **Greater superficial petrosal nerve**, **Tympanic branches**, **Nerve to stapedius**, **Chorda tympani**, **Posterior auricular nerve**, and **Motor branch** (posterior belly of digastric & stylohyoid).",
        "**5 Terminal Facial Branches:** **Temporal**, **Zygomatic**, **Buccal**, **Mandibular**, and **Cervical** (*To Zanzibar By Motor Car*)."
      ]
    },
    {
      "id": "saq_52",
      "sourceType": "prof",
      "sourceLabel": "🔥 تحديد الدكتور (Prof Highlight)",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Embryology, Brainstem, Cerebellum & ANS",
      "linkedCardId": "s2_c13",
      "linkedSection": "buzzwords",
      "title": "Branches of Glossopharyngeal Nerve (CN IX)",
      "prompt": "List the 6 branches of the Glossopharyngeal Nerve (CN IX).",
      "markingScheme": [
        "**1. Tympanic nerve**.",
        "**2. Carotid branch** (carotid sinus/body).",
        "**3. Pharyngeal branches**.",
        "**4. Motor branch** (to **stylopharyngeus** muscle).",
        "**5. Tonsillar branches**.",
        "**6. Lingual branches** (posterior 1/3 tongue taste & general sensation)."
      ]
    },
    {
      "id": "saq_53",
      "sourceType": "prof",
      "sourceLabel": "🔥 تحديد الدكتور (Prof Highlight)",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Embryology, Brainstem, Cerebellum & ANS",
      "linkedCardId": "s2_c13",
      "linkedSection": "mechanism",
      "title": "Vagus Nerve (CN X) Branches & Sensory Supply",
      "prompt": "List the branches of the Vagus Nerve (CN X), and specify 2 sensory branches with the organs they supply.",
      "markingScheme": [
        "**All Branches:** **Recurrent meningeal**, **Auricular**, **Pharyngeal**, **Carotid**, **Superior laryngeal** (external & internal), **Recurrent laryngeal**, and **Cardiac branches**.",
        "**Sensory Branches:** **Recurrent meningeal** (meninges of posterior cranial fossa); **Auricular** (external auditory meatus & TM); **Internal laryngeal** (larynx above vocal cords, posterior 1/3 tongue/epiglottis); **Recurrent laryngeal** (larynx below vocal cords)."
      ]
    },
    {
      "id": "saq_54",
      "sourceType": "prof",
      "sourceLabel": "🔥 تحديد الدكتور (Prof Highlight)",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses (Eye, Ear, Smell)",
      "linkedCardId": "s4_c06",
      "linkedSection": "buzzwords",
      "title": "Walls of the Middle Ear (Anterior, Posterior, Lateral)",
      "prompt": "List the anatomical features of the Anterior, Posterior, and Lateral walls of the middle ear.",
      "markingScheme": [
        "**Anterior wall:** Thin plate separating cavity from **internal carotid artery**, **auditory (Eustachian) tube** opening (lower/larger), **canal for tensor tympani** (upper/smaller).",
        "**Posterior wall:** **Aditus to mastoid antrum**, **pyramid** (stapedius tendon), **prominence of facial canal**, **opening for chorda tympani**.",
        "**Lateral wall:** **Tympanic membrane**, **umbo**, **pars flaccida**, **pars tensa**, **handle of malleus**."
      ]
    },
    {
      "id": "saq_55",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses (Eye, Ear, Smell)",
      "linkedCardId": "s4_c06",
      "linkedSection": "buzzwords",
      "title": "Medial Wall of the Middle Ear",
      "prompt": "List the 5 features of the Medial wall of the middle ear.",
      "markingScheme": [
        "**1. Promontory** (basal turn of cochlea).",
        "**2. Fenestra vestibuli (oval window)**.",
        "**3. Fenestra cochleae (round window)**.",
        "**4. Bony shelf & processus cochleariformis** (for tensor tympani).",
        "**5. Prominence of the facial nerve canal**."
      ]
    },
    {
      "id": "saq_56",
      "sourceType": "prof",
      "sourceLabel": "🔥 تحديد الدكتور (Prof Highlight)",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses (Eye, Ear, Smell)",
      "linkedCardId": "s4_c06",
      "linkedSection": "mechanism",
      "title": "Contents of the Middle Ear",
      "prompt": "What are the contents of the middle ear?",
      "markingScheme": [
        "**Nerves:** **Tympanic plexus**, **lesser superficial petrosal nerve**, **chorda tympani**, **nerve to stapedius**, **tympanic branch of CN IX**.",
        "**Muscles:** **Tensor tympani** (CN V3) & **Stapedius** (CN VII).",
        "**Ossicles:** **Malleus, Incus, Stapes**.",
        "**Air** & **Vessels** (**anterior & posterior tympanic arteries**)."
      ]
    },
    {
      "id": "saq_57",
      "sourceType": "prof",
      "sourceLabel": "🔥 تحديد الدكتور (Prof Highlight)",
      "stageId": "stage_4",
      "stageTag": "Stage 4: Special Senses (Eye, Ear, Smell)",
      "linkedCardId": "s4_c01",
      "linkedSection": "buzzwords",
      "title": "Orbital Contents",
      "prompt": "List the major anatomical contents of the bony orbit.",
      "markingScheme": [
        "**Eyeball** & **Orbital fat**.",
        "**Extraocular muscles** (4 recti, 2 obliques, levator palpebrae superioris).",
        "**Nerves:** Motor (CN III, IV, VI) & Sensory (V1, V2 infraorbital).",
        "**Parasympathetic ganglia** (**Ciliary ganglion**).",
        "**Blood vessels** (**Ophthalmic artery & veins**)."
      ]
    },
    {
      "id": "saq_58",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord & Plexuses",
      "linkedCardId": "s1_c04",
      "linkedSection": "buzzwords",
      "title": "Branches of Sacral, Lumbar & Posterior Cord",
      "prompt": "List the branches of: (1) Sacral plexus, (2) Lumbar plexus, and (3) Posterior cord of the brachial plexus.",
      "markingScheme": [
        "**Sacral Plexus:** **Sciatic**, **Superior & Inferior gluteal**, **Nerve to quadratus femoris**, **Nerve to obturator internus**, **Perforating cutaneous**, **Posterior cutaneous nerve of thigh**, **Pudendal nerve**.",
        "**Lumbar Plexus:** **Iliohypogastric**, **Ilioinguinal**, **Lateral cutaneous nerve of thigh**, **Genitofemoral**, **Femoral**, **Obturator**.",
        "**Posterior Cord (Brachial):** **Upper & Lower subscapular**, **Thoracodorsal**, **Axillary**, **Radial** (*ULTRA*)."
      ]
    },
    {
      "id": "saq_59",
      "sourceType": "predictions",
      "sourceLabel": "🔮 توقعات (Prediction)",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Cerebrovascular, Meninges & ICP",
      "linkedCardId": "s5_c01",
      "linkedSection": "buzzwords",
      "title": "Middle Cranial Fossa: Formation & Contents",
      "prompt": "Describe the formation (bones) and contents of the Middle Cranial Fossa.",
      "markingScheme": [
        "**Formation:** **Body & greater wing of sphenoid**, **superior surface of petrous temporal**, and **inner squamous temporal**.",
        "**Contents:** **Temporal lobe** with meninges, **pituitary gland in sella turcica**, **cavernous sinus & contents**, and structures passing through **foramina rotundum, ovale, spinosum, lacerum, & superior orbital fissure**."
      ]
    },
    {
      "id": "saq_60",
      "sourceType": "prof",
      "sourceLabel": "🔥 تحديد الدكتور (Prof Highlight)",
      "stageId": "stage_5",
      "stageTag": "Stage 5: Cerebrovascular, Meninges & ICP",
      "linkedCardId": "s5_c02",
      "linkedSection": "buzzwords",
      "title": "Sinuses Related to Falx Cerebri",
      "prompt": "List the 3 dural venous sinuses related to the falx cerebri.",
      "markingScheme": [
        "**1. Superior sagittal sinus** (upper fixed border).",
        "**2. Inferior sagittal sinus** (lower free border).",
        "**3. Straight sinus** (junction of falx cerebri & tentorium cerebelli)."
      ]
    },
    {
      "id": "saq_61",
      "sourceType": "predictions",
      "sourceLabel": "🔮 توقعات (Prediction)",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord & Plexuses",
      "linkedCardId": "s1_c03",
      "linkedSection": "buzzwords",
      "title": "Branches of the Lateral Cord",
      "prompt": "List the 3 branches from the lateral cord of the brachial plexus.",
      "markingScheme": [
        "**1. Musculocutaneous nerve**.",
        "**2. Lateral pectoral nerve**.",
        "**3. Lateral head (root) of median nerve**."
      ]
    },
    {
      "id": "saq_62",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_6",
      "stageTag": "Stage 6: Sleep, Headache, Anesthesia & Pain",
      "linkedCardId": "s6_c01",
      "linkedSection": "buzzwords",
      "title": "Neural Substrates for Wakefulness",
      "prompt": "List the 4 neural substrates responsible for wakefulness.",
      "markingScheme": [
        "**1. Reticular activating system (RAS)**.",
        "**2. Thalamus**.",
        "**3. Hypothalamus and subthalamus**.",
        "**4. Basal forebrain**."
      ]
    },
    {
      "id": "saq_63",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord & Plexuses",
      "linkedCardId": "s1_c11",
      "linkedSection": "buzzwords",
      "title": "Properties of Spinal Reflexes",
      "prompt": "List 4 (or more) physiological properties of reflexes.",
      "markingScheme": [
        "**Reaction time (synaptic delay)** (~0.5 ms per synapse).",
        "**Summation** (spatial & temporal).",
        "**Recruitment**, **irradiation**, & **after-discharge**.",
        "**Reciprocal innervation**, **occlusion & subliminal fringe**, **facilitation**, **fatigue**, and **habituation**."
      ]
    },
    {
      "id": "saq_64",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_1",
      "stageTag": "Stage 1: Spinal Cord & Plexuses",
      "linkedCardId": "s1_c10",
      "linkedSection": "mechanism",
      "title": "Convergence Theory of Referred Pain",
      "prompt": "Explain the convergence theory of referred pain.",
      "markingScheme": [
        "**Visceral and somatic (skin) afferents** of the **same spinal segment** converge on the **same second-order neurons** in the **dorsal horn**.",
        "The **brain**, accustomed to receiving pain from the skin, **misinterprets visceral pain** as arising from the skin of that **dermatome** (e.g., cardiac pain felt in the left arm, **T1–T4**)."
      ]
    },
    {
      "id": "saq_65",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Embryology, Brainstem, Cerebellum & ANS",
      "linkedCardId": "s2_c06",
      "linkedSection": "buzzwords",
      "title": "Functions of Medulla Oblongata",
      "prompt": "List 2 vital autonomic functions of the medulla oblongata.",
      "markingScheme": [
        "**1. Control of respiration** (medullary respiratory centers).",
        "**2. Regulation of cardiovascular functions** (heart rate & blood pressure via vasomotor/cardiac centers)."
      ]
    },
    {
      "id": "saq_66",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_3",
      "stageTag": "Stage 3: Forebrain, Epilepsy & Psych",
      "linkedCardId": "s3_c07",
      "linkedSection": "buzzwords",
      "title": "Functions of Basal Ganglia",
      "prompt": "List 3 functions of the basal ganglia nuclei.",
      "markingScheme": [
        "**1. Initiation and control of voluntary movements**.",
        "**2. Regulation of muscle tone and posture**.",
        "**3. Suppression of unwanted (involuntary) movements**."
      ]
    },
    {
      "id": "saq_67",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Embryology, Brainstem, Cerebellum & ANS",
      "linkedCardId": "s2_c10",
      "linkedSection": "buzzwords",
      "title": "Functions of the Cerebellum",
      "prompt": "List 4 functions of the cerebellum.",
      "markingScheme": [
        "**1. Coordination of movement** (rate, range, force, direction).",
        "**2. Maintenance of balance** (equilibrium).",
        "**3. Maintenance of posture**.",
        "**4. Regulation of muscle tone**."
      ]
    },
    {
      "id": "saq_68",
      "sourceType": "collections",
      "sourceLabel": "📚 التجميعات (Collections)",
      "stageId": "stage_2",
      "stageTag": "Stage 2: Embryology, Brainstem, Cerebellum & ANS",
      "linkedCardId": "s2_c06",
      "linkedSection": "buzzwords",
      "title": "Functions of the Brainstem",
      "prompt": "List 4 functions of the brainstem.",
      "markingScheme": [
        "**1. Controls vital functions** (breathing, heart rate, BP).",
        "**2. Connects brain to spinal cord** (ascending/descending tracts).",
        "**3. Contains cranial nerve nuclei** (CN III–XII).",
        "**4. Maintains consciousness** (via Reticular Activating System)."
      ]
    }
  ]
};
