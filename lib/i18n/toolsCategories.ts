// lib/i18n/toolsCategories.ts
// Traducciones de los nombres/descripciones de TOOLS y CATEGORIES
// (lib/config.ts). El español vive en el propio array (fuente de verdad);
// aquí solo se guardan los overrides de los otros 9 idiomas, con el mismo
// patrón de fallback que el resto del sistema de i18n: si un idioma no
// tiene entrada para un tool/categoría concretos, se muestra en español.
//
// Se usa en: Header (mega-menú), home ([locale]/page.tsx), listados de
// categoría ([locale]/herramientas/[category]/page.tsx).

import type { Tool, Category } from "@/lib/config";
import type { AppLocale } from "./config";

interface TItem { label: string; description: string }
type TMap = Partial<Record<Exclude<AppLocale, "es">, TItem>>;

export const CATEGORY_TRANSLATIONS: Record<string, TMap> = {
  escritura: {
    en: { label: "AI Writing", description: "Humanize, paraphrase, summarize, and improve any text with artificial intelligence." },
    fr: { label: "Écriture IA", description: "Humanisez, reformulez, résumez et améliorez n'importe quel texte grâce à l'IA." },
    de: { label: "KI-Schreiben", description: "Humanisieren, umformulieren, zusammenfassen und verbessern Sie jeden Text mit KI." },
    it: { label: "Scrittura IA", description: "Umanizza, parafrasa, riassumi e migliora qualsiasi testo con l'intelligenza artificiale." },
    pt: { label: "Escrita com IA", description: "Humanize, parafraseie, resuma e melhore qualquer texto com inteligência artificial." },
    tr: { label: "Yapay Zeka Yazım", description: "Herhangi bir metni yapay zeka ile insancıllaştırın, yeniden yazın, özetleyin ve geliştirin." },
    ko: { label: "AI 글쓰기", description: "인공지능으로 텍스트를 자연스럽게, 재구성하고, 요약하고 개선하세요." },
    zh: { label: "AI 写作", description: "使用人工智能让文本更自然、改写、总结并优化任何文本。" },
    ja: { label: "AIライティング", description: "AIでどんなテキストも自然に、言い換え、要約し、改善します。" },
  },
  pdf: {
    en: { label: "PDF Tools", description: "Convert, merge, split, compress, and protect your PDF files without losing quality." },
    fr: { label: "Outils PDF", description: "Convertissez, fusionnez, divisez, compressez et protégez vos PDF sans perte de qualité." },
    de: { label: "PDF-Tools", description: "Konvertieren, zusammenführen, teilen, komprimieren und schützen Sie Ihre PDF-Dateien verlustfrei." },
    it: { label: "Strumenti PDF", description: "Converti, unisci, dividi, comprimi e proteggi i tuoi PDF senza perdere qualità." },
    pt: { label: "Ferramentas PDF", description: "Converta, junte, divida, comprima e proteja os seus PDFs sem perder qualidade." },
    tr: { label: "PDF Araçları", description: "PDF dosyalarınızı kaliteden ödün vermeden dönüştürün, birleştirin, bölün ve sıkıştırın." },
    ko: { label: "PDF 도구", description: "품질 저하 없이 PDF를 변환, 병합, 분할, 압축 및 보호하세요." },
    zh: { label: "PDF 工具", description: "在不损失质量的情况下转换、合并、拆分、压缩和保护您的 PDF 文件。" },
    ja: { label: "PDFツール", description: "画質を落とさずにPDFの変換、結合、分割、圧縮、保護ができます。" },
  },
  empleo: {
    en: { label: "Jobs & Resumes", description: "Create professional resumes, cover letters, and optimize your LinkedIn profile." },
    fr: { label: "Emploi & CV", description: "Créez des CV professionnels, des lettres de motivation et optimisez votre profil LinkedIn." },
    de: { label: "Job & Lebenslauf", description: "Erstellen Sie professionelle Lebensläufe, Anschreiben und optimieren Sie Ihr LinkedIn-Profil." },
    it: { label: "Lavoro & CV", description: "Crea CV professionali, lettere di presentazione e ottimizza il tuo profilo LinkedIn." },
    pt: { label: "Emprego & CV", description: "Crie currículos profissionais, cartas de apresentação e otimize o seu perfil no LinkedIn." },
    tr: { label: "İş & Özgeçmiş", description: "Profesyonel özgeçmişler, ön yazılar oluşturun ve LinkedIn profilinizi geliştirin." },
    ko: { label: "취업 & 이력서", description: "전문적인 이력서와 자기소개서를 작성하고 LinkedIn 프로필을 최적화하세요." },
    zh: { label: "求职与简历", description: "创建专业简历、求职信,并优化您的领英资料。" },
    ja: { label: "就職・履歴書", description: "プロ仕様の履歴書やカバーレターを作成し、LinkedInプロフィールを最適化します。" },
  },
  documentos: {
    en: { label: "Legal Documents", description: "Analyze contracts, mortgages, and legal clauses in plain language." },
    fr: { label: "Documents juridiques", description: "Analysez contrats, prêts immobiliers et clauses juridiques en langage clair." },
    de: { label: "Rechtsdokumente", description: "Analysieren Sie Verträge, Hypotheken und Rechtsklauseln in verständlicher Sprache." },
    it: { label: "Documenti legali", description: "Analizza contratti, mutui e clausole legali in linguaggio semplice." },
    pt: { label: "Documentos Legais", description: "Analise contratos, hipotecas e cláusulas legais em linguagem simples." },
    tr: { label: "Hukuki Belgeler", description: "Sözleşmeleri, ipotekleri ve hukuki maddeleri sade bir dille analiz edin." },
    ko: { label: "법률 문서", description: "계약서, 대출 서류, 법률 조항을 쉬운 언어로 분석하세요." },
    zh: { label: "法律文件", description: "用通俗易懂的语言分析合同、抵押贷款和法律条款。" },
    ja: { label: "法的文書", description: "契約書、住宅ローン、法的条項をわかりやすい言葉で分析します。" },
  },
};

