
import type { ToolData } from './types';

export const TOOLS_DATA: ToolData = {
    "text": {
        title: "Text & Content Tools",
        icon: "fas fa-font",
        tools: [
            { id: "word-count", name: "Word Count Tool", icon: "fas fa-calculator" },
            { id: "character-counter", name: "Letter Counter", icon: "fas fa-text-width" },
            { id: "case-converter", name: "Case Converter", icon: "fas fa-exchange-alt" },
            { id: "lorem-ipsum", name: "Lorem Ipsum Generator", icon: "fas fa-paragraph" },
            { id: "text-to-handwriting", name: "Text to Handwriting Converter", icon: "fas fa-pencil-alt", isPlaceholder: false },
            { id: "bionic-reading-tool", name: "Bionic Reading Tool", icon: "fas fa-book-reader", isPlaceholder: false },
            { id: "remove-line-breaks", name: "Remove Line Breaks", icon: "fas fa-minus" },
            { id: "remove-duplicate-lines", name: "Remove Duplicate Lines", icon: "fas fa-clone" },
            { id: "find-replace-text", name: "Find and Replace Text", icon: "fas fa-search" },
            { id: "text-to-html", name: "Text to HTML Converter", icon: "fab fa-html5" },
            { id: "text-separator", name: "Text Separator", icon: "fas fa-cut" },
            { id: "reverse-text", name: "Reverse Text Generator", icon: "fas fa-retweet" },
            { id: "random-word", name: "Random Word Generator", icon: "fas fa-dice" },
            { id: "word-frequency", name: "Word Frequency Counter", icon: "fas fa-chart-bar" },
            { id: "palindrome-checker", name: "Palindrome Checker", icon: "fas fa-arrows-alt-h" },
            { id: "text-to-morse", name: "Text to Morse Code", icon: "fas fa-ellipsis-h", isPlaceholder: false },
            { id: "morse-to-text", name: "Morse Code to Text", icon: "fas fa-font", isPlaceholder: false },
            { id: "email-extractor", name: "Email Extractor", icon: "fas fa-envelope" },
            { id: "url-extractor", name: "URL Extractor", icon: "fas fa-link" },
            { id: "sort-list-numerical", name: "Sort List (Numerical)", icon: "fas fa-sort-numeric-down" },
            { id: "text-repeater", name: "Text Repeater", icon: "fas fa-redo" },
            { id: "remove-empty-lines", name: "Remove Empty Lines", icon: "fas fa-stream" },
            { id: "ai-caption-generator", name: "AI Caption Generator", icon: "fas fa-robot", isPlaceholder: false },
        ]
    },
    "image": {
        title: "Image & Design Tools",
        icon: "fas fa-image",
        tools: [
            { id: "image-resizer", name: "Image Resizer", icon: "fas fa-expand" },
            { id: "image-compressor", name: "Image Compressor", icon: "fas fa-compress" },
            { id: "png-to-jpg", name: "PNG to JPG Converter", icon: "fas fa-file-image" },
            { id: "jpg-to-png", name: "JPG to PNG Converter", icon: "fas fa-file-image" },
            { id: "favicon-generator", name: "Favicon Generator", icon: "fas fa-icons" },
            { id: "drawing-pad", name: "Simple Drawing Pad", icon: "fas fa-pencil-alt" },
            { id: "image-cropper", name: "Image Cropper", icon: "fas fa-crop-alt", isPlaceholder: false },
            { id: "image-filters", name: "Image Filters", icon: "fas fa-magic", isPlaceholder: false },
            { id: "image-average-color", name: "Image Average Color Finder", icon: "fas fa-tint", isPlaceholder: false },
            { id: "svg-to-png", name: "SVG to PNG Converter", icon: "fas fa-file-image", isPlaceholder: false },
            { id: "svg-blob-generator", name: "SVG Blob Generator", icon: "fas fa-shapes", isPlaceholder: false },
            { id: "face-censor", name: "Face Censor", icon: "fas fa-user-secret", isPlaceholder: false },
            { id: "image-color-extractor", name: "Image Color Extractor", icon: "fas fa-eye-dropper" },
            { id: "image-to-base64", name: "Image to Base64", icon: "fas fa-image" },
            { id: "base64-to-image", name: "Base64 to Image", icon: "fas fa-file-image" },
            { id: "video-to-gif", name: "Video to GIF Converter", icon: "fas fa-video", isPlaceholder: false },
            { id: "add-watermark", name: "Add Watermark to Image", icon: "fas fa-stamp", isPlaceholder: false },
            { id: "image-metadata-remover", name: "Image Metadata Remover", icon: "fas fa-eraser", isPlaceholder: false },
            { id: "ico-converter", name: "ICO Converter", icon: "fas fa-file-image" },
            { id: "color-palette-generator", name: "Color Palette Generator", icon: "fas fa-palette" },
        ]
    },
    "css": {
        title: "CSS Tools",
        icon: "fab fa-css3-alt",
        tools: [
            { id: "css-gradient", name: "CSS Gradient Generator", icon: "fas fa-fill-drip" },
            { id: "css-triangle-generator", name: "CSS Triangle Generator", icon: "fas fa-caret-up" },
            { id: "css-box-shadow-generator", name: "CSS Box Shadow Generator", icon: "fas fa-square-full" },
            { id: "css-clip-path-generator", name: "CSS Clip-path Generator", icon: "fas fa-star-of-life", isPlaceholder: false },
            { id: "css-loader-generator", name: "CSS Loader Generator", icon: "fas fa-spinner" },
            { id: "css-background-pattern-generator", name: "CSS Background Pattern Generator", icon: "fas fa-th", isPlaceholder: false },
            { id: "css-glassmorphism-generator", name: "CSS Glassmorphism Generator", icon: "fas fa-square" },
            { id: "css-text-glitch-generator", name: "CSS Text Glitch Generator", icon: "fas fa-random", isPlaceholder: false },
            { id: "css-border-radius-generator", name: "CSS Border-Radius Generator", icon: "fas fa-vector-square" },
        ]
    },
    "color": {
        title: "Color Tools",
        icon: "fas fa-palette",
        tools: [
            { id: "color-picker", name: "Color Picker", icon: "fas fa-eyedropper" },
            { id: "hex-to-rgb", name: "HEX to RGB Converter", icon: "fas fa-eye-dropper" },
            { id: "rgb-to-hex", name: "RGB to HEX Converter", icon: "fas fa-palette" },
            { id: "rgba-converter", name: "HEX to RGBA Converter", icon: "fas fa-palette", isPlaceholder: false },
            { id: "color-mixer", name: "Color Mixer", icon: "fas fa-blender", isPlaceholder: false },
            { id: "ai-color-palette-generator", name: "AI Color Palette Generator", icon: "fas fa-robot", isPlaceholder: false },
            { id: "color-shades-tints-generator", name: "Color Shades & Tints Generator", icon: "fas fa-adjust" },
            { id: "cmyk-to-rgb", name: "CMYK to RGB Converter", icon: "fas fa-palette", isPlaceholder: false },
            { id: "rgb-to-cmyk", name: "RGB to CMYK Converter", icon: "fas fa-palette", isPlaceholder: false },
        ]
    },
    "social": {
        title: "Social Media Tools",
        icon: "fas fa-share-alt",
        tools: [
            { id: "youtube-thumbnail-grabber", name: "YouTube Thumbnail Grabber", icon: "fab fa-youtube", isPlaceholder: false },
            { id: "vimeo-thumbnail-grabber", name: "Vimeo Thumbnail Grabber", icon: "fab fa-vimeo-v", isPlaceholder: false },
            { id: "open-graph-meta-generator", name: "Open Graph Meta Generator", icon: "fas fa-tags", isPlaceholder: false },
            { id: "instagram-post-mockup", name: "Instagram Post Mockup", icon: "fab fa-instagram", isPlaceholder: false },
            { id: "twitter-post-mockup", name: "Twitter Post Mockup", icon: "fab fa-twitter", isPlaceholder: false },
            { id: "tweet-to-image", name: "Tweet to Image Converter", icon: "fas fa-camera", isPlaceholder: false },
            { id: "twitter-ad-revenue-mockup", name: "Twitter Ad Revenue Mockup", icon: "fas fa-dollar-sign", isPlaceholder: false },
        ]
    },
    "pdf": {
        title: "PDF & Document Tools",
        icon: "fas fa-file-pdf",
        tools: [
            { id: "jpg-to-pdf", name: "JPG to PDF Converter", icon: "fas fa-file-export" },
            { id: "pdf-to-jpg", name: "PDF to JPG Converter", icon: "fas fa-file-import" },
            { id: "merge-pdf", name: "Merge PDF Files", icon: "fas fa-object-group" },
            { id: "split-pdf", name: "Split PDF File", icon: "fas fa-cut" },
            { id: "compress-pdf", name: "Compress PDF", icon: "fas fa-file-archive" },
            { id: "html-to-pdf", name: "HTML to PDF", icon: "fab fa-html5" },
            { id: "protect-pdf", name: "Protect PDF (Password)", icon: "fas fa-lock" },
            { id: "word-to-pdf", name: "Word to PDF Converter", icon: "fas fa-file-word", isPlaceholder: false },
            { id: "excel-to-pdf", name: "Excel to PDF Converter", icon: "fas fa-file-excel", isPlaceholder: false },
            { id: "pdf-reader", name: "PDF Reader Online", icon: "fas fa-book-open" }
        ]
    },
    "time": {
        title: "Time, Date & Age Tools",
        icon: "fas fa-clock",
        tools: [
            { id: "age-calculator", name: "Age Calculator", icon: "fas fa-birthday-cake" },
            { id: "date-difference", name: "Date Difference Calculator", icon: "fas fa-calendar-alt" },
            { id: "countdown-timer", name: "Countdown Timer", icon: "fas fa-hourglass-half" },
            { id: "stopwatch", name: "Stopwatch", icon: "fas fa-stopwatch" },
            { id: "world-clock", name: "World Clock", icon: "fas fa-globe" },
            { id: "date-to-timestamp", name: "Date to Timestamp", icon: "fas fa-calendar-day" },
            { id: "timestamp-to-date", name: "Timestamp to Date", icon: "fas fa-calendar-week" },
            { id: "day-of-week", name: "Day of the Week Finder", icon: "fas fa-calendar-check" },
            { id: "timezone-converter", name: "Timezone Converter", icon: "fas fa-exchange-alt" },
            { id: "working-days", name: "Working Days Calculator", icon: "fas fa-briefcase" }
        ]
    },
    "math": {
        title: "Maths & Conversion Tools",
        icon: "fas fa-calculator",
        tools: [
            { id: "calculator", name: "Simple Calculator", icon: "fas fa-calculator" },
            { id: "percentage-calculator", name: "Percentage Calculator", icon: "fas fa-percentage" },
            { id: "bmi-calculator", name: "BMI Calculator", icon: "fas fa-weight" },
            { id: "length-converter", name: "Length Converter", icon: "fas fa-ruler" },
            { id: "weight-converter", name: "Weight Converter", icon: "fas fa-weight-hanging" },
            { id: "temperature-converter", name: "Temperature Converter", icon: "fas fa-thermometer-half" },
            { id: "area-converter", name: "Area Converter", icon: "fas fa-vector-square" },
            { id: "volume-converter", name: "Volume Converter", icon: "fas fa-cube" },
            { id: "roman-numeral", name: "Roman Numeral Converter", icon: "fas fa-sort-numeric-down" },
            { id: "discount-calculator", name: "Discount Calculator", icon: "fas fa-tag" },
            { id: "simple-interest", name: "Simple Interest Calculator", icon: "fas fa-percent" },
            { id: "compound-interest", name: "Compound Interest Calculator", icon: "fas fa-chart-pie" },
            { id: "tip-calculator", name: "Tip Calculator", icon: "fas fa-receipt" },
            { id: "sales-tax", name: "Sales Tax Calculator", icon: "fas fa-cash-register" },
            { id: "average-calculator", name: "Average Calculator", icon: "fas fa-divide" },
            { id: "prime-checker", name: "Prime Number Checker", icon: "fas fa-check-circle" },
            { id: "factorial-calculator", name: "Factorial Calculator", icon: "fas fa-exclamation" },
            { id: "power-converter", name: "Power Converter", icon: "fas fa-bolt", isPlaceholder: false },
            { id: "speed-converter", name: "Speed Converter", icon: "fas fa-tachometer-alt", isPlaceholder: false },
            { id: "data-storage-converter", name: "Data Storage Converter", icon: "fas fa-database" },
        ]
    },
    "security": {
        title: "Security & Privacy Tools",
        icon: "fas fa-shield-alt",
        tools: [
            { id: "password-generator", name: "Strong Password Generator", icon: "fas fa-key" },
            { id: "password-strength", name: "Password Strength Checker", icon: "fas fa-shield-alt" },
            { id: "md5-hash", name: "MD5 Hash Generator", icon: "fas fa-hashtag" },
            { id: "sha256-hash", name: "SHA-256 Hash Generator", icon: "fas fa-fingerprint" },
            { id: "random-pin", name: "Random PIN Generator", icon: "fas fa-mobile-alt" },
            { id: "random-number", name: "Random Number Generator", icon: "fas fa-dice" },
            { id: "encrypt-decrypt", name: "Simple Encrypt/Decrypt Text", icon: "fas fa-lock" },
            { id: "privacy-policy", name: "Privacy Policy Generator", icon: "fas fa-user-shield" },
            { id: "terms-service", name: "Terms of Service Generator", icon: "fas fa-file-contract" },
            { id: "fake-credit-card", name: "Fake Credit Card Number Generator", icon: "fas fa-credit-card" }
        ]
    },
    "data": {
        title: "Data & List Tools",
        icon: "fas fa-table",
        tools: [
            { id: "list-randomizer", name: "List Randomizer", icon: "fas fa-random" },
            { id: "alphabetical-sorter", name: "Alphabetical Sorter", icon: "fas fa-sort-alpha-down" },
            { id: "prefix-suffix", name: "Add Prefix/Suffix to Lines", icon: "fas fa-text-height" },
            { id: "csv-to-json", name: "CSV to JSON Converter", icon: "fas fa-file-csv" },
            { id: "json-to-csv", name: "JSON to CSV Converter", icon: "fas fa-file-code" },
            { id: "merge-text", name: "Merge Text Lines", icon: "fas fa-object-ungroup" },
            { id: "split-text", name: "Split Text by Delimiter", icon: "fas fa-cut" },
            { id: "line-number", name: "Line Number Adder", icon: "fas fa-list-ol" },
            { id: "comma-to-list", name: "Comma Separated to List", icon: "fas fa-list" },
            { id: "list-checker", name: "List Checker (Compare Two Lists)", icon: "fas fa-check-double" }
        ]
    },
    "developer": {
        title: "Developer & Coding Tools",
        icon: "fas fa-code",
        tools: [
            { id: "json-formatter", name: "JSON Formatter", icon: "fas fa-brackets-curly" },
            { id: "html-encoder", name: "HTML Encoder/Decoder", icon: "fab fa-html5" },
            { id: "url-encoder", name: "URL Encoder/Decoder", icon: "fas fa-link" },
            { id: "css-minifier", name: "CSS Minifier", icon: "fab fa-css3" },
            { id: "js-minifier", name: "JavaScript Minifier", icon: "fab fa-js" },
            { id: "html-minifier", name: "HTML Minifier", icon: "fab fa-html5", isPlaceholder: false },
            { id: "code-formatter", name: "HTML/CSS/JS Formatter", icon: "fas fa-align-left", isPlaceholder: false },
            { id: "uuid-generator", name: "UUID/GUID Generator", icon: "fas fa-id-card" },
            { id: "base64-encoder", name: "Base64 Encoder/Decoder", icon: "fas fa-code" },
            { id: "code-editor", name: "Simple Code Editor", icon: "fas fa-edit" },
            { id: "meta-tag", name: "Meta Tag Generator", icon: "fas fa-tags" },
            { id: "code-to-image", name: "Code to Image Converter", icon: "fas fa-camera", isPlaceholder: false },
            { id: "slug-generator", name: "Slug Generator", icon: "fas fa-link" },
            { id: "json-tree-viewer", name: "JSON Tree Viewer", icon: "fas fa-sitemap", isPlaceholder: false },
            { id: "css-beautifier", name: "CSS Beautifier", icon: "fab fa-css3-alt" },
            { id: "js-beautifier", name: "JS Beautifier", icon: "fab fa-js-square", isPlaceholder: false },
            { id: "sql-formatter", name: "SQL Formatter", icon: "fas fa-database", isPlaceholder: false },
            { id: "xml-formatter", name: "XML Formatter", icon: "fas fa-code", isPlaceholder: false },
            { id: "cron-generator", name: "Cron Job Generator", icon: "fas fa-calendar-alt", isPlaceholder: false },
            { id: "unix-time-converter", name: "UNIX Time Converter", icon: "fas fa-clock", isPlaceholder: false },
            { id: "text-to-binary", name: "Text to Binary", icon: "fas fa-microchip" },
            { id: "binary-to-text", name: "Binary to Text", icon: "fas fa-font" },
            { id: "regex-tester", name: "Regex Tester", icon: "fas fa-mask" },
            { id: "markdown-editor", name: "Markdown Editor", icon: "fab fa-markdown" },
            { id: "json-to-yaml", name: "JSON to YAML Converter", icon: "fas fa-exchange-alt", isPlaceholder: false },
            { id: "yaml-to-json", name: "YAML to JSON Converter", icon: "fas fa-exchange-alt", isPlaceholder: false },
        ]
    },
    "programming": {
        title: "Programming & System Tools",
        icon: "fas fa-laptop-code",
        tools: [
            { id: "vowel-counter", name: "Vowel and Consonant Counter", icon: "fas fa-font" },
            { id: "syllable-counter", name: "Syllable Counter", icon: "fas fa-comment-alt" },
            { id: "reading-time", name: "Reading Time Calculator", icon: "fas fa-book-reader" },
            { id: "character-code", name: "Character Code Finder", icon: "fas fa-code" },
            { id: "binary-to-decimal", name: "Binary to Decimal Converter", icon: "fas fa-digital-tachograph" },
            { id: "decimal-to-binary", name: "Decimal to Binary Converter", icon: "fas fa-superscript" },
            { id: "hex-to-decimal", name: "Hex to Decimal Converter", icon: "fas fa-hashtag" },
            { id: "decimal-to-hex", name: "Decimal to Hex Converter", icon: "fas fa-hashtag" },
            { id: "octal-converter", name: "Octal Converter", icon: "fas fa-sort-numeric-up" },
            { id: "ascii-converter", name: "ASCII Converter", icon: "fas fa-terminal" }
        ]
    },
    "finance": {
        title: "Finance & Business",
        icon: "fas fa-chart-line",
        tools: [
            { id: "loan-emi", name: "Loan EMI Calculator", icon: "fas fa-rupee-sign", isPlaceholder: false },
            { id: "salary-calculator", name: "Salary Calculator", icon: "fas fa-wallet", isPlaceholder: false },
            { id: "invoice-generator", name: "Invoice Generator", icon: "fas fa-file-invoice-dollar", isPlaceholder: false },
            { id: "profit-margin", name: "Profit Margin Calculator", icon: "fas fa-chart-line", isPlaceholder: false },
            { id: "vat-calculator", name: "VAT Calculator", icon: "fas fa-percent", isPlaceholder: false },
            { id: "inflation-calculator", name: "Inflation Calculator", icon: "fas fa-arrow-up", isPlaceholder: false },
            { id: "unit-price", name: "Unit Price Calculator", icon: "fas fa-tags", isPlaceholder: false },
            { id: "stock-profit", name: "Stock Profit Calculator", icon: "fas fa-chart-area", isPlaceholder: false },
            { id: "crypto-converter", name: "Cryptocurrency Converter", icon: "fab fa-bitcoin", isPlaceholder: false },
            { id: "domain-name-generator", name: "Domain Name Generator", icon: "fas fa-search-dollar", isPlaceholder: false },
        ]
    },
    "health": {
        title: "Health & Fitness",
        icon: "fas fa-heartbeat",
        tools: [
            { id: "water-intake", name: "Water Intake Calculator", icon: "fas fa-glass-whiskey", isPlaceholder: false },
            { id: "bmr-calculator", name: "BMR Calculator", icon: "fas fa-fire", isPlaceholder: false },
            { id: "ideal-weight", name: "Ideal Body Weight Calculator", icon: "fas fa-balance-scale", isPlaceholder: false },
            { id: "pace-calculator", name: "Pace Calculator", icon: "fas fa-running", isPlaceholder: false },
            { id: "due-date-calculator", name: "Pregnancy Due Date Calculator", icon: "fas fa-baby", isPlaceholder: false },
            { id: "body-fat-calculator", name: "Body Fat Calculator", icon: "fas fa-percentage", isPlaceholder: false },
            { id: "calorie-burn-calculator", name: "Calorie Burn Calculator", icon: "fas fa-walking", isPlaceholder: false },
        ]
    },
    "niche": {
        title: "Quick Access & Niche Tools",
        icon: "fas fa-star",
        tools: [
            { id: "qr-generator", name: "QR Code Generator", icon: "fas fa-qrcode" },
            { id: "barcode-generator", name: "Barcode Generator", icon: "fas fa-barcode" },
            { id: "url-shortener", name: "URL Shortener", icon: "fas fa-link" },
            { id: "screen-resolution", name: "Screen Resolution Checker", icon: "fas fa-desktop" },
            { id: "browser-info", name: "Browser Information Checker", icon: "fab fa-chrome" },
            { id: "text-to-speech", name: "Text to Speech (TTS)", icon: "fas fa-volume-up" },
            { id: "notepad", name: "Simple Notepad", icon: "fas fa-sticky-note" },
            { id: "ip-lookup", name: "IP Address Lookup", icon: "fas fa-map-marker-alt" },
            { id: "poll-creator", name: "Simple Online Poll Creator", icon: "fas fa-poll" },
            { id: "website-checker", name: "Website Down Checker", icon: "fas fa-wifi" }
        ]
    },
    "fun": {
        title: "Fun & Random",
        icon: "fas fa-dice",
        tools: [
            { id: "dice-roller", name: "Dice Roller", icon: "fas fa-dice-d6" },
            { id: "coin-flipper", name: "Coin Flipper", icon: "fas fa-coins" },
            { id: "magic-8-ball", name: "Magic 8-Ball", icon: "fas fa-question-circle" },
            { id: "random-name", name: "Random Name Generator", icon: "fas fa-user-tag", isPlaceholder: false },
            { id: "random-color", name: "Random Color Generator", icon: "fas fa-palette" },
            { id: "random-quote", name: "Random Quote Generator", icon: "fas fa-quote-left", isPlaceholder: false },
            { id: "lottery-generator", name: "Lottery Number Generator", icon: "fas fa-ticket-alt" },
            { id: "yes-no-generator", name: "Yes/No Generator", icon: "fas fa-random", isPlaceholder: false },
        ]
    },
    "files": {
        title: "File Tools",
        icon: "fas fa-file-archive",
        tools: [
            { id: "csv-to-xml", name: "CSV to XML Converter", icon: "fas fa-file-csv", isPlaceholder: false },
            { id: "xml-to-csv", name: "XML to CSV Converter", icon: "fas fa-file-code", isPlaceholder: false },
            { id: "csv-editor", name: "Simple CSV Editor", icon: "fas fa-edit", isPlaceholder: false },
            { id: "combine-txt", name: "Combine TXT Files", icon: "fas fa-object-group", isPlaceholder: false },
            { id: "file-hash-checker", name: "File Hash Checker", icon: "fas fa-fingerprint", isPlaceholder: false },
            { id: "zip-creator", name: "ZIP File Creator", icon: "fas fa-file-archive", isPlaceholder: false },
            { id: "unzip-file", name: "Unzip File Online", icon: "fas fa-file-archive", isPlaceholder: false },
        ]
    },
    "web": {
        title: "Web & Network",
        icon: "fas fa-globe-americas",
        tools: [
            { id: "what-is-my-ip", name: "What is My IP Address?", icon: "fas fa-network-wired", isPlaceholder: false },
            { id: "http-header-viewer", name: "HTTP Header Viewer", icon: "fas fa-file-alt", isPlaceholder: false },
            { id: "website-screenshot", name: "Website Screenshot Generator", icon: "fas fa-camera", isPlaceholder: false },
            { id: "domain-whois", name: "Domain Whois Lookup", icon: "fas fa-id-card", isPlaceholder: false },
            { id: "dns-checker", name: "DNS Record Checker", icon: "fas fa-search", isPlaceholder: false },
            { id: "ping-tool", name: "Ping Tool", icon: "fas fa-signal", isPlaceholder: false },
            { id: "port-checker", name: "Open Port Checker", icon: "fas fa-door-open", isPlaceholder: false },
        ]
    },
    "misc": {
        title: "Miscellaneous",
        icon: "fas fa-asterisk",
        tools: [
            { id: "braille-translator", name: "Braille Translator", icon: "fas fa-braille", isPlaceholder: false },
            { id: "phonetic-translator", name: "Phonetic Alphabet Translator", icon: "fas fa-headset", isPlaceholder: false },
            { id: "signature-pad", name: "Signature Pad", icon: "fas fa-signature" },
            { id: "readability-checker", name: "Readability Checker", icon: "fas fa-book-open", isPlaceholder: false },
            { id: "vcard-generator", name: "VCard Generator", icon: "fas fa-address-card", isPlaceholder: false },
            { id: "acronym-generator", name: "Acronym Generator", icon: "fas fa-text-width", isPlaceholder: false },
            { id: "spoonerism-generator", name: "Spoonerism Generator", icon: "fas fa-random", isPlaceholder: false },
            { id: "anagram-solver", name: "Text Anagram Solver", icon: "fas fa-puzzle-piece", isPlaceholder: false },
            { id: "new-year-countdown", name: "Countdown to New Year", icon: "fas fa-calendar-alt", isPlaceholder: false },
            { id: "github-stats", name: "GitHub Profile Stats", icon: "fab fa-github", isPlaceholder: false },
            { id: "password-nickname", name: "Password 'Nickname' Generator", icon: "fas fa-user-ninja", isPlaceholder: false },
            { id: "simple-survey", name: "Simple Survey Maker", icon: "fas fa-poll-h", isPlaceholder: false },
            { id: "decision-roulette", name: "Decision Roulette", icon: "fas fa-dot-circle", isPlaceholder: false },
            { id: "emoji-picker", name: "Emoji Picker", icon: "fas fa-smile" },
            { id: "character-sorter", name: "Character Sorter", icon: "fas fa-sort-alpha-down", isPlaceholder: false },
            { id: "voice-recorder", name: "Voice Recorder", icon: "fas fa-microphone" },
            { id: "internet-speed-test", name: "Internet Speed Test", icon: "fas fa-tachometer-alt", isPlaceholder: false },
        ]
    }
};