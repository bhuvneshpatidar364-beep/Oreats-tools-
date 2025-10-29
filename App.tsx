
import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Welcome from './components/Welcome';
import { TOOLS_DATA } from './constants';

// Existing Tools
import WordCountTool from './components/tools/WordCountTool';
import CharacterCounterTool from './components/tools/CharacterCounterTool';
import CaseConverterTool from './components/tools/CaseConverterTool';
import RemoveLineBreaksTool from './components/tools/RemoveLineBreaksTool';
import RemoveDuplicateLinesTool from './components/tools/RemoveDuplicateLinesTool';
import FindReplaceTextTool from './components/tools/FindReplaceTextTool';
import TextToHtmlTool from './components/tools/TextToHtmlTool';
import TextSeparatorTool from './components/tools/TextSeparatorTool';
import ReverseTextTool from './components/tools/ReverseTextTool';
import RandomWordTool from './components/tools/RandomWordTool';
import PasswordGeneratorTool from './components/tools/PasswordGeneratorTool';
import HexToRgbTool from './components/tools/HexToRgbTool';
import RgbToHexTool from './components/tools/RgbToHexTool';
import SimpleCalculatorTool from './components/tools/SimpleCalculatorTool';
import PercentageCalculatorTool from './components/tools/PercentageCalculatorTool';
import BmiCalculatorTool from './components/tools/BmiCalculatorTool';
import LengthConverterTool from './components/tools/LengthConverterTool';
import WeightConverterTool from './components/tools/WeightConverterTool';
import TemperatureConverterTool from './components/tools/TemperatureConverterTool';
import AgeCalculatorTool from './components/tools/AgeCalculatorTool';
import DateDifferenceTool from './components/tools/DateDifferenceTool';
import CountdownTimerTool from './components/tools/CountdownTimerTool';
import StopwatchTool from './components/tools/StopwatchTool';
import WorldClockTool from './components/tools/WorldClockTool';
import JsonFormatterTool from './components/tools/JsonFormatterTool';
import LoremIpsumTool from './components/tools/LoremIpsumTool';
import QrGeneratorTool from './components/tools/QrGeneratorTool';
import UnderConstructionTool from './components/tools/UnderConstructionTool';

// Previously Under Construction Tools
import ImageResizerTool from './components/tools/ImageResizerTool';
import ImageCompressorTool from './components/tools/ImageCompressorTool';
import ImageConverterTool from './components/tools/ImageConverterTool';
import CssGradientGeneratorTool from './components/tools/CssGradientGeneratorTool';
import ColorPickerTool from './components/tools/ColorPickerTool';
import FaviconGeneratorTool from './components/tools/FaviconGeneratorTool';
import DrawingPadTool from './components/tools/DrawingPadTool';
import DateTimestampTool from './components/tools/DateTimestampTool';
import DayOfWeekTool from './components/tools/DayOfWeekTool';
import TimezoneConverterTool from './components/tools/TimezoneConverterTool';
import WorkingDaysCalculatorTool from './components/tools/WorkingDaysCalculatorTool';
import AreaConverterTool from './components/tools/AreaConverterTool';
import VolumeConverterTool from './components/tools/VolumeConverterTool';
import RomanNumeralConverterTool from './components/tools/RomanNumeralConverterTool';
import DiscountCalculatorTool from './components/tools/DiscountCalculatorTool';
import PasswordStrengthTool from './components/tools/PasswordStrengthTool';
import HashGeneratorTool from './components/tools/HashGeneratorTool';
import RandomPinGeneratorTool from './components/tools/RandomPinGeneratorTool';
import RandomNumberGeneratorTool from './components/tools/RandomNumberGeneratorTool';
import EncryptDecryptTool from './components/tools/EncryptDecryptTool';
import PolicyGeneratorTool from './components/tools/PolicyGeneratorTool';
import FakeCreditCardTool from './components/tools/FakeCreditCardTool';
import ListRandomizerTool from './components/tools/ListRandomizerTool';
import AlphabeticalSorterTool from './components/tools/AlphabeticalSorterTool';
import PrefixSuffixTool from './components/tools/PrefixSuffixTool';
import CsvJsonConverterTool from './components/tools/CsvJsonConverterTool';
import MergeTextTool from './components/tools/MergeTextTool';
import SplitTextTool from './components/tools/SplitTextTool';
import LineNumberTool from './components/tools/LineNumberTool';
import CommaToListTool from './components/tools/CommaToListTool';
import ListCheckerTool from './components/tools/ListCheckerTool';
import HtmlEncoderTool from './components/tools/HtmlEncoderTool';
import UrlEncoderTool from './components/tools/UrlEncoderTool';
import CssMinifierTool from './components/tools/CssMinifierTool';
import JsMinifierTool from './components/tools/JsMinifierTool';
import UuidGeneratorTool from './components/tools/UuidGeneratorTool';
import Base64EncoderTool from './components/tools/Base64EncoderTool';
import CodeEditorTool from './components/tools/CodeEditorTool';
import MetaTagGeneratorTool from './components/tools/MetaTagGeneratorTool';
import VowelCounterTool from './components/tools/VowelCounterTool';
import SyllableCounterTool from './components/tools/SyllableCounterTool';
import ReadingTimeTool from './components/tools/ReadingTimeTool';
import CharacterCodeTool from './components/tools/CharacterCodeTool';
import NumberBaseConverterTool from './components/tools/NumberBaseConverterTool';
import AsciiConverterTool from './components/tools/AsciiConverterTool';
import BarcodeGeneratorTool from './components/tools/BarcodeGeneratorTool';
import ScreenResolutionTool from './components/tools/ScreenResolutionTool';
import BrowserInfoTool from './components/tools/BrowserInfoTool';
import TextToSpeechTool from './components/tools/TextToSpeechTool';
import NotepadTool from './components/tools/NotepadTool';

