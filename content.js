function buildUser(options = {
    username: "テスト",
    ability: "テスト",
    koseiDescription: "テスト",
    koseiName: "テスト",
    englishAbility: "テストできる能力",
    englishKoseiDescription: "テスト",
    englishKoseiName: "テスト",
    rarity: "EX",
    moji: "将",
    unknown1: "QUEST",
    faults: "将軍が暴れすぎることがある",
    faultsEnglish: "The shogun sometimes goes on a rampage",
    message: "遊んでくださり、本当にありがとうございます！！ これからもよろしくお願いします！",
    messageEnglish: "Thank you so much for playing!! I hope you’ll stick around!",
    message2: "じ、実は……このゲームを作ったのは、『かぞえラーメン』や水見式のゲームの開発者なんです！！",
    message2English: "うんち"
}) {
    return `${options.username}|` + 
    `${options.ability}|` + 
    `${options.koseiDescription}|` + 
    `${options.koseiName}|` + 
    `${options.englishAbility}|` + 
    `${options.englishKoseiDescription}|` + 
    `${options.englishKoseiName}|` + 
    `${options.rarity}|` +
    `${options.moji}|` + 
    `${options.unknown1}|` + 
    `${options.faults}|` + 
    `${options.faultsEnglish}|` + 
    `${options.message}|` + 
    `${options.messageEnglish}|` + 
    `${options.message2}|` + 
    `${options.message2English}|`
}

MHA_SRC.splice(0)
MHA_SRC.push(buildUser())