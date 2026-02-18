/**
 * Translations object for the Little Music Connoisseur app.
 * Contains all user-facing text in English and Chinese.
 */

export type Language = "en" | "zh";

export const translations = {
  en: {
    // Screen 1 - Home
    title: "Little Music Connoisseur",
    subtitle: "Discover beautiful piano music by listening",
    startButton: "Start Listening",
    roundsLabel: "Number of Rounds",

    // Student selector
    whatsYourName: "What's your name?",
    enterNamePlaceholder: "Enter your name...",
    continueButton: "Continue",
    recentStudents: "Or select a recent student:",
    welcomeBack: "Welcome back",

    // Screen 2 - Play
    backButton: "Back",
    roundIndicator: "Round {current} of {total}",
    playButton: "Play",
    likeButton: "I like this one",
    currentFavorite: "Current Favorite",

    // Screen 3 - Results
    yourFavorite: "Your Favorite!",
    aboutComposer: "About the Composer",
    aboutPiece: "About This Piece",
    playAgain: "Play Again",
    savedToProfile: "Saved to your profile!",

    // Placeholder content for piece cards
    composerPlaceholder: "Composer Name",
    piecePlaceholder: "Piece Title",
  },
  zh: {
    // Screen 1 - Home
    title: "小小音乐鉴赏家",
    subtitle: "通过聆听发现美妙的钢琴音乐",
    startButton: "开始聆听",
    roundsLabel: "游戏轮数",

    // Student selector
    whatsYourName: "你叫什么名字？",
    enterNamePlaceholder: "输入你的名字...",
    continueButton: "继续",
    recentStudents: "或选择最近的学生：",
    welcomeBack: "欢迎回来",

    // Screen 2 - Play
    backButton: "返回",
    roundIndicator: "第 {current} 轮，共 {total} 轮",
    playButton: "播放",
    likeButton: "我喜欢这个",
    currentFavorite: "当前最爱",

    // Screen 3 - Results
    yourFavorite: "你的最爱！",
    aboutComposer: "关于作曲家",
    aboutPiece: "关于这首曲子",
    playAgain: "再玩一次",
    savedToProfile: "已保存到你的档案！",

    // Placeholder content for piece cards
    composerPlaceholder: "作曲家名字",
    piecePlaceholder: "曲目名称",
  },
} as const;

export type TranslationKey = keyof typeof translations.en;

/**
 * Helper function to replace placeholders in translation strings.
 * Example: formatText("Round {current} of {total}", { current: 1, total: 5 })
 * Returns: "Round 1 of 5"
 */
export function formatText(
  template: string,
  values: Record<string, string | number>
): string {
  return template.replace(/{(\w+)}/g, (_, key) => String(values[key] ?? key));
}