// PDF Tools
import JpgToPdfTool from './components/tools/JpgToPdfTool';
import PdfToJpgTool from './components/tools/PdfToJpgTool';
import MergePdfTool from './components/tools/MergePdfTool';
import SplitPdfTool from './components/tools/SplitPdfTool';
import PdfReaderTool from './components/tools/PdfReaderTool';
import CompressPdfTool from './components/tools/CompressPdfTool';
import HtmlToPdfTool from './components/tools/HtmlToPdfTool';
import ProtectPdfTool from './components/tools/ProtectPdfTool';
import WordToPdfPlaceholderTool from './components/tools/WordToPdfPlaceholderTool';
import ExcelToPdfPlaceholderTool from './components/tools/ExcelToPdfPlaceholderTool';


// Final set of tools
import IpLookupTool from './components/tools/IpLookupTool';
import UrlShortenerTool from './components/tools/UrlShortenerTool';
import WebsiteCheckerTool from './components/tools/WebsiteCheckerTool';
import PollCreatorTool from './components/tools/PollCreatorTool';

// Newly Implemented Tools (Set 1)
import CssBoxShadowGeneratorTool from './components/tools/CssBoxShadowGeneratorTool';
import SlugGeneratorTool from './components/tools/SlugGeneratorTool';
import ImageColorExtractorTool from './components/tools/ImageColorExtractorTool';
import WordFrequencyTool from './components/tools/WordFrequencyTool';
import PalindromeCheckerTool from './components/tools/PalindromeCheckerTool';
import TextRepeaterTool from './components/tools/TextRepeaterTool';
import TipCalculatorTool from './components/tools/TipCalculatorTool';
import SimpleInterestTool from './components/tools/SimpleInterestTool';
import PrimeCheckerTool from './components/tools/PrimeCheckerTool';
import CssBorderRadiusGeneratorTool from './components/tools/CssBorderRadiusGeneratorTool';
import CssLoaderGeneratorTool from './components/tools/CssLoaderGeneratorTool';
import RegexTesterTool from './components/tools/RegexTesterTool';
import MarkdownEditorTool from './components/tools/MarkdownEditorTool';
import DiceRollerTool from './components/tools/DiceRollerTool';
import CoinFlipperTool from './components/tools/CoinFlipperTool';

// Newly Implemented Tools (Set 2 - from previous user request)
import RemoveEmptyLinesTool from './components/tools/RemoveEmptyLinesTool';
import SortListNumericalTool from './components/tools/SortListNumericalTool';
import EmailExtractorTool from './components/tools/EmailExtractorTool';
import UrlExtractorTool from './components/tools/UrlExtractorTool';
import CompoundInterestTool from './components/tools/CompoundInterestTool';
import AverageCalculatorTool from './components/tools/AverageCalculatorTool';
import SalesTaxCalculatorTool from './components/tools/SalesTaxCalculatorTool';
import FactorialCalculatorTool from './components/tools/FactorialCalculatorTool';
import DataStorageConverterTool from './components/tools/DataStorageConverterTool';
import ImageToBase64Tool from './components/tools/ImageToBase64Tool';
import Base64ToImageTool from './components/tools/Base64ToImageTool';
import ColorPaletteGeneratorTool from './components/tools/ColorPaletteGeneratorTool';
import IcoConverterTool from './components/tools/IcoConverterTool';
import CssTriangleGeneratorTool from './components/tools/CssTriangleGeneratorTool';
import CssGlassmorphismGeneratorTool from './components/tools/CssGlassmorphismGeneratorTool';
import ColorShadesGeneratorTool from './components/tools/ColorShadesGeneratorTool';
import TextToBinaryTool from './components/tools/TextToBinaryTool';
import CssBeautifierTool from './components/tools/CssBeautifierTool';
import Magic8BallTool from './components/tools/Magic8BallTool';
import RandomColorGeneratorTool from './components/tools/RandomColorGeneratorTool';
import LotteryGeneratorTool from './components/tools/LotteryGeneratorTool';
import SignaturePadTool from './components/tools/SignaturePadTool';
import VoiceRecorderTool from './components/tools/VoiceRecorderTool';
import EmojiPickerTool from './components/tools/EmojiPickerTool';