export const TOOL_TRANSLATIONS: Record<string, TMap> = {
  humanizador: {
    en: { label: "AI Humanizer", description: "Turns AI-generated text into natural, human-sounding writing" },
    fr: { label: "Humanisateur IA", description: "Transforme un texte généré par IA en écriture naturelle et humaine" },
    de: { label: "KI-Humanizer", description: "Verwandelt KI-generierten Text in natürlichen, menschlichen Text" },
    it: { label: "Umanizzatore IA", description: "Trasforma il testo generato dall'IA in scrittura naturale e umana" },
    pt: { label: "Humanizador de IA", description: "Transforma texto gerado por IA em escrita natural e humana" },
    tr: { label: "Yapay Zeka İnsancıllaştırıcı", description: "Yapay zeka metnini doğal, insan gibi bir yazıya dönüştürür" },
    ko: { label: "AI 휴머나이저", description: "AI가 생성한 텍스트를 자연스러운 사람의 글로 바꿔줍니다" },
    zh: { label: "AI 人性化工具", description: "将 AI 生成的文本转换为自然、人性化的写作" },
    ja: { label: "AIヒューマナイザー", description: "AI生成テキストを自然な人間らしい文章に変換します" },
  },
  parafraseador: {
    en: { label: "Paraphraser", description: "Rewrites text while keeping the original meaning" },
    fr: { label: "Reformulateur", description: "Réécrit le texte en conservant le sens original" },
    de: { label: "Umformulierer", description: "Schreibt Text um und behält die ursprüngliche Bedeutung bei" },
    it: { label: "Parafrasatore", description: "Riscrive il testo mantenendo il significato originale" },
    pt: { label: "Parafraseador", description: "Reescreve o texto mantendo o significado original" },
    tr: { label: "Yeniden Yazma Aracı", description: "Orijinal anlamı koruyarak metni yeniden yazar" },
    ko: { label: "패러프레이저", description: "원래 의미를 유지하며 텍스트를 다시 씁니다" },
    zh: { label: "改写工具", description: "在保留原意的同时重写文本" },
    ja: { label: "パラフレーザー", description: "元の意味を保ちながら文章を書き換えます" },
  },
  resumidor: {
    en: { label: "Summarizer", description: "Generates accurate, complete summaries" },
    fr: { label: "Résumeur", description: "Génère des résumés précis et complets" },
    de: { label: "Zusammenfasser", description: "Erstellt präzise, vollständige Zusammenfassungen" },
    it: { label: "Riassuntore", description: "Genera riassunti precisi e completi" },
    pt: { label: "Resumidor", description: "Gera resumos precisos e completos" },
    tr: { label: "Özetleyici", description: "Doğru ve eksiksiz özetler oluşturur" },
    ko: { label: "요약기", description: "정확하고 완전한 요약을 생성합니다" },
    zh: { label: "摘要工具", description: "生成准确、完整的摘要" },
    ja: { label: "要約ツール", description: "正確で完全な要約を生成します" },
  },
  corrector: {
    en: { label: "Text Corrector", description: "Fixes grammar, spelling, and style" },
    fr: { label: "Correcteur de texte", description: "Corrige la grammaire, l'orthographe et le style" },
    de: { label: "Textkorrektor", description: "Korrigiert Grammatik, Rechtschreibung und Stil" },
    it: { label: "Correttore di testo", description: "Corregge grammatica, ortografia e stile" },
    pt: { label: "Corretor de Texto", description: "Corrige gramática, ortografia e estilo" },
    tr: { label: "Metin Düzeltici", description: "Dil bilgisi, yazım ve üslubu düzeltir" },
    ko: { label: "문법 교정기", description: "문법, 철자, 문체를 교정합니다" },
    zh: { label: "文本校对", description: "纠正语法、拼写和风格" },
    ja: { label: "文章校正ツール", description: "文法、スペル、文体を修正します" },
  },
  detector: {
    en: { label: "AI Detector", description: "Detects whether a text was written by AI" },
    fr: { label: "Détecteur IA", description: "Détecte si un texte a été écrit par une IA" },
    de: { label: "KI-Detektor", description: "Erkennt, ob ein Text von einer KI geschrieben wurde" },
    it: { label: "Rilevatore IA", description: "Rileva se un testo è stato scritto da un'IA" },
    pt: { label: "Detetor de IA", description: "Deteta se um texto foi escrito por IA" },
    tr: { label: "Yapay Zeka Dedektörü", description: "Bir metnin yapay zeka tarafından yazılıp yazılmadığını tespit eder" },
    ko: { label: "AI 탐지기", description: "텍스트가 AI로 작성되었는지 감지합니다" },
    zh: { label: "AI 检测器", description: "检测文本是否由 AI 生成" },
    ja: { label: "AI検出ツール", description: "テキストがAIによって書かれたかどうかを検出します" },
  },
  traductor: {
    en: { label: "Translator", description: "Translates text while keeping context and tone" },
    fr: { label: "Traducteur", description: "Traduit le texte en conservant le contexte et le ton" },
    de: { label: "Übersetzer", description: "Übersetzt Text unter Beibehaltung von Kontext und Tonfall" },
    it: { label: "Traduttore", description: "Traduce il testo mantenendo contesto e tono" },
    pt: { label: "Tradutor", description: "Traduz texto mantendo o contexto e o tom" },
    tr: { label: "Çevirmen", description: "Bağlamı ve tonu koruyarak metni çevirir" },
    ko: { label: "번역기", description: "맥락과 어조를 유지하며 텍스트를 번역합니다" },
    zh: { label: "翻译工具", description: "在保持语境和语气的同时翻译文本" },
    ja: { label: "翻訳ツール", description: "文脈とトーンを保ちながらテキストを翻訳します" },
  },
  "pdf-a-word": {
    en: { label: "PDF to Word", description: "Converts PDF to an editable Word document" },
    fr: { label: "PDF vers Word", description: "Convertit un PDF en document Word modifiable" },
    de: { label: "PDF zu Word", description: "Konvertiert PDF in ein bearbeitbares Word-Dokument" },
    it: { label: "PDF in Word", description: "Converte PDF in un documento Word modificabile" },
    pt: { label: "PDF para Word", description: "Converte PDF num documento Word editável" },
    tr: { label: "PDF'den Word'e", description: "PDF'yi düzenlenebilir bir Word belgesine dönüştürür" },
    ko: { label: "PDF → Word 변환", description: "PDF를 편집 가능한 Word 문서로 변환합니다" },
    zh: { label: "PDF 转 Word", description: "将 PDF 转换为可编辑的 Word 文档" },
    ja: { label: "PDFからWordへ", description: "PDFを編集可能なWord文書に変換します" },
  },
  "word-a-pdf": {
    en: { label: "Word to PDF", description: "Converts Word documents to PDF" },
    fr: { label: "Word vers PDF", description: "Convertit des documents Word en PDF" },
    de: { label: "Word zu PDF", description: "Konvertiert Word-Dokumente in PDF" },
    it: { label: "Word in PDF", description: "Converte documenti Word in PDF" },
    pt: { label: "Word para PDF", description: "Converte documentos Word em PDF" },
    tr: { label: "Word'den PDF'ye", description: "Word belgelerini PDF'ye dönüştürür" },
    ko: { label: "Word → PDF 변환", description: "Word 문서를 PDF로 변환합니다" },
    zh: { label: "Word 转 PDF", description: "将 Word 文档转换为 PDF" },
    ja: { label: "WordからPDFへ", description: "Word文書をPDFに変換します" },
  },
  "unir-pdf": {
    en: { label: "Merge PDF", description: "Combines several PDFs into one file" },
    fr: { label: "Fusionner PDF", description: "Combine plusieurs PDF en un seul fichier" },
    de: { label: "PDF zusammenführen", description: "Kombiniert mehrere PDFs zu einer Datei" },
    it: { label: "Unisci PDF", description: "Combina più PDF in un unico file" },
    pt: { label: "Juntar PDF", description: "Combina vários PDFs num único ficheiro" },
    tr: { label: "PDF Birleştir", description: "Birden fazla PDF'yi tek dosyada birleştirir" },
    ko: { label: "PDF 병합", description: "여러 PDF를 하나의 파일로 합칩니다" },
    zh: { label: "合并 PDF", description: "将多个 PDF 合并为一个文件" },
    ja: { label: "PDF結合", description: "複数のPDFを1つのファイルに結合します" },
  },
  "dividir-pdf": {
    en: { label: "Split PDF", description: "Splits a PDF into pages or ranges" },
    fr: { label: "Diviser PDF", description: "Divise un PDF en pages ou plages" },
    de: { label: "PDF teilen", description: "Teilt ein PDF in Seiten oder Bereiche" },
    it: { label: "Dividi PDF", description: "Divide un PDF in pagine o intervalli" },
    pt: { label: "Dividir PDF", description: "Divide um PDF em páginas ou intervalos" },
    tr: { label: "PDF Böl", description: "Bir PDF'yi sayfalara veya aralıklara böler" },
    ko: { label: "PDF 분할", description: "PDF를 페이지 또는 범위별로 분할합니다" },
    zh: { label: "拆分 PDF", description: "将 PDF 按页面或范围拆分" },
    ja: { label: "PDF分割", description: "PDFをページや範囲ごとに分割します" },
  },
  "comprimir-pdf": {
    en: { label: "Compress PDF", description: "Reduces PDF file size without losing quality" },
    fr: { label: "Compresser PDF", description: "Réduit la taille du PDF sans perte de qualité" },
    de: { label: "PDF komprimieren", description: "Reduziert die PDF-Dateigröße ohne Qualitätsverlust" },
    it: { label: "Comprimi PDF", description: "Riduce la dimensione del PDF senza perdere qualità" },
    pt: { label: "Comprimir PDF", description: "Reduz o tamanho do PDF sem perder qualidade" },
    tr: { label: "PDF Sıkıştır", description: "Kaliteden ödün vermeden PDF dosya boyutunu küçültür" },
    ko: { label: "PDF 압축", description: "품질 저하 없이 PDF 파일 크기를 줄입니다" },
    zh: { label: "压缩 PDF", description: "在不损失质量的情况下减小 PDF 文件大小" },
    ja: { label: "PDF圧縮", description: "画質を落とさずにPDFファイルサイズを縮小します" },
  },
  "jpg-a-pdf": {
    en: { label: "JPG to PDF", description: "Converts JPG images to PDF" },
    fr: { label: "JPG vers PDF", description: "Convertit des images JPG en PDF" },
    de: { label: "JPG zu PDF", description: "Konvertiert JPG-Bilder in PDF" },
    it: { label: "JPG in PDF", description: "Converte immagini JPG in PDF" },
    pt: { label: "JPG para PDF", description: "Converte imagens JPG em PDF" },
    tr: { label: "JPG'den PDF'ye", description: "JPG görsellerini PDF'ye dönüştürür" },
    ko: { label: "JPG → PDF 변환", description: "JPG 이미지를 PDF로 변환합니다" },
    zh: { label: "JPG 转 PDF", description: "将 JPG 图片转换为 PDF" },
    ja: { label: "JPGからPDFへ", description: "JPG画像をPDFに変換します" },
  },
  "rotar-pdf": {
    en: { label: "Rotate PDF", description: "Rotates PDF pages" },
    fr: { label: "Pivoter PDF", description: "Fait pivoter les pages d'un PDF" },
    de: { label: "PDF drehen", description: "Dreht PDF-Seiten" },
    it: { label: "Ruota PDF", description: "Ruota le pagine di un PDF" },
    pt: { label: "Rodar PDF", description: "Roda as páginas de um PDF" },
    tr: { label: "PDF Döndür", description: "PDF sayfalarını döndürür" },
    ko: { label: "PDF 회전", description: "PDF 페이지를 회전합니다" },
    zh: { label: "旋转 PDF", description: "旋转 PDF 页面" },
    ja: { label: "PDF回転", description: "PDFのページを回転します" },
  },
  "generador-cv": {
    en: { label: "Resume Builder", description: "Creates a professional resume with AI" },
    fr: { label: "Créateur de CV", description: "Crée un CV professionnel avec l'IA" },
    de: { label: "Lebenslauf-Generator", description: "Erstellt einen professionellen Lebenslauf mit KI" },
    it: { label: "Generatore di CV", description: "Crea un CV professionale con l'IA" },
    pt: { label: "Gerador de CV", description: "Cria um currículo profissional com IA" },
    tr: { label: "Özgeçmiş Oluşturucu", description: "Yapay zeka ile profesyonel bir özgeçmiş oluşturur" },
    ko: { label: "이력서 생성기", description: "AI로 전문적인 이력서를 작성합니다" },
    zh: { label: "简历生成器", description: "使用 AI 创建专业简历" },
    ja: { label: "履歴書ジェネレーター", description: "AIでプロ仕様の履歴書を作成します" },
  },
  "carta-presentacion": {
    en: { label: "Cover Letter", description: "Generates personalized cover letters" },
    fr: { label: "Lettre de motivation", description: "Génère des lettres de motivation personnalisées" },
    de: { label: "Anschreiben", description: "Erstellt personalisierte Anschreiben" },
    it: { label: "Lettera di presentazione", description: "Genera lettere di presentazione personalizzate" },
    pt: { label: "Carta de Apresentação", description: "Gera cartas de apresentação personalizadas" },
    tr: { label: "Ön Yazı", description: "Kişiselleştirilmiş ön yazılar oluşturur" },
    ko: { label: "자기소개서", description: "맞춤형 자기소개서를 생성합니다" },
    zh: { label: "求职信", description: "生成个性化的求职信" },
    ja: { label: "カバーレター", description: "パーソナライズされたカバーレターを作成します" },
  },
  "perfil-linkedin": {
    en: { label: "LinkedIn Optimizer", description: "Improves your LinkedIn profile with AI" },
    fr: { label: "Optimiseur LinkedIn", description: "Améliore votre profil LinkedIn avec l'IA" },
    de: { label: "LinkedIn-Optimierer", description: "Verbessert Ihr LinkedIn-Profil mit KI" },
    it: { label: "Ottimizzatore LinkedIn", description: "Migliora il tuo profilo LinkedIn con l'IA" },
    pt: { label: "Otimizador de LinkedIn", description: "Melhora o seu perfil de LinkedIn com IA" },
    tr: { label: "LinkedIn Optimize Edici", description: "LinkedIn profilinizi yapay zeka ile geliştirir" },
    ko: { label: "LinkedIn 최적화 도구", description: "AI로 LinkedIn 프로필을 개선합니다" },
    zh: { label: "领英优化工具", description: "使用 AI 优化您的领英资料" },
    ja: { label: "LinkedIn最適化ツール", description: "AIでLinkedInプロフィールを改善します" },
  },
  "analizar-contrato": {
    en: { label: "Analyze Contract", description: "Explains contracts in plain language" },
    fr: { label: "Analyser un contrat", description: "Explique les contrats en langage clair" },
    de: { label: "Vertrag analysieren", description: "Erklärt Verträge in verständlicher Sprache" },
    it: { label: "Analizza contratto", description: "Spiega i contratti in linguaggio semplice" },
    pt: { label: "Analisar Contrato", description: "Explica contratos em linguagem simples" },
    tr: { label: "Sözleşme Analiz Et", description: "Sözleşmeleri sade bir dille açıklar" },
    ko: { label: "계약서 분석", description: "계약서를 쉬운 언어로 설명합니다" },
    zh: { label: "分析合同", description: "用通俗语言解释合同内容" },
    ja: { label: "契約書分析", description: "契約書をわかりやすい言葉で説明します" },
  },
  "simplificar-legal": {
    en: { label: "Legal Simplifier", description: "Translates legal documents into plain language" },
    fr: { label: "Simplificateur juridique", description: "Traduit les documents juridiques en langage clair" },
    de: { label: "Rechts-Vereinfacher", description: "Übersetzt Rechtsdokumente in verständliche Sprache" },
    it: { label: "Semplificatore legale", description: "Traduce i documenti legali in linguaggio semplice" },
    pt: { label: "Simplificador Legal", description: "Traduz documentos legais para linguagem simples" },
    tr: { label: "Hukuki Sadeleştirici", description: "Hukuki belgeleri sade bir dile çevirir" },
    ko: { label: "법률 문서 간소화", description: "법률 문서를 쉬운 언어로 바꿔줍니다" },
    zh: { label: "法律文件简化", description: "将法律文件转化为通俗易懂的语言" },
    ja: { label: "法律文書の簡略化", description: "法的文書をわかりやすい言葉に変換します" },
  },
  "analizar-clausula": {
    en: { label: "Analyze Clause", description: "Analyzes individual contract clauses" },
    fr: { label: "Analyser une clause", description: "Analyse des clauses individuelles d'un contrat" },
    de: { label: "Klausel analysieren", description: "Analysiert einzelne Vertragsklauseln" },
    it: { label: "Analizza clausola", description: "Analizza singole clausole contrattuali" },
    pt: { label: "Analisar Cláusula", description: "Analisa cláusulas individuais de contratos" },
    tr: { label: "Madde Analiz Et", description: "Sözleşmedeki tek tek maddeleri analiz eder" },
    ko: { label: "조항 분석", description: "계약서의 개별 조항을 분석합니다" },
    zh: { label: "分析条款", description: "分析合同中的单个条款" },
    ja: { label: "条項分析", description: "契約書の個々の条項を分析します" },
  },
  "analizar-hipoteca": {
    en: { label: "Analyze Mortgage", description: "Understand your mortgage without the jargon" },
    fr: { label: "Analyser un prêt immobilier", description: "Comprenez votre prêt immobilier sans jargon" },
    de: { label: "Hypothek analysieren", description: "Verstehen Sie Ihre Hypothek ohne Fachjargon" },
    it: { label: "Analizza mutuo", description: "Comprendi il tuo mutuo senza tecnicismi" },
    pt: { label: "Analisar Hipoteca", description: "Compreenda a sua hipoteca sem termos técnicos" },
    tr: { label: "İpoteği Analiz Et", description: "İpoteğinizi teknik terimler olmadan anlayın" },
    ko: { label: "대출 분석", description: "전문 용어 없이 주택담보대출을 이해하세요" },
    zh: { label: "分析抵押贷款", description: "无需专业术语即可理解您的抵押贷款" },
    ja: { label: "住宅ローン分析", description: "専門用語なしで住宅ローンを理解できます" },
  },
};

export function localizeTool(tool: Tool, locale: AppLocale): Tool {
  if (locale === "es") return tool;
  const t = TOOL_TRANSLATIONS[tool.id]?.[locale as Exclude<AppLocale, "es">];
  return t ? { ...tool, label: t.label, description: t.description } : tool;
}

export function localizeTools(tools: Tool[], locale: AppLocale): Tool[] {
  return tools.map((t) => localizeTool(t, locale));
}

export function localizeCategory(cat: Category, locale: AppLocale): Category {
  if (locale === "es") return cat;
  const t = CATEGORY_TRANSLATIONS[cat.id]?.[locale as Exclude<AppLocale, "es">];
  return t ? { ...cat, label: t.label, description: t.description } : cat;
}

export function localizeCategories(cats: Category[], locale: AppLocale): Category[] {
  return cats.map((c) => localizeCategory(c, locale));
}
