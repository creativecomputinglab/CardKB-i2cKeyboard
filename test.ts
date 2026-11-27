basic.forever(function () {
    let text = CardKB.readString()
    if (text != "") {
        basic.showString(text)
    }
})
