/**
 * Rich, indexable SEO content for every tool page.
 *
 * Each entry targets the exact phrases people type into Google for that
 * tool (e.g. "age calculator", "pdf generator", "jpg to pdf") with a
 * keyword H2, natural long-tail copy, how-to steps, use cases and FAQs
 * (rendered visibly + as FAQPage schema). Copy is honest about what each
 * tool actually does and avoids cheap marketing claims.
 */
export interface ToolSeoContent {
  /** Optional <title> override when the search phrase differs from the tool name. */
  seoTitle?: string;
  seoDescription?: string;
  /** H2 with the exact search keyword + variant. */
  heading: string;
  intro: string[];
  howTo: string[];
  useCases: string[];
  faqs: { question: string; answer: string }[];
}

export const TOOL_SEO_CONTENT: Record<string, ToolSeoContent> = {
  "age-calculator": {
    seoTitle: "Age Calculator Online — Calculate Age from Date of Birth",
    seoDescription:
      "Use this age calculator to calculate your exact age from your date of birth in years, months and days, plus total days lived and a countdown to your next birthday.",
    heading: "Age Calculator Online — Calculate Age from Date of Birth",
    intro: [
      "This age calculator works out your exact age from your date of birth — not just the years, but the months and days too. Enter your date of birth and it instantly shows how old you are today, how many total days, hours and minutes you have lived, and how long is left until your next birthday.",
      "People search for an age calculator for school admissions, job applications, CNIC and passport forms, insurance paperwork, and simple curiosity about a birthday. A date of birth calculator removes the mental maths and the off-by-one mistakes that happen when you subtract years by hand, especially around leap years and birthdays that have not happened yet this year.",
    ],
    howTo: [
      "Enter your date of birth using the date picker.",
      "Optionally set a different \"age at\" date to calculate age on a specific day, such as an exam or application deadline.",
      "Read your exact age in years, months and days, plus total days lived and the next-birthday countdown.",
    ],
    useCases: [
      "Checking age eligibility for school, college or government job applications",
      "Filling forms that ask for exact age in years, months and days",
      "Finding how many days are left until a birthday or anniversary",
      "Calculating a child's age for admissions, sports categories or medical records",
    ],
    faqs: [
      {
        question: "How do I calculate my exact age from my date of birth?",
        answer:
          "Enter your date of birth in the age calculator above. It compares that date with today and shows your age in years, months and days, accounting for leap years and whether your birthday has already passed this year.",
      },
      {
        question: "Can this age calculator show my age in days?",
        answer:
          "Yes. Along with years, months and days, the calculator shows your total days lived, and can also break your age down into hours and minutes.",
      },
      {
        question: "How old am I if I was born in a leap year?",
        answer:
          "The calculator handles leap years correctly. If you were born on 29 February, your age is still calculated exactly, and your next birthday countdown rolls to the correct date in non-leap years.",
      },
      {
        question: "Can I calculate age on a future or past date?",
        answer:
          "Yes. Change the \"age at\" date to any day — for example an application deadline — and the calculator shows exactly how old you will be (or were) on that date.",
      },
    ],
  },
  "images-to-pdf": {
    seoTitle: "PDF Generator — JPG to PDF Converter Online",
    seoDescription:
      "PDF generator to convert JPG and PNG images to PDF online. Turn photos, scanned documents and screenshots into a clean A4 PDF with reorderable pages.",
    heading: "PDF Generator — Convert JPG to PDF and PNG to PDF Online",
    intro: [
      "This PDF generator converts JPG and PNG images into a single, clean PDF document. Add your photos, scanned pages or screenshots, reorder them, and download one A4 PDF that is ready to email, upload to a portal, or print. It works as a JPG to PDF converter, a PNG to PDF converter and a photo to PDF maker in one place.",
      "Turning images into PDF is the standard way to submit documents: university applications, job portals, bank paperwork and government forms almost always ask for PDF, not loose photos. A proper PDF keeps pages in order, looks identical on every device, and is far easier for the receiver to open than a pile of image files.",
    ],
    howTo: [
      "Add one or more JPG or PNG images from your device.",
      "Drag to reorder the pages so the document reads in the right sequence.",
      "Generate the PDF and download it — pages are laid out cleanly on A4.",
    ],
    useCases: [
      "Converting scanned CNIC, passport or certificate photos into one PDF for applications",
      "Combining assignment or notes photos into a single PDF for submission",
      "Making a PDF portfolio or catalogue from product photos",
      "Sending receipts and invoices as one tidy PDF instead of many images",
    ],
    faqs: [
      {
        question: "How do I convert JPG to PDF online?",
        answer:
          "Add your JPG images above, arrange them in order, and click generate. The PDF generator combines them into one A4 PDF file that downloads to your device.",
      },
      {
        question: "Can I convert multiple images into one PDF?",
        answer:
          "Yes. You can add many JPG or PNG images at once and reorder them before generating, so the final PDF has every page in the sequence you choose.",
      },
      {
        question: "Does this PDF generator work with PNG and screenshots?",
        answer:
          "Yes, PNG images and screenshots convert to PDF the same way as JPG photos. Mixed JPG and PNG files can be combined in a single document.",
      },
      {
        question: "Are my images uploaded to a server?",
        answer:
          "No. The conversion runs in your browser, so your photos and documents stay on your device.",
      },
    ],
  },
  "pdf-merge": {
    seoTitle: "Merge PDF Online — Combine PDF Files into One",
    seoDescription:
      "Merge PDF files online: combine multiple PDFs into one document in your browser, reorder them, and download a single file with no watermarks.",
    heading: "Merge PDF Online — Combine Multiple PDF Files into One",
    intro: [
      "This PDF merger combines multiple PDF files into one document. Add your PDFs, put them in the right order, and download a single merged file. Whether you search for merge PDF, combine PDF or join PDF files, this is the tool that does it — directly in your browser.",
      "Merged PDFs are what portals and employers expect: one file containing your CV, certificates and ID scans is easier to upload and review than five separate attachments. Merging also keeps related chapters, invoices or scanned pages together in a single document.",
    ],
    howTo: [
      "Add two or more PDF files from your device.",
      "Reorder the files so the pages flow in the correct sequence.",
      "Click merge and download the combined PDF.",
    ],
    useCases: [
      "Combining CV, certificates and transcripts into one application PDF",
      "Joining scanned document parts into a single file",
      "Merging monthly invoices or reports into one document",
      "Binding ebook or notes chapters into a complete PDF",
    ],
    faqs: [
      {
        question: "How do I merge PDF files into one?",
        answer:
          "Add your PDF files above, arrange them in order, and click merge. The tool joins them into a single PDF that you can download immediately.",
      },
      {
        question: "Can I change the order of PDFs before merging?",
        answer:
          "Yes. You can reorder the files before merging so the final document reads in exactly the sequence you want.",
      },
      {
        question: "Will the merged PDF have a watermark?",
        answer:
          "No. The merged PDF is clean, with no added watermark or branding.",
      },
      {
        question: "Are my PDF files uploaded anywhere?",
        answer:
          "No. Merging happens in your browser, so your documents never leave your device.",
      },
    ],
  },
  "pdf-split": {
    seoTitle: "Split PDF Online — Extract Pages from a PDF",
    seoDescription:
      "Split PDF online: extract specific pages or a page range from any PDF and download them as a new document, right in your browser.",
    heading: "Split PDF Online — Extract Pages from Any PDF",
    intro: [
      "This PDF splitter extracts the pages you need from a larger PDF. Choose a page range and download those pages as a brand-new PDF, leaving the original untouched. It is the quick way to split PDF files, separate chapters, or pull one form out of a long document.",
      "Splitting is useful when a portal has a file-size limit, when you only need to share part of a report, or when a single scanned bundle contains several documents that belong in different places.",
    ],
    howTo: [
      "Open the PDF you want to split.",
      "Enter the page range you want to extract, for example pages 3 to 7.",
      "Download the extracted pages as a new PDF.",
    ],
    useCases: [
      "Extracting one chapter or section from a textbook PDF",
      "Separating a signed page from a long contract",
      "Reducing upload size by sending only the required pages",
      "Pulling individual forms out of a combined scan",
    ],
    faqs: [
      {
        question: "How do I split a PDF and extract pages?",
        answer:
          "Open your PDF above, type the page range you need, and download. The selected pages are saved as a new, separate PDF file.",
      },
      {
        question: "Can I extract a single page from a PDF?",
        answer:
          "Yes. Set the range to just that page number and the splitter will create a one-page PDF.",
      },
      {
        question: "Does splitting change my original PDF?",
        answer:
          "No. Your original file is untouched; the extracted pages are saved as a new document.",
      },
      {
        question: "Is my PDF uploaded to a server?",
        answer:
          "No. Splitting runs in your browser, so the document stays on your device.",
      },
    ],
  },
  "qr-generator": {
    seoTitle: "QR Code Generator — Create QR Codes for Links and WiFi",
    seoDescription:
      "QR code generator to create scannable QR codes for website links, text and WiFi. Custom colors and sizes with instant download.",
    heading: "QR Code Generator — Create QR Codes for Links, Text and WiFi",
    intro: [
      "This QR code generator turns any link, text or WiFi network into a scannable QR code you can download and print. Customize the colors and size, then use the code on menus, posters, business cards, packaging or shop counters.",
      "QR codes bridge print and phone: a customer scans once and lands on your website, WhatsApp chat, menu or payment page without typing a long URL. A WiFi QR code is especially handy for cafés and offices — guests join the network with one scan instead of asking for the password.",
    ],
    howTo: [
      "Choose what the QR code should contain: a URL, plain text, or WiFi details.",
      "Enter the link or details and customize colors and size.",
      "Download the QR code image and test it with your phone camera.",
    ],
    useCases: [
      "Restaurant menus and table cards that open a digital menu",
      "Business cards linking to a portfolio or WhatsApp number",
      "WiFi QR codes for guests in shops, cafés and offices",
      "Posters, packaging and flyers that link to a product page",
    ],
    faqs: [
      {
        question: "How do I create a QR code for a website link?",
        answer:
          "Paste your URL into the QR code generator above, adjust the style if you like, and download the image. Anyone who scans it will open your link.",
      },
      {
        question: "Can I make a WiFi QR code?",
        answer:
          "Yes. Enter your network name and password and the generator creates a WiFi QR code that phones can scan to join the network automatically.",
      },
      {
        question: "Do QR codes created here expire?",
        answer:
          "No. The QR code contains your link or text directly, so it keeps working as long as the destination does.",
      },
      {
        question: "What size should I download for printing?",
        answer:
          "Choose a larger size for posters and packaging so the code stays sharp in print; smaller sizes are fine for screens and cards.",
      },
    ],
  },
  "password-generator": {
    seoTitle: "Password Generator — Create Strong Random Passwords",
    seoDescription:
      "Password generator for strong, random, secure passwords with a strength meter. Passwords are generated locally in your browser and never sent anywhere.",
    heading: "Password Generator — Create Strong, Random, Secure Passwords",
    intro: [
      "This password generator creates strong random passwords that are practically impossible to guess or crack. Choose the length and character types, check the strength meter, and copy a password that no dictionary attack will find.",
      "Reused and predictable passwords are the number one cause of hacked accounts. A unique, randomly generated password for every account — ideally stored in a password manager — is the single most effective step you can take to protect your email, banking and social accounts.",
    ],
    howTo: [
      "Set the password length — 16 characters or more is recommended.",
      "Choose which character types to include: letters, numbers and symbols.",
      "Generate, check the strength meter, and copy your new password.",
    ],
    useCases: [
      "Creating unique passwords for email, banking and social accounts",
      "Generating a strong WiFi password for home or office routers",
      "Making temporary credentials for team members or clients",
      "Replacing weak, reused passwords with secure ones",
    ],
    faqs: [
      {
        question: "What makes a password strong?",
        answer:
          "Length and randomness. A password of 16 or more random characters mixing letters, numbers and symbols takes an impractical amount of time to crack by brute force.",
      },
      {
        question: "Are passwords generated here sent to a server?",
        answer:
          "No. Passwords are generated locally in your browser using cryptographic randomness and are never transmitted or stored.",
      },
      {
        question: "How long should my password be?",
        answer:
          "At least 12 characters for everyday accounts and 16 or more for email, banking and other critical accounts.",
      },
      {
        question: "Can I generate a WiFi password with this tool?",
        answer:
          "Yes. Generate a long random password and set it as your router's WiFi password for a network that is very hard to break into.",
      },
    ],
  },
  "image-compressor": {
    seoTitle: "Image Compressor Online — Reduce Image Size in KB",
    seoDescription:
      "Image compressor to reduce JPG and PNG file size online. Compress photos to smaller KB sizes for uploads, forms and websites with a quality slider.",
    heading: "Image Compressor Online — Reduce Image Size Without Losing Quality",
    intro: [
      "This image compressor reduces the file size of JPG and PNG photos so they upload faster and fit strict size limits. Use the quality slider and maximum-dimension control to shrink an image by up to 90% while keeping it looking sharp.",
      "Many application portals reject photos over 100 KB or 200 KB, and heavy images slow websites down. Compressing an image to the right KB size before uploading saves failed submissions, bandwidth and page-load time — without visibly changing the picture.",
    ],
    howTo: [
      "Add the JPG or PNG image you want to compress.",
      "Adjust the quality slider and maximum dimensions to hit your target size.",
      "Download the compressed image and check the new file size.",
    ],
    useCases: [
      "Reducing passport-size photos to under 100 KB for online forms",
      "Compressing website images for faster page loading",
      "Shrinking photos before emailing or messaging them",
      "Fitting product images into marketplace upload limits",
    ],
    faqs: [
      {
        question: "How do I reduce image size to 100 KB or less?",
        answer:
          "Add your image above and lower the quality slider (and dimensions if needed) until the preview size is under your limit, then download the compressed file.",
      },
      {
        question: "Will compressing reduce my photo quality?",
        answer:
          "Smart compression removes data the eye barely notices. At moderate settings the compressed image looks nearly identical at a fraction of the original size.",
      },
      {
        question: "Which formats can I compress?",
        answer:
          "JPG and PNG images are supported, which covers photos, screenshots and most graphics.",
      },
      {
        question: "Are my photos uploaded to a server?",
        answer:
          "No. Compression runs in your browser, so your images stay on your device.",
      },
    ],
  },
  "image-converter": {
    seoTitle: "Image Converter Online — WebP to PNG, PNG to JPG",
    seoDescription:
      "Image converter to convert WebP to PNG, PNG to JPG, JPG to PNG and more online, directly in your browser with no uploads.",
    heading: "Image Converter Online — Convert WebP, PNG and JPG Formats",
    intro: [
      "This image converter changes photos between WebP, PNG and JPG formats in seconds. Convert WebP to PNG for editing, PNG to JPG for smaller uploads, or JPG to PNG when you need a lossless copy — all in your browser.",
      "Format problems are everywhere: a downloaded WebP that will not open in old software, a PNG too heavy for a form, a JPG that needs transparency. Converting to the right format fixes compatibility instantly without installing any software.",
    ],
    howTo: [
      "Add the image you want to convert.",
      "Choose the output format: PNG, JPG or WebP.",
      "Download the converted image.",
    ],
    useCases: [
      "Converting WebP downloads to PNG or JPG for wider compatibility",
      "Turning PNG screenshots into smaller JPG files for sharing",
      "Preparing images in the exact format a portal or client requires",
      "Converting product photos to WebP for faster websites",
    ],
    faqs: [
      {
        question: "How do I convert WebP to PNG?",
        answer:
          "Add your WebP image above, select PNG as the output format, and download. The converted PNG works in virtually every app and website.",
      },
      {
        question: "What is the difference between JPG and PNG?",
        answer:
          "JPG is smaller and ideal for photos; PNG is lossless and supports transparency, making it better for logos, screenshots and graphics.",
      },
      {
        question: "Can I convert PNG to JPG to reduce file size?",
        answer:
          "Yes. Converting a photographic PNG to JPG usually reduces the file size dramatically with minimal visible difference.",
      },
      {
        question: "Are images uploaded during conversion?",
        answer:
          "No. Conversion happens in your browser, so your files never leave your device.",
      },
    ],
  },
  "background-studio": {
    seoTitle: "Background Remover & Changer — Change Photo Background Online",
    seoDescription:
      "Remove and change photo backgrounds online: AI background remover with solid colors, gradients, blur, studio scenes and drop shadows, in HD.",
    heading: "Background Remover and Photo Background Changer Online",
    intro: [
      "Background Studio removes the background from your photo with AI, then lets you restyle it: clean solid colors for ID and product shots, gradients, a blurred background for portraits, custom photos, or studio scenes. Add drop shadows, tune brightness and contrast, and download in HD.",
      "A clean background makes product listings, profile photos and CV pictures look professional. Instead of booking a studio, you can change a photo background in a minute — white for marketplaces, brand colors for social media, or a soft blur that keeps the focus on you.",
    ],
    howTo: [
      "Upload a photo and let the AI remove its background.",
      "Pick a new background: solid color, gradient, blur, scene or your own image.",
      "Adjust shadow, brightness and contrast, then download in HD.",
    ],
    useCases: [
      "White-background product photos for online stores and marketplaces",
      "Professional profile and CV photos with a clean backdrop",
      "Passport and ID-style photos with a plain background",
      "Social media portraits with blurred or branded backgrounds",
    ],
    faqs: [
      {
        question: "How do I change the background of a photo online?",
        answer:
          "Upload your photo above. The AI removes the original background, then you choose a color, gradient, blur or scene and download the finished image.",
      },
      {
        question: "Can I make the background white for product photos?",
        answer:
          "Yes. Choose a white solid background and add a soft drop shadow for clean, marketplace-ready product images.",
      },
      {
        question: "Can I blur the background like portrait mode?",
        answer:
          "Yes. The blurred-background style recreates the portrait-mode look, keeping you sharp while the background melts away.",
      },
      {
        question: "Are my photos uploaded to a server?",
        answer:
          "No. Background removal and editing run on your device, so your images stay private.",
      },
    ],
  },
  "word-counter": {
    seoTitle: "Word Counter Online — Count Words and Characters",
    seoDescription:
      "Word counter to count words, characters, sentences and paragraphs live, with reading time and a Flesch readability score as you type.",
    heading: "Word Counter Online — Count Words, Characters and Reading Time",
    intro: [
      "This word counter counts words, characters, sentences and paragraphs live as you type or paste. It also estimates reading and speaking time, scores readability with the Flesch Reading Ease formula, and lists your most frequent words.",
      "Writers, students and marketers all work to limits: essay word counts, meta descriptions, social captions, ad copy. A live word count with readability feedback helps you hit the limit and keep the text easy to read at the same time.",
    ],
    howTo: [
      "Paste or type your text into the editor.",
      "Watch word, character, sentence and paragraph counts update live.",
      "Check reading time and the readability score, then adjust your text.",
    ],
    useCases: [
      "Checking essay, assignment and article word counts",
      "Keeping meta descriptions and titles within character limits",
      "Estimating speech or presentation length from a script",
      "Improving readability of blog posts and product copy",
    ],
    faqs: [
      {
        question: "How do I count the words in my text?",
        answer:
          "Paste your text into the word counter above and the total word count appears instantly, updating as you edit.",
      },
      {
        question: "Does it count characters with and without spaces?",
        answer:
          "Yes. Character counts are shown both ways, which is what most platforms and forms require.",
      },
      {
        question: "What is a good Flesch Reading Ease score?",
        answer:
          "Scores of 60–70 are easily understood by most readers. Higher is simpler; below 30 is academic or technical writing.",
      },
      {
        question: "How is reading time calculated?",
        answer:
          "Reading time assumes roughly 200–250 words per minute for silent reading, and speaking time assumes about 130 words per minute.",
      },
    ],
  },
  "currency-converter": {
    seoTitle: "Currency Converter — USD to PKR and Live Exchange Rates",
    seoDescription:
      "Currency converter with live exchange rates for USD to PKR, PKR to USD, EUR, GBP, AED, USDT and more, refreshed throughout the day.",
    heading: "Currency Converter — USD to PKR, Dollar Rate and Live Exchange Rates",
    intro: [
      "This currency converter converts between 15 currencies using live mid-market exchange rates, refreshed automatically through the day. Convert USD to PKR, check today's dollar rate, or work out EUR, GBP, AED and USDT values in seconds.",
      "Exchange rates move constantly, and the rate you see at a money changer includes their margin. Checking the live mid-market rate first tells you what your dollars, dirhams or euros are really worth before you convert, invoice a client, or price a product.",
    ],
    howTo: [
      "Enter the amount you want to convert.",
      "Choose the currency you have and the currency you want.",
      "Read the converted amount at the current live rate.",
    ],
    useCases: [
      "Checking the USD to PKR dollar rate before exchanging money",
      "Pricing freelance work for international clients",
      "Converting remittances from AED, SAR or GBP into rupees",
      "Working out USDT and crypto values in local currency",
    ],
    faqs: [
      {
        question: "What is the USD to PKR rate today?",
        answer:
          "Enter 1 USD above with PKR selected and the converter shows today's live mid-market dollar rate, refreshed automatically through the day.",
      },
      {
        question: "Which currencies are supported?",
        answer:
          "Fifteen major currencies including USD, PKR, EUR, GBP, AED, SAR and USDT, with conversion in both directions.",
      },
      {
        question: "Why is the money changer rate different?",
        answer:
          "This converter shows the mid-market rate. Money changers and banks add a margin, so the cash rate you receive is usually slightly lower.",
      },
      {
        question: "Can I convert PKR to USD?",
        answer:
          "Yes. Swap the currencies to convert rupees into dollars or any other supported currency at the live rate.",
      },
    ],
  },
  "unit-converter": {
    seoTitle: "Unit Converter Online — Length, Weight and Temperature",
    seoDescription:
      "Unit converter for length, weight, temperature, volume and more: kg to lbs, cm to inches, Celsius to Fahrenheit with a full equivalents table.",
    heading: "Unit Converter Online — Convert Length, Weight, Temperature and Volume",
    intro: [
      "This unit converter handles everyday measurement conversions across six categories: length, weight, temperature, volume and more. Convert kg to lbs, cm to inches, Celsius to Fahrenheit or miles to km instantly, with a full table of equivalents for reference.",
      "Recipes, shipping, fitness, engineering and travel all mix metric and imperial units. A reliable unit converter removes guesswork — no more multiplying by the wrong factor or rounding a conversion that needed to be exact.",
    ],
    howTo: [
      "Pick a category such as length, weight or temperature.",
      "Enter your value and choose the from and to units.",
      "Read the converted result and the equivalents table.",
    ],
    useCases: [
      "Converting kg to lbs for shipping and fitness tracking",
      "Changing cm to inches for clothing and screen sizes",
      "Converting Celsius to Fahrenheit for recipes and weather",
      "Working out miles to km on road trips",
    ],
    faqs: [
      {
        question: "How do I convert kg to lbs?",
        answer:
          "Select the weight category, enter your kilograms, and choose pounds as the target unit. One kilogram is about 2.205 pounds.",
      },
      {
        question: "How many cm are in an inch?",
        answer:
          "One inch equals exactly 2.54 centimetres. Enter your value above for an instant, precise conversion either way.",
      },
      {
        question: "Can it convert Celsius to Fahrenheit?",
        answer:
          "Yes. Choose temperature, enter your Celsius value, and read the Fahrenheit equivalent using the exact formula.",
      },
      {
        question: "Which unit categories are included?",
        answer:
          "Length, weight, temperature, volume and other everyday categories, each with a table showing your value in every related unit.",
      },
    ],
  },
  "bmi-calorie-calculator": {
    seoTitle: "BMI Calculator — Body Mass Index and Calorie Calculator",
    seoDescription:
      "BMI calculator to check your Body Mass Index and healthy weight range, plus a calorie calculator for daily BMR and TDEE targets.",
    heading: "BMI Calculator and Calorie Calculator — Check Your Healthy Weight",
    intro: [
      "This BMI calculator works out your Body Mass Index from your height and weight and shows where you fall in the healthy-weight range. The built-in calorie calculator adds your BMR and TDEE — the calories you burn at rest and in total each day — with targets for losing, maintaining or gaining weight.",
      "Knowing your BMI and daily calorie needs turns vague fitness goals into numbers you can plan meals and training around. It is a starting point used by doctors, trainers and dietitians worldwide, best combined with how you actually feel and perform.",
    ],
    howTo: [
      "Enter your height, weight, age and activity level.",
      "Read your BMI score and healthy weight range.",
      "Use the calorie targets to plan eating for your goal.",
    ],
    useCases: [
      "Checking whether your weight is in the healthy BMI range",
      "Setting daily calorie targets for weight loss or muscle gain",
      "Planning a diet with BMR and TDEE numbers",
      "Tracking progress as your weight changes over time",
    ],
    faqs: [
      {
        question: "How is BMI calculated?",
        answer:
          "BMI is your weight in kilograms divided by your height in metres squared. The calculator does this instantly and shows your category.",
      },
      {
        question: "What is a healthy BMI range?",
        answer:
          "A BMI between 18.5 and 24.9 is generally considered healthy for adults, though athletes with high muscle mass can read higher.",
      },
      {
        question: "How many calories should I eat per day?",
        answer:
          "It depends on your BMR, activity level and goal. Enter your details above to get maintenance calories plus targets for losing or gaining weight.",
      },
      {
        question: "What is the difference between BMR and TDEE?",
        answer:
          "BMR is the calories your body burns at complete rest. TDEE adds your daily activity, giving your true total daily energy expenditure.",
      },
    ],
  },
  "ai-prompt-studio": {
    seoTitle: "AI Prompt Generator — Prompt Builder for ChatGPT and Midjourney",
    seoDescription: "AI prompt generator and prompt builder for ChatGPT, Midjourney, Flux and Claude with preset styles, negative prompts and one-click copy.",
    heading: "AI Prompt Generator — Build Better Prompts for ChatGPT, Midjourney and Flux",
    intro: [
      "This AI prompt generator helps you build structured, effective prompts for ChatGPT, Midjourney, Flux, Claude and other AI models. Combine subject, style, lighting and detail presets, add negative prompts, and use {variable} placeholders to reuse winning prompt templates.",
      "The quality of AI output depends on the quality of the prompt. A prompt builder turns vague one-line requests into detailed instructions that produce sharper images, better writing and more useful answers on the first try.",
    ],
    howTo: ["Describe your subject and goal.", "Add style, mood and detail presets, plus anything to avoid.", "Copy the finished prompt into your AI tool."],
    useCases: ["Midjourney and Flux image prompts with consistent style", "ChatGPT prompts for writing, marketing and coding", "Reusable prompt templates with variables", "Negative prompts to avoid common AI mistakes"],
    faqs: [
      { question: "What is a prompt generator?", answer: "A prompt generator helps you assemble detailed instructions for AI tools from building blocks like subject, style and constraints, so the AI understands exactly what you want." },
      { question: "Which AI tools do these prompts work with?", answer: "Prompts can be tailored for Midjourney, ChatGPT, Flux, Claude, DALL·E and similar text and image models." },
      { question: "What is a negative prompt?", answer: "A negative prompt tells an image model what to avoid — for example blurry, deformed hands or watermark — improving the final result." },
      { question: "Can I reuse my prompts?", answer: "Yes. Use {variable} placeholders to turn a good prompt into a template, and your history is kept for quick reuse." },
    ],
  },
  "svg-cleaner": {
    seoTitle: "SVG Cleaner — Optimize and Minify SVG Files Online",
    seoDescription: "SVG cleaner and optimizer to remove metadata, comments and editor bloat from SVG files, reducing size with identical visuals.",
    heading: "SVG Cleaner and Optimizer — Minify SVG Files Online",
    intro: [
      "This SVG cleaner strips comments, metadata, editor namespaces and scripts from SVG markup, producing a smaller file that renders identically. It is a quick SVG optimizer and minifier for designers and developers preparing icons and logos for the web.",
      "Design tools export SVGs full of invisible bloat. Cleaning that markup speeds up page loads, keeps codebases tidy, and removes editor fingerprints and stray scripts before you ship.",
    ],
    howTo: ["Paste or upload your SVG markup.", "Review the cleaned output and size savings.", "Copy or download the optimized SVG."],
    useCases: ["Optimizing icon and logo SVGs for websites", "Cleaning Illustrator or Figma exports before handoff", "Removing metadata and scripts from shared SVGs", "Reducing page weight for faster loading"],
    faqs: [
      { question: "What does an SVG optimizer remove?", answer: "Comments, metadata, editor namespaces, unused definitions and scripts — everything that adds bytes without changing how the SVG looks." },
      { question: "Will cleaning change how my SVG looks?", answer: "No. The visual result stays the same; only invisible markup is removed." },
      { question: "Why are exported SVGs so large?", answer: "Design editors embed layers of metadata and redundant attributes. A cleaner removes that bloat, often cutting size significantly." },
      { question: "Is my SVG uploaded?", answer: "No. Cleaning runs in your browser." },
    ],
  },
  "fancy-text": {
    seoTitle: "Fancy Text Generator — Stylish Unicode Fonts to Copy",
    seoDescription: "Fancy text generator with 50+ stylish Unicode font styles for Instagram bios, captions and posts. Live preview and one-click copy.",
    heading: "Fancy Text Generator — Stylish Fonts and Cool Text to Copy",
    intro: [
      "This fancy text generator turns plain text into 50+ stylish Unicode font styles you can copy anywhere — Instagram and TikTok bios, captions, usernames and posts. Type once, preview every style live, and copy the one that fits your vibe.",
      "These are not installed fonts but Unicode characters, which is why fancy text works inside apps that do not allow font changes. Bold, script, circled, aesthetic and decorative styles help a profile stand out in a crowded feed.",
    ],
    howTo: ["Type your text.", "Browse the live style previews.", "Copy your favourite style and paste it anywhere."],
    useCases: ["Instagram and TikTok bio fonts", "Stylish captions and comments", "Aesthetic usernames and display names", "Decorative text for posters and stories"],
    faqs: [
      { question: "How do fancy text fonts work?", answer: "They use Unicode characters that look like styled letters, so they can be pasted into bios and captions without installing a font." },
      { question: "Where can I use stylish text?", answer: "Instagram, TikTok, WhatsApp, YouTube, X and most apps that accept Unicode text." },
      { question: "Will everyone see the fancy font?", answer: "Most modern phones and browsers render these characters; a few very old devices may show boxes for rare styles." },
      { question: "How many styles are included?", answer: "Over 50 styles, from bold and script to circled, squared and aesthetic variants." },
    ],
  },
  "bio-generator": {
    seoTitle: "Bio Generator — Instagram and TikTok Bio Ideas",
    seoDescription: "Bio generator for Instagram and TikTok: niche-aware bio ideas with emoji, call-to-action and clean line-break formatting.",
    heading: "Bio Generator — Instagram Bio and TikTok Bio Ideas That Convert",
    intro: [
      "This bio generator creates polished Instagram and TikTok bios matched to your niche, with emoji, a clear call-to-action and formatting that reads well on a profile. Pick a style, personalize the details, and copy it straight into your account.",
      "Your bio is the first thing a visitor reads and often decides whether they follow. A strong bio says who you are, what you post, and what to do next — in the few lines the platform allows.",
    ],
    howTo: ["Choose your niche and tone.", "Generate bio options and pick a favourite.", "Edit the details, then copy into your profile."],
    useCases: ["New Instagram or TikTok profiles", "Business and creator bios with a call-to-action", "Refreshing a stale profile description", "Bio ideas for fitness, fashion, tech and more niches"],
    faqs: [
      { question: "What makes a good Instagram bio?", answer: "Clarity: who you are, what you offer, and one call-to-action, formatted in short lines that are easy to scan." },
      { question: "Can I generate a TikTok bio too?", answer: "Yes. Bios are formatted to work on both Instagram and TikTok profiles." },
      { question: "Should a bio include emoji?", answer: "A few well-placed emoji improve scannability and personality, but the words should still carry the meaning." },
      { question: "Can I edit the generated bio?", answer: "Yes. Treat the result as a strong draft and personalize names, links and offers before posting." },
    ],
  },
  "hashtag-finder": {
    seoTitle: "Hashtag Generator — Best Hashtags for Instagram and TikTok",
    seoDescription: "Hashtag generator and finder with curated high-reach hashtag packs for Instagram, TikTok and Reels across every niche.",
    heading: "Hashtag Generator — Find the Best Hashtags for Instagram and TikTok",
    intro: [
      "This hashtag finder gives you curated hashtag packs for your niche, balanced across high, medium and low competition so your posts can actually be discovered. Copy a ready-made set for Instagram, TikTok or Reels in one tap.",
      "Hashtags still help platforms categorize content and surface it to interested viewers. Mixing a few large tags with specific niche tags gives a post both reach and a realistic chance to rank in smaller feeds.",
    ],
    howTo: ["Choose your niche or topic.", "Browse the balanced hashtag pack.", "Copy the set into your caption."],
    useCases: ["Instagram posts and Reels discovery", "TikTok videos targeting a niche audience", "Small business and creator growth", "Campaign and event hashtag sets"],
    faqs: [
      { question: "How many hashtags should I use on Instagram?", answer: "A focused set of relevant hashtags works better than stuffing. Use a balanced mix matched to your niche and content." },
      { question: "Do hashtags still work on TikTok?", answer: "Yes. Hashtags help TikTok understand your topic and show the video to viewers interested in that niche." },
      { question: "What is a low-competition hashtag?", answer: "A specific tag with fewer posts, where your content has a better chance to be seen and rank near the top." },
      { question: "Should I use the same hashtags on every post?", answer: "Rotate and tailor sets to each post's topic; identical blocks on every post look spammy and perform worse." },
    ],
  },
  "ai-directory": {
    seoTitle: "AI Tools Directory — Discover the Best New AI Tools",
    seoDescription: "AI tools directory to discover newly launched and best AI tools by category, with community votes and honest rankings.",
    heading: "AI Tools Directory — Discover New and Best AI Tools",
    intro: [
      "This AI tools directory collects newly launched AI tools across categories — writing, image, video, audio, productivity and more — with community votes and honest rankings so the genuinely useful ones rise to the top.",
      "New AI apps launch every day and most lists are ads in disguise. A voted directory with categories and tags helps you find the right tool for a job, compare alternatives, and skip the hype.",
    ],
    howTo: ["Browse by category or search for a task.", "Compare tools by votes, tags and description.", "Open the tool that fits your workflow."],
    useCases: ["Finding AI tools for writing, design or video work", "Comparing ChatGPT alternatives", "Discovering newly launched AI apps early", "Building a personal AI toolkit by category"],
    faqs: [
      { question: "How are AI tools ranked here?", answer: "Rankings reflect community votes, so tools people actually find useful rise above the rest." },
      { question: "Which categories are covered?", answer: "Writing, image generation, video, audio, productivity, marketing, coding and more." },
      { question: "How do I find an AI tool for a specific task?", answer: "Search by the task or browse the matching category, then compare the top-voted options." },
      { question: "Are new AI tools added regularly?", answer: "Yes. The directory tracks new launches so recent tools appear alongside established ones." },
    ],
  },
  "ai-voiceover": {
    seoTitle: "AI Voice Generator — Text to Speech and Voice Cloning",
    seoDescription: "AI voice generator and voice cloner: turn text into natural voiceovers with studio voices or clone your own voice from a short sample.",
    heading: "AI Voice Generator — Text to Speech Voiceovers and Voice Cloning",
    intro: [
      "AI Voice Studio turns written scripts into natural spoken voiceovers. Pick a ready studio voice or clone your own voice from a short sample, then download a real MP3 ready for videos, reels, ads and narration.",
      "Creators publish faster when voiceover stops being the bottleneck. Text to speech with a consistent, natural voice keeps a channel sounding professional even when recording conditions or time are against you.",
    ],
    howTo: ["Write or paste your script.", "Choose a studio voice or your cloned voice.", "Generate and download the MP3 voiceover."],
    useCases: ["YouTube and TikTok narration", "Product ads and explainer videos", "Audiobook and story narration", "Consistent voiceovers across a whole channel"],
    faqs: [
      { question: "How does AI voice cloning work?", answer: "You provide a short voice sample and the system learns its tone and character, then speaks new scripts in that voice." },
      { question: "Can I use text to speech without cloning?", answer: "Yes. Ready-made studio voices in different accents and genders are available for instant voiceovers." },
      { question: "What format is the voiceover download?", answer: "Voiceovers download as MP3 files that drop straight into any video editor." },
      { question: "How long a script can I convert?", answer: "Scripts of typical video length are supported; longer narration can be generated in parts." },
    ],
  },
  "watermark-remover": {
    seoTitle: "Watermark Remover Online — Remove Watermark from Photo and Video",
    seoDescription: "Watermark remover to erase watermarks, logos and text from photos and videos with AI inpainting, including Gemini watermark detection.",
    heading: "Watermark Remover Online — Erase Watermarks from Photos and Videos",
    intro: [
      "This watermark remover erases watermarks, logos and text marks from images and videos using smart AI inpainting. Paint over the mark and the tool rebuilds the background underneath; corner watermarks such as Gemini AI marks can be auto-detected.",
      "Watermarks appear on stock previews, AI-generated images and reposted clips. Removing a mark from your own content restores a clean image for presentations, listings and social posts. Only remove watermarks from content you own or have rights to use.",
    ],
    howTo: ["Upload the photo or video with the watermark.", "Paint over the mark, or use auto-detection for corner marks.", "Download the cleaned image or video."],
    useCases: ["Cleaning AI-generated images for projects", "Removing logos and text from your own photos", "Restoring product images for listings", "Tidying video clips before editing"],
    faqs: [
      { question: "How do I remove a watermark from a photo?", answer: "Upload the photo, paint over the watermark area, and the AI inpainting rebuilds the background. Download the cleaned image." },
      { question: "Can it remove watermarks from videos?", answer: "Yes. The remover works on videos as well as images, processing the marked area across frames." },
      { question: "Does it detect Gemini watermarks?", answer: "Corner watermarks like the Gemini AI mark can be auto-detected, so you may not need to paint manually." },
      { question: "Are files uploaded to a server?", answer: "No. Processing runs in your browser, so your media stays on your device." },
    ],
  },
  "json-formatter": {
    seoTitle: "JSON Formatter Online — Format, Validate and Minify JSON",
    seoDescription: "JSON formatter to pretty-print, validate, minify and sort JSON online with clear error messages, file upload and download.",
    heading: "JSON Formatter Online — Format, Validate and Beautify JSON",
    intro: [
      "This JSON formatter pretty-prints messy JSON into clean, indented code, validates it with a clear error message when something is wrong, minifies it for production, and can sort keys A–Z at every level.",
      "APIs return compressed JSON that is painful to read, and one missing comma breaks everything. A formatter and validator together turn debugging data into a ten-second job, whether you paste text or upload a .json file.",
    ],
    howTo: ["Paste JSON or upload a .json file.", "Choose format, minify, sort keys or validate.", "Copy the result or download it as a file."],
    useCases: ["Debugging API responses", "Validating config files before deployment", "Minifying JSON for production payloads", "Sorting keys for clean diffs and reviews"],
    faqs: [
      { question: "How do I format JSON online?", answer: "Paste your JSON above and it is pretty-printed with proper indentation instantly, ready to copy or download." },
      { question: "What happens if my JSON is invalid?", answer: "The validator reports a clear error so you can find the missing comma, bracket or quote quickly." },
      { question: "Can I minify JSON here?", answer: "Yes. Minify removes whitespace to produce the smallest valid JSON for production use." },
      { question: "Is my JSON data uploaded?", answer: "No. Formatting and validation run in your browser, so your data stays private." },
    ],
  },
  "csv-to-json": {
    seoTitle: "CSV to JSON Converter Online — Convert CSV Files to JSON",
    seoDescription: "CSV to JSON converter: turn spreadsheet CSV exports into clean JSON arrays with delimiter options, header toggle and type detection.",
    heading: "CSV to JSON Converter Online — Turn Spreadsheets into JSON",
    intro: [
      "This CSV to JSON converter transforms spreadsheet exports into a clean JSON array. Quoted commas, escaped quotes and multi-line fields are handled correctly, with delimiter choice, a header-row toggle and automatic number and boolean detection.",
      "Developers constantly receive data as CSV from Excel, Google Sheets and business systems, while apps speak JSON. Converting accurately — without breaking on commas inside text — saves writing throwaway scripts for every dataset.",
    ],
    howTo: ["Paste CSV data or upload a .csv file.", "Set the delimiter and header options.", "Copy the JSON or download it as a .json file."],
    useCases: ["Importing spreadsheet data into web apps", "Converting product catalogues to JSON", "Preparing seed data for databases and APIs", "Turning Excel exports into developer-friendly JSON"],
    faqs: [
      { question: "How do I convert CSV to JSON?", answer: "Paste your CSV or upload the file above and the JSON array is generated instantly, ready to copy or download." },
      { question: "Does it handle commas inside quoted text?", answer: "Yes. Quoted fields containing commas, escaped quotes and line breaks are parsed correctly." },
      { question: "Can it detect numbers and booleans?", answer: "Yes. Values that look like numbers or true/false can be converted to real JSON types instead of strings." },
      { question: "Is my CSV data uploaded?", answer: "No. Conversion runs in your browser, so your data never leaves your device." },
    ],
  },
  "video-shorts-studio": {
    seoTitle: "Video to Shorts Converter — Horizontal to Vertical Video Maker",
    seoDescription: "Turn horizontal videos into vertical shorts for TikTok, Reels and YouTube Shorts with 9:16 framing, blurred backgrounds and karaoke captions.",
    heading: "Video Shorts Maker — Convert Horizontal Video to Vertical 9:16",
    intro: [
      "Video Shorts Studio turns horizontal videos into vertical shorts for TikTok, Instagram Reels and YouTube Shorts. Pick 9:16, 1:1 or 4:5, drag the preview to frame the speaker, choose a blurred, solid or black background, and add karaoke captions that light up word by word.",
      "Most footage is shot wide, but audiences scroll vertical. Reframing with a blurred background and animated captions is the proven format for repurposing podcasts, streams and tutorials into clips that hold attention on a phone.",
    ],
    howTo: ["Upload a horizontal video.", "Frame the subject, pick a ratio and background, add captions.", "Trim and export the vertical short with audio."],
    useCases: ["Repurposing YouTube videos into Shorts", "Podcast and stream clips for TikTok", "Vertical product and testimonial videos", "Captioned clips for Reels and Shorts feeds"],
    faqs: [
      { question: "How do I convert a horizontal video to vertical?", answer: "Upload the video, choose 9:16, frame the subject in the preview, and export. A blurred background fills the sides elegantly." },
      { question: "Can I add captions to my short?", answer: "Yes. Karaoke-style captions highlight each word as it is spoken, the style that performs well on TikTok and Reels." },
      { question: "Which ratios are supported?", answer: "9:16 for Shorts, TikTok and Reels, plus 1:1 and 4:5 for feeds." },
      { question: "Is my video uploaded to a server?", answer: "No. Editing and export run in your browser, so your footage stays on your device." },
    ],
  },
  "text-diff-checker": {
    seoTitle: "Text Diff Checker Online — Compare Two Texts",
    seoDescription: "Text diff checker to compare two texts side by side: added and removed lines highlighted, changed words marked, similarity score included.",
    heading: "Text Diff Checker Online — Compare Two Texts and Spot Every Change",
    intro: [
      "This text diff checker compares two versions of any text and shows exactly what changed: added lines in green, removed lines in red, and the changed words highlighted inside each line, with line counts and a similarity score.",
      "Contracts, essays, code snippets and product copy all go through revisions. A visual diff finds every edit in seconds — including the subtle word swap that reading both versions side by side would miss.",
    ],
    howTo: ["Paste the original text on one side.", "Paste the revised text on the other.", "Review highlighted additions, removals and the similarity score."],
    useCases: ["Reviewing contract and document revisions", "Checking essay edits and proofreading changes", "Comparing code or config versions", "Verifying copy changes before publishing"],
    faqs: [
      { question: "How do I compare two texts online?", answer: "Paste both versions above and differences are highlighted instantly, line by line and word by word." },
      { question: "What does the similarity score mean?", answer: "It estimates how alike the two texts are overall, helping you judge whether a revision was light or a major rewrite." },
      { question: "Can I download the diff?", answer: "Yes. The comparison can be copied or downloaded as a plain-text report." },
      { question: "Is my text uploaded?", answer: "No. Comparison runs in your browser, so sensitive documents stay private." },
    ],
  },
  "regex-tester": {
    seoTitle: "Regex Tester Online — Test Regular Expressions Live",
    seoDescription: "Regex tester to test regular expressions live with match highlighting, capture groups, flags and replace preview, plus common patterns.",
    heading: "Regex Tester Online — Test and Debug Regular Expressions Live",
    intro: [
      "This regex tester lets you write a regular expression and test it against your text with live match highlighting, capture-group details and a find-and-replace preview. Flags, an error readout and ten common patterns — email, URL, phone, date, IPv4, hex color and more — are built in.",
      "Regular expressions are powerful and unforgiving: one misplaced character silently matches the wrong thing. Testing live against real sample text, seeing groups, and previewing replacements is how developers ship patterns with confidence.",
    ],
    howTo: ["Enter your regular expression and flags.", "Paste sample text to test against.", "Inspect matches and groups, then preview replacements."],
    useCases: ["Validating emails, URLs and phone numbers", "Extracting data with capture groups", "Building find-and-replace rules", "Learning regex with live feedback"],
    faqs: [
      { question: "How do I test a regex online?", answer: "Type your pattern and sample text above; matches highlight live as you edit, with group details shown below." },
      { question: "Which regex flavour is used?", answer: "JavaScript regular expressions, including flags such as global, case-insensitive and multiline." },
      { question: "Are common patterns included?", answer: "Yes — email, URL, phone, date, IPv4, hex color and other everyday patterns are ready to insert and adapt." },
      { question: "Is my text uploaded?", answer: "No. Testing runs in your browser." },
    ],
  },
  "unix-timestamp-converter": {
    seoTitle: "Unix Timestamp Converter — Timestamp to Date and Epoch Time",
    seoDescription: "Unix timestamp converter to convert epoch timestamps to readable dates and dates back to timestamps, with UTC, ISO 8601 and live clock.",
    heading: "Unix Timestamp Converter — Convert Epoch Time to Date and Back",
    intro: [
      "This Unix timestamp converter turns epoch timestamps into readable dates and times — local time, UTC, ISO 8601 and a relative label like \"3 hours ago\" — or converts a chosen date back into a timestamp in seconds and milliseconds. Seconds and milliseconds are detected automatically.",
      "Logs, APIs and databases store time as Unix timestamps, which humans cannot read at a glance. Converting both ways, with a live ticking clock for the current epoch time, is an everyday developer and debugging essential.",
    ],
    howTo: ["Paste a Unix timestamp in seconds or milliseconds.", "Read the date in local time, UTC and ISO formats.", "Or pick a date to get its timestamp instantly."],
    useCases: ["Reading timestamps in logs and API responses", "Debugging date and timezone issues", "Generating timestamps for queries and tests", "Checking the current epoch time live"],
    faqs: [
      { question: "How do I convert a Unix timestamp to a date?", answer: "Paste the timestamp above and it is converted to local time, UTC and ISO 8601, with a relative label." },
      { question: "Does it support milliseconds?", answer: "Yes. Seconds and milliseconds are detected automatically based on the value's length." },
      { question: "What is the current Unix timestamp?", answer: "The live clock at the top of the tool shows the current epoch time ticking in real time." },
      { question: "Can I convert a date to a timestamp?", answer: "Yes. Pick any date and time to get its Unix timestamp in both seconds and milliseconds." },
    ],
  },
  "ebook-maker": {
    seoTitle: "Ebook Maker Online — Create EPUB and PDF Ebooks",
    seoDescription: "Ebook maker to create real EPUB 3 and PDF ebooks online with designer covers, chapters, text and picture blocks and professional themes.",
    heading: "Ebook Maker Online — Create EPUB and PDF Ebooks with Covers",
    intro: [
      "This ebook maker creates a real ebook online: add a title, author and designer cover, write chapters with text and picture blocks, pick a professional page theme, and download a genuine EPUB 3 file or a clean paginated PDF.",
      "Authors, teachers and marketers use ebooks as lead magnets, course material and self-published books. A proper EPUB reflows on e-readers and phones, while the PDF version is ready to share, print or sell as a download.",
    ],
    howTo: ["Add your title, author and cover design.", "Write chapters with text and picture blocks.", "Choose a theme and download EPUB or PDF."],
    useCases: ["Self-publishing a book for Kindle and e-readers", "Lead-magnet ebooks for marketing", "Course notes and study guides as ebooks", "Turning blog series into a downloadable book"],
    faqs: [
      { question: "How do I create an ebook online?", answer: "Add your title and cover, write chapters with text and images, pick a theme, and download a real EPUB or PDF file." },
      { question: "What is the difference between EPUB and PDF?", answer: "EPUB text reflows to fit e-readers and phones; PDF keeps a fixed page layout ideal for sharing and printing." },
      { question: "Can I add pictures to my ebook?", answer: "Yes. Chapters support picture blocks alongside text, and the cover can be designed in the tool." },
      { question: "Is my book uploaded to a server?", answer: "No. Your ebook is built in your browser and stays on your device." },
    ],
  },
  "youtube-money-calculator": {
    seoTitle: "YouTube Money Calculator — Estimate Earnings per 1000 Views",
    seoDescription: "YouTube money calculator to estimate earnings from views and RPM: monthly and yearly projections, low/mid/high RPM scenarios and currency conversion.",
    heading: "YouTube Money Calculator — How Much Does YouTube Pay per 1,000 Views?",
    intro: [
      "This YouTube money calculator estimates how much a channel can earn from its views. Enter your monthly views and your RPM — revenue per 1,000 views — and it instantly shows estimated earnings per day, per month and per year. For example, 100,000 views at a $2.50 RPM works out to about $250.",
      "RPM is the figure that matters because it is what the creator actually keeps after YouTube's share, unlike CPM, which is what advertisers pay. RPM varies enormously: a mostly South-Asian audience may see around $1, a mixed global audience $2–$4, and US or European finance and tech audiences $8 or more. Use the low, mid and high scenarios to plan with a range instead of a single guess.",
    ],
    howTo: ["Enter your monthly views (or the views you expect).", "Set your RPM with the slider, or tap a low, mid or high preset.", "Read estimated daily, monthly and yearly earnings, and compare RPM scenarios in the table."],
    useCases: ["Estimating income before starting a YouTube channel", "Comparing earnings across niches and audience countries", "Setting view targets for a monthly income goal", "Planning sponsorship rates against ad revenue"],
    faqs: [
      { question: "How much money do 100,000 YouTube views make?", answer: "It depends on RPM. At a $2.50 RPM, 100,000 views earn about $250. At $1 RPM it is $100, and at $8 RPM it is $800 — audience country and niche decide which end you are on." },
      { question: "What is RPM on YouTube?", answer: "RPM means revenue per mille: what a creator earns for every 1,000 views, after YouTube's share. It includes ad revenue and other monetization, and it is the right number for earnings estimates." },
      { question: "What is the difference between RPM and CPM?", answer: "CPM is what advertisers pay per 1,000 ad impressions. RPM is what the creator receives per 1,000 total views. RPM is always lower than CPM because not every view shows an ad and YouTube keeps a share." },
      { question: "Is this an official YouTube earnings forecast?", answer: "No. This is an independent estimate based on the views and RPM you enter. Actual earnings depend on audience location, content, season, ad demand and monetization status — check YouTube Analytics for your real RPM." },
    ],
  },
};