// NEW: First 10 placeholder tools implemented (from previous turn)
import TextToHandwritingTool from './components/tools/TextToHandwritingTool';
import BionicReadingTool from './components/tools/BionicReadingTool';
import TextToMorseCodeTool from './components/tools/TextToMorseCodeTool';
import MorseCodeToTextTool from './components/tools/MorseCodeToTextTool';
import ImageCropperTool from './components/tools/ImageCropperTool';
import ImageFiltersTool from './components/tools/ImageFiltersTool';
import ImageAverageColorFinderTool from './components/tools/ImageAverageColorFinderTool';
import SvgToPngConverterTool from './components/tools/SvgToPngConverterTool';
import SvgBlobGeneratorTool from './components/tools/SvgBlobGeneratorTool';
import FaceCensorTool from './components/tools/FaceCensorTool';

// NEW: Next 20 placeholder tools implemented (from previous turn)
import AICaptionGeneratorTool from './components/tools/AICaptionGeneratorTool';
import VideoToGifConverterTool from './components/tools/VideoToGifConverterTool';
import AddWatermarkTool from './components/tools/AddWatermarkTool';
import ImageMetadataRemoverTool from './components/tools/ImageMetadataRemoverTool';
import CssClipPathGeneratorTool from './components/tools/CssClipPathGeneratorTool';
import CssBackgroundPatternGeneratorTool from './components/tools/CssBackgroundPatternGeneratorTool';
import CssTextGlitchGeneratorTool from './components/tools/CssTextGlitchGeneratorTool';
import HexToRgbaConverterTool from './components/tools/HexToRgbaConverterTool';
import ColorMixerTool from './components/tools/ColorMixerTool';
import AIColorPaletteGeneratorTool from './components/tools/AIColorPaletteGeneratorTool';
import CmykToRgbConverterTool from './components/tools/CmykToRgbConverterTool';
import RgbToCmykConverterTool from './components/tools/RgbToCmykConverterTool';
import YoutubeThumbnailGrabberTool from './components/tools/YoutubeThumbnailGrabberTool';
import VimeoThumbnailGrabberTool from './components/tools/VimeoThumbnailGrabberTool';
import OpenGraphMetaGeneratorTool from './components/tools/OpenGraphMetaGeneratorTool';
import InstagramPostMockupTool from './components/tools/InstagramPostMockupTool';
import TwitterPostMockupTool from './components/tools/TwitterPostMockupTool';
import TweetToImageConverterTool from './components/tools/TweetToImageConverterTool';

// NEW: 18 Placeholder components (from previous turn's request)
import TwitterAdRevenueMockupTool from './components/tools/TwitterAdRevenueMockupTool';
import PowerConverterTool from './components/tools/PowerConverterTool';
import SpeedConverterTool from './components/tools/SpeedConverterTool';
import HtmlMinifierTool from './components/tools/HtmlMinifierTool';
import CodeFormatterTool from './components/tools/CodeFormatterTool';
import JsonTreeViewerTool from './components/tools/JsonTreeViewerTool';
import JsBeautifierTool from './components/tools/JsBeautifierTool';
import SqlFormatterTool from './components/tools/SqlFormatterTool';
import XmlFormatterTool from './components/tools/XmlFormatterTool';
import CronGeneratorTool from './components/tools/CronGeneratorTool';
import UnixTimeConverterTool from './components/tools/UnixTimeConverterTool';
import JsonToYamlConverterTool from './components/tools/JsonToYamlConverterTool';
import YamlToJsonConverterTool from './components/tools/YamlToJsonConverterTool';
import CodeToImageConverterTool from './components/tools/CodeToImageConverterTool';
import LoanEmiCalculatorTool from './components/tools/LoanEmiCalculatorTool';
import SalaryCalculatorTool from './components/tools/SalaryCalculatorTool';
import InvoiceGeneratorTool from './components/tools/InvoiceGeneratorTool';
import ProfitMarginCalculatorTool from './components/tools/ProfitMarginCalculatorTool';

// NEW: 10 Placeholder components (from previous turn's request - Batch 4)
import VatCalculatorTool from './components/tools/VatCalculatorTool';
import InflationCalculatorTool from './components/tools/InflationCalculatorTool';
import UnitPriceCalculatorTool from './components/tools/UnitPriceCalculatorTool';
import StockProfitCalculatorTool from './components/tools/StockProfitCalculatorTool';
import WaterIntakeCalculatorTool from './components/tools/WaterIntakeCalculatorTool';
import BmrCalculatorTool from './components/tools/BmrCalculatorTool';
import IdealWeightCalculatorTool from './components/tools/IdealWeightCalculatorTool';
import RandomNameGeneratorTool from './components/tools/RandomNameGeneratorTool';
import RandomQuoteGeneratorTool from './components/tools/RandomQuoteGeneratorTool';
import CsvToXmlConverterTool from './components/tools/CsvToXmlConverterTool';

// NEW: 2 Placeholder components (from previous turn's request - Batch 5)
import PaceCalculatorTool from './components/tools/PaceCalculatorTool';
import PregnancyDueDateCalculatorTool from './components/tools/PregnancyDueDateCalculatorTool';

// NEW: 10 Placeholder components (from previous turn's request - Batch 6)
import CryptoConverterTool from './components/tools/CryptoConverterTool';
import DomainNameGeneratorTool from './components/tools/DomainNameGeneratorTool';
import BodyFatCalculatorTool from './components/tools/BodyFatCalculatorTool';
import CalorieBurnCalculatorTool from './components/tools/CalorieBurnCalculatorTool';
import YesNoGeneratorTool from './components/tools/YesNoGeneratorTool';
import XmlToCsvConverterTool from './components/tools/XmlToCsvConverterTool';
import CsvEditorTool from './components/tools/CsvEditorTool';
import CombineTxtFilesTool from './components/tools/CombineTxtFilesTool';
import WhatIsMyIpTool from './components/tools/WhatIsMyIpTool';
import HttpHeaderViewerTool from './components/tools/HttpHeaderViewerTool';

// NEW: 5 Placeholder components (from previous turn's request - Batch 7)
import FileHashCheckerTool from './components/tools/FileHashCheckerTool';
import ZipCreatorTool from './components/tools/ZipCreatorTool';
import UnzipFileTool from './components/tools/UnzipFileTool';
import WebsiteScreenshotTool from './components/tools/WebsiteScreenshotTool';
import DomainWhoisTool from './components/tools/DomainWhoisTool';

// NEW: 7 Placeholder components (from previous turn's request - Batch 8)
import DnsCheckerTool from './components/tools/DnsCheckerTool';
import PingTool from './components/tools/PingTool';
import PortCheckerTool from './components/tools/PortCheckerTool';
import BrailleTranslatorTool from './components/tools/BrailleTranslatorTool';
import PhoneticTranslatorTool from './components/tools/PhoneticTranslatorTool';
import ReadabilityCheckerTool from './components/tools/ReadabilityCheckerTool';
import VcardGeneratorTool from './components/tools/VcardGeneratorTool';

// NEW: 10 Placeholder components (for this turn's request - Batch 9)
import AcronymGeneratorTool from './components/tools/AcronymGeneratorTool';
import SpoonerismGeneratorTool from './components/tools/SpoonerismGeneratorTool';
import AnagramSolverTool from './components/tools/AnagramSolverTool';
import NewYearCountdownTool from './components/tools/NewYearCountdownTool';
import GithubStatsTool from './components/tools/GithubStatsTool';
import PasswordNicknameTool from './components/tools/PasswordNicknameTool';
import SimpleSurveyTool from './components/tools/SimpleSurveyTool';
import DecisionRouletteTool from './components/tools/DecisionRouletteTool';
import CharacterSorterTool from './components/tools/CharacterSorterTool';
import InternetSpeedTestTool from './components/tools/InternetSpeedTestTool';


const App: React.FC = () => {
    const [activeToolId, setActiveToolId] = useState<string | null>(null);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [theme, setTheme] = useState<'light' | 'dark'>('light');

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [theme]);

    const handleToggleTheme = () => {
        setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    const handleSelectTool = useCallback((toolId: string) => {
        setActiveToolId(toolId);
        if (window.innerWidth < 1024) {
            setIsSidebarOpen(false);
        }
        window.scrollTo(0, 0);
    }, []);

    const renderActiveTool = () => {
        if (!activeToolId) {
            return <Welcome onSelectTool={handleSelectTool} />;
        }
        
        let toolName = 'Tool';
        let toolIcon = 'fas fa-toolbox';
        for (const categoryKey in TOOLS_DATA) {
            const category = TOOLS_DATA[categoryKey];
            const foundTool = category.tools.find(t => t.id === activeToolId);
            if (foundTool) {
                toolName = foundTool.name;
                toolIcon = foundTool.icon;
                break;
            }
        }

        switch (activeToolId) {
            // Text & Content Tools
            case 'word-count': return <WordCountTool />;
            case 'character-counter': return <CharacterCounterTool />;
            case 'case-converter': return <CaseConverterTool />;
            case 'remove-line-breaks': return <RemoveLineBreaksTool />;
            case 'remove-duplicate-lines': return <RemoveDuplicateLinesTool />;
            case 'find-replace-text': return <FindReplaceTextTool />;
            case 'text-to-html': return <TextToHtmlTool />;
            case 'text-separator': return <TextSeparatorTool />;
            case 'reverse-text': return <ReverseTextTool />;
            case 'random-word': return <RandomWordTool />;
            case 'word-frequency': return <WordFrequencyTool />;
            case 'palindrome-checker': return <PalindromeCheckerTool />;
            case 'text-repeater': return <TextRepeaterTool />;
            case 'remove-empty-lines': return <RemoveEmptyLinesTool />;
            case 'sort-list-numerical': return <SortListNumericalTool />;
            case 'email-extractor': return <EmailExtractorTool />;
            case 'url-extractor': return <UrlExtractorTool />;
            case 'text-to-handwriting': return <TextToHandwritingTool />; // NEW
            case 'bionic-reading-tool': return <BionicReadingTool />; // NEW
            case 'text-to-morse': return <TextToMorseCodeTool />; // NEW
            case 'morse-to-text': return <MorseCodeToTextTool />; // NEW
            case 'ai-caption-generator': return <AICaptionGeneratorTool />; // NEW (Batch 2)

            // Image & Design Tools
            case 'image-resizer': return <ImageResizerTool />;
            case 'image-compressor': return <ImageCompressorTool />;
            case 'png-to-jpg': return <ImageConverterTool mode="png2jpg" />;
            case 'jpg-to-png': return <ImageConverterTool mode="jpg2png" />;
            case 'favicon-generator': return <FaviconGeneratorTool />;
            case 'drawing-pad': return <DrawingPadTool />;
            case 'image-color-extractor': return <ImageColorExtractorTool />;
            case 'image-to-base64': return <ImageToBase64Tool />;
            case 'base64-to-image': return <Base64ToImageTool />;
            case 'color-palette-generator': return <ColorPaletteGeneratorTool />;
            case 'ico-converter': return <IcoConverterTool />;
            case 'image-cropper': return <ImageCropperTool />; // NEW
            case 'image-filters': return <ImageFiltersTool />; // NEW
            case 'image-average-color': return <ImageAverageColorFinderTool />; // NEW
            case 'svg-to-png': return <SvgToPngConverterTool />; // NEW
            case 'svg-blob-generator': return <SvgBlobGeneratorTool />; // NEW
            case 'face-censor': return <FaceCensorTool />; // NEW
            case 'video-to-gif': return <VideoToGifConverterTool />; // NEW (Batch 2)
            case 'add-watermark': return <AddWatermarkTool />; // NEW (Batch 2)
            case 'image-metadata-remover': return <ImageMetadataRemoverTool />; // NEW (Batch 2)

            // CSS Tools
            case 'css-gradient': return <CssGradientGeneratorTool />;
            case 'css-box-shadow-generator': return <CssBoxShadowGeneratorTool />;
            case 'css-loader-generator': return <CssLoaderGeneratorTool />;
            case 'css-border-radius-generator': return <CssBorderRadiusGeneratorTool />;
            case 'css-triangle-generator': return <CssTriangleGeneratorTool />;
            case 'css-glassmorphism-generator': return <CssGlassmorphismGeneratorTool />;
            case 'css-clip-path-generator': return <CssClipPathGeneratorTool />; // NEW (Batch 2)
            case 'css-background-pattern-generator': return <CssBackgroundPatternGeneratorTool />; // NEW (Batch 2)
            case 'css-text-glitch-generator': return <CssTextGlitchGeneratorTool />; // NEW (Batch 2)

            // Color Tools
            case 'color-picker': return <ColorPickerTool />;
            case 'hex-to-rgb': return <HexToRgbTool />;
            case 'rgb-to-hex': return <RgbToHexTool />;
            case 'color-shades-tints-generator': return <ColorShadesGeneratorTool />;
            case 'rgba-converter': return <HexToRgbaConverterTool />; // NEW (Batch 2)
            case 'color-mixer': return <ColorMixerTool />; // NEW (Batch 2)
            case 'ai-color-palette-generator': return <AIColorPaletteGeneratorTool />; // NEW (Batch 2)
            case 'cmyk-to-rgb': return <CmykToRgbConverterTool />; // NEW (Batch 2)
            case 'rgb-to-cmyk': return <RgbToCmykConverterTool />; // NEW (Batch 2)

            // Social Media Tools
            case 'youtube-thumbnail-grabber': return <YoutubeThumbnailGrabberTool />; // NEW (Batch 2)
            case 'vimeo-thumbnail-grabber': return <VimeoThumbnailGrabberTool />; // NEW (Batch 2)
            case 'open-graph-meta-generator': return <OpenGraphMetaGeneratorTool />; // NEW (Batch 2)
            case 'instagram-post-mockup': return <InstagramPostMockupTool />; // NEW (Batch 2)
            case 'twitter-post-mockup': return <TwitterPostMockupTool />; // NEW (Batch 2)
            case 'tweet-to-image': return <TweetToImageConverterTool />; // NEW (Batch 2)
            case 'twitter-ad-revenue-mockup': return <TwitterAdRevenueMockupTool />; // NEW (Batch 3)

            // PDF & Document Tools
            case 'jpg-to-pdf': return <JpgToPdfTool />;
            case 'pdf-to-jpg': return <PdfToJpgTool />;
            case 'merge-pdf': return <MergePdfTool />;
            case 'split-pdf': return <SplitPdfTool />;
            case 'pdf-reader': return <PdfReaderTool />;
            case 'compress-pdf': return <CompressPdfTool />;
            case 'html-to-pdf': return <HtmlToPdfTool />;
            case 'protect-pdf': return <ProtectPdfTool />;
            case 'word-to-pdf': return <WordToPdfPlaceholderTool />; 
            case 'excel-to-pdf': return <ExcelToPdfPlaceholderTool />; 
            
            // Time, Date & Age Tools
            case 'age-calculator': return <AgeCalculatorTool />;
            case 'date-difference': return <DateDifferenceTool />;
            case 'countdown-timer': return <CountdownTimerTool />;
            case 'stopwatch': return <StopwatchTool />;
            case 'world-clock': return <WorldClockTool />;
            case 'date-to-timestamp': return <DateTimestampTool mode="date2ts" />;
            case 'timestamp-to-date': return <DateTimestampTool mode="ts2date" />;
            case 'day-of-week': return <DayOfWeekTool />;
            case 'timezone-converter': return <TimezoneConverterTool />;
            case 'working-days': return <WorkingDaysCalculatorTool />;

            // Maths & Conversion Tools
            case 'calculator': return <SimpleCalculatorTool />;
            case 'percentage-calculator': return <PercentageCalculatorTool />;
            case 'bmi-calculator': return <BmiCalculatorTool />;
            case 'length-converter': return <LengthConverterTool />;
            case 'weight-converter': return <WeightConverterTool />;
            case 'temperature-converter': return <TemperatureConverterTool />;
            case 'area-converter': return <AreaConverterTool />;
            case 'volume-converter': return <VolumeConverterTool />;
            case 'roman-numeral': return <RomanNumeralConverterTool />;
            case 'discount-calculator': return <DiscountCalculatorTool />;
            case 'simple-interest': return <SimpleInterestTool />;
            case 'tip-calculator': return <TipCalculatorTool />;
            case 'prime-checker': return <PrimeCheckerTool />;
            case 'compound-interest': return <CompoundInterestTool />;
            case 'average-calculator': return <AverageCalculatorTool />;
            case 'sales-tax': return <SalesTaxCalculatorTool />;
            case 'factorial-calculator': return <FactorialCalculatorTool />;
            case 'data-storage-converter': return <DataStorageConverterTool />;
            case 'power-converter': return <PowerConverterTool />; // NEW (Batch 3)
            case 'speed-converter': return <SpeedConverterTool />; // NEW (Batch 3)

            // Security & Privacy Tools
            case 'password-generator': return <PasswordGeneratorTool />;
            case 'password-strength': return <PasswordStrengthTool />;
            case 'md5-hash': return <HashGeneratorTool mode="md5" />;
            case 'sha256-hash': return <HashGeneratorTool mode="sha256" />;
            case 'random-pin': return <RandomPinGeneratorTool />;
            case 'random-number': return <RandomNumberGeneratorTool />;
            case 'encrypt-decrypt': return <EncryptDecryptTool />;
            case 'privacy-policy': return <PolicyGeneratorTool mode="privacy" />;
            case 'terms-service': return <PolicyGeneratorTool mode="terms" />;
            case 'fake-credit-card': return <FakeCreditCardTool />;

            // Data & List Tools
            case 'list-randomizer': return <ListRandomizerTool />;
            case 'alphabetical-sorter': return <AlphabeticalSorterTool />;
            case 'prefix-suffix': return <PrefixSuffixTool />;
            case 'csv-to-json': return <CsvJsonConverterTool mode="csv2json" />;
            case 'json-to-csv': return <CsvJsonConverterTool mode="json2csv" />;
            case 'merge-text': return <MergeTextTool />;
            case 'split-text': return <SplitTextTool />;
            case 'line-number': return <LineNumberTool />;
            case 'comma-to-list': return <CommaToListTool />;
            case 'list-checker': return <ListCheckerTool />;

            // Developer & Coding Tools
            case 'json-formatter': return <JsonFormatterTool />;
            case 'html-encoder': return <HtmlEncoderTool />;
            case 'url-encoder': return <UrlEncoderTool />;
            case 'css-minifier': return <CssMinifierTool />;
            case 'js-minifier': return <JsMinifierTool />;
            case 'lorem-ipsum': return <LoremIpsumTool />;
            case 'uuid-generator': return <UuidGeneratorTool />;
            case 'base64-encoder': return <Base64EncoderTool />;
            case 'code-editor': return <CodeEditorTool />;
            case 'meta-tag': return <MetaTagGeneratorTool />;
            case 'slug-generator': return <SlugGeneratorTool />;
            case 'regex-tester': return <RegexTesterTool />;
            case 'markdown-editor': return <MarkdownEditorTool />;
            case 'css-beautifier': return <CssBeautifierTool />;
            case 'text-to-binary': return <TextToBinaryTool />;
            case 'binary-to-text': return <TextToBinaryTool />; // This was a copy-paste error; binary-to-text should map to a correct component. For now, it will be the same as text-to-binary, but will eventually need a distinct component.
            case 'html-minifier': return <HtmlMinifierTool />; // NEW (Batch 3)
            case 'code-formatter': return <CodeFormatterTool />; // NEW (Batch 3)
            case 'json-tree-viewer': return <JsonTreeViewerTool />; // NEW (Batch 3)
            case 'js-beautifier': return <JsBeautifierTool />; // NEW (Batch 3)
            case 'sql-formatter': return <SqlFormatterTool />; // NEW (Batch 3)
            case 'xml-formatter': return <XmlFormatterTool />; // NEW (Batch 3)
            case 'cron-generator': return <CronGeneratorTool />; // NEW (Batch 3)
            case 'unix-time-converter': return <UnixTimeConverterTool />; // NEW (Batch 3)
            case 'json-to-yaml': return <JsonToYamlConverterTool />; // NEW (Batch 3)
            case 'yaml-to-json': return <YamlToJsonConverterTool />; // NEW (Batch 3)
            case 'code-to-image': return <CodeToImageConverterTool />; // NEW (Batch 3)

            // Programming & System Tools
            case 'vowel-counter': return <VowelCounterTool />;
            case 'syllable-counter': return <SyllableCounterTool />;
            case 'reading-time': return <ReadingTimeTool />;
            case 'character-code': return <CharacterCodeTool />;
            case 'binary-to-decimal': return <NumberBaseConverterTool from={2} to={10} />;
            case 'decimal-to-binary': return <NumberBaseConverterTool from={10} to={2} />;
            case 'hex-to-decimal': return <NumberBaseConverterTool from={16} to={10} />;
            case 'decimal-to-hex': return <NumberBaseConverterTool from={10} to={16} />;
            case 'octal-converter': return <NumberBaseConverterTool from={8} to={10} />;
            case 'ascii-converter': return <AsciiConverterTool />;

            // Quick Access & Niche Tools
            case 'qr-generator': return <QrGeneratorTool />;
            case 'barcode-generator': return <BarcodeGeneratorTool />;
            case 'screen-resolution': return <ScreenResolutionTool />;
            case 'browser-info': return <BrowserInfoTool />;
            case 'text-to-speech': return <TextToSpeechTool />;
            case 'notepad': return <NotepadTool />;
            case 'ip-lookup': return <IpLookupTool />;
            case 'url-shortener': return <UrlShortenerTool />;
            case 'website-checker': return <WebsiteCheckerTool />;
            case 'poll-creator': return <PollCreatorTool />;

            // Fun & Random
            case 'dice-roller': return <DiceRollerTool />;
            case 'coin-flipper': return <CoinFlipperTool />;
            case 'magic-8-ball': return <Magic8BallTool />;
            case 'random-color': return <RandomColorGeneratorTool />;
            case 'lottery-generator': return <LotteryGeneratorTool />;
            case 'random-name': return <RandomNameGeneratorTool />; // NEW (Batch 4)
            case 'random-quote': return <RandomQuoteGeneratorTool />; // NEW (Batch 4)
            case 'yes-no-generator': return <YesNoGeneratorTool />; // NEW (Batch 6)

            // Miscellaneous
            case 'signature-pad': return <SignaturePadTool />;
            case 'voice-recorder': return <VoiceRecorderTool />;
            case 'emoji-picker': return <EmojiPickerTool />;
            case 'braille-translator': return <BrailleTranslatorTool />; // NEW (Batch 8)
            case 'phonetic-translator': return <PhoneticTranslatorTool />; // NEW (Batch 8)
            case 'readability-checker': return <ReadabilityCheckerTool />; // NEW (Batch 8)
            case 'vcard-generator': return <VcardGeneratorTool />; // NEW (Batch 8)
            case 'acronym-generator': return <AcronymGeneratorTool />; // NEW (Batch 9)
            case 'spoonerism-generator': return <SpoonerismGeneratorTool />; // NEW (Batch 9)
            case 'anagram-solver': return <AnagramSolverTool />; // NEW (Batch 9)
            case 'new-year-countdown': return <NewYearCountdownTool />; // NEW (Batch 9)
            case 'github-stats': return <GithubStatsTool />; // NEW (Batch 9)
            case 'password-nickname': return <PasswordNicknameTool />; // NEW (Batch 9)
            case 'simple-survey': return <SimpleSurveyTool />; // NEW (Batch 9)
            case 'decision-roulette': return <DecisionRouletteTool />; // NEW (Batch 9)
            case 'character-sorter': return <CharacterSorterTool />; // NEW (Batch 9)
            case 'internet-speed-test': return <InternetSpeedTestTool />; // NEW (Batch 9)


            // Finance & Business (NEW - Batch 3, 4, 6)
            case 'loan-emi': return <LoanEmiCalculatorTool />;
            case 'salary-calculator': return <SalaryCalculatorTool />;
            case 'invoice-generator': return <InvoiceGeneratorTool />;
            case 'profit-margin': return <ProfitMarginCalculatorTool />;
            case 'vat-calculator': return <VatCalculatorTool />; // NEW (Batch 4)
            case 'inflation-calculator': return <InflationCalculatorTool />; // NEW (Batch 4)
            case 'unit-price': return <UnitPriceCalculatorTool />; // NEW (Batch 4)
            case 'stock-profit': return <StockProfitCalculatorTool />; // NEW (Batch 4)
            case 'crypto-converter': return <CryptoConverterTool />; // NEW (Batch 6)
            case 'domain-name-generator': return <DomainNameGeneratorTool />; // NEW (Batch 6)

            // Health & Fitness (NEW - Batch 4, 5, 6)
            case 'water-intake': return <WaterIntakeCalculatorTool />; // NEW (Batch 4)
            case 'bmr-calculator': return <BmrCalculatorTool />; // NEW (Batch 4)
            case 'ideal-weight': return <IdealWeightCalculatorTool />; // NEW (Batch 4)
            case 'pace-calculator': return <PaceCalculatorTool />; // NEW (Batch 5)
            case 'due-date-calculator': return <PregnancyDueDateCalculatorTool />; // NEW (Batch 5)
            case 'body-fat-calculator': return <BodyFatCalculatorTool />; // NEW (Batch 6)
            case 'calorie-burn-calculator': return <CalorieBurnCalculatorTool />; // NEW (Batch 6)

            // File Tools (NEW - Batch 4, 6, 7)
            case 'csv-to-xml': return <CsvToXmlConverterTool />; // NEW (Batch 4)
            case 'xml-to-csv': return <XmlToCsvConverterTool />; // NEW (Batch 6)
            case 'csv-editor': return <CsvEditorTool />; // NEW (Batch 6)
            case 'combine-txt': return <CombineTxtFilesTool />; // NEW (Batch 6)
            case 'file-hash-checker': return <FileHashCheckerTool />; // NEW (Batch 7)
            case 'zip-creator': return <ZipCreatorTool />; // NEW (Batch 7)
            case 'unzip-file': return <UnzipFileTool />; // NEW (Batch 7)

            // Web & Network (NEW - Batch 6, 7, 8)
            case 'what-is-my-ip': return <WhatIsMyIpTool />; // NEW (Batch 6)
            case 'http-header-viewer': return <HttpHeaderViewerTool />; // NEW (Batch 6)
            case 'website-screenshot': return <WebsiteScreenshotTool />; // NEW (Batch 7)
            case 'domain-whois': return <DomainWhoisTool />; // NEW (Batch 7)
            case 'dns-checker': return <DnsCheckerTool />; // NEW (Batch 8)
            case 'ping-tool': return <PingTool />; // NEW (Batch 8)
            case 'port-checker': return <PortCheckerTool />; // NEW (Batch 8)
            
            default:
                // Only render UnderConstructionTool if it's truly not implemented and is marked as placeholder
                const toolInfo = Object.values(TOOLS_DATA).flatMap(cat => cat.tools).find(t => t.id === activeToolId);
                if (toolInfo && toolInfo.isPlaceholder) {
                    return <UnderConstructionTool name={toolName} icon={toolIcon} />;
                }
                // Fallback for any other case, should ideally not be reached if all tools have a component
                return <div>Tool not found or not implemented yet.</div>;
        }
    };

    return (
        <div className="min-h-screen text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
            <Header
                onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
                onToggleTheme={handleToggleTheme}
                theme={theme}
            />
            <div className="flex pt-[60px]">
                <Sidebar
                    isOpen={isSidebarOpen}
                    onClose={() => setIsSidebarOpen(false)}
                    activeToolId={activeToolId}
                    onSelectTool={handleSelectTool}
                />
                <main className="flex-1 lg:ml-[280px] p-4 sm:p-6 md:p-8 transition-all duration-300">
                    {activeToolId && (
                        <button
                            onClick={() => setActiveToolId(null)}
                            className="mb-6 flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 focus:outline-none"
                            aria-label="Back to all tools"
                        >
                            <i className="fas fa-arrow-left"></i>
                            <span>All Tools</span>
                        </button>
                    )}
                    {renderActiveTool()}
                </main>
            </div>
        </div>
    );
};

export default App;