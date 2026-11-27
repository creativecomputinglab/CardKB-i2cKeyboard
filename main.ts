/**
 * CardKB (M5Stack) I2C-Tastatur - kompatibel mit Calliope mini V2 und V3
 * I2C-Adresse: 0x5F, Betriebsspannung: 3.3 V
 */
//% weight=100 color=#0fbc11 icon="\uf11c" block="CardKB"
namespace CardKB {
    const CARDKB_ADDR = 0x5F
 
    /**
     * Liest ein Byte von der Tastatur (0 = keine Taste gedrückt).
     * Das Byte wird vorzeichenbehaftet gelesen, damit Pfeiltasten
     * wie bisher negative Werte liefern (-73 Rechts, -74 Unten,
     * -75 Oben, -76 Links).
     */
    function readRaw(): number {
        let buf = pins.i2cReadBuffer(CARDKB_ADDR, 1, false)
        if (!buf || buf.length < 1) return 0
        return buf.getNumber(NumberFormat.Int8LE, 0)
    }
 
    /**
     * Liest den Zeichencode der gedrückten Taste. 0, wenn keine Taste gedrückt ist.
     */
    //% block="CardKB lese Zeichencode"
    //% blockId=cardkb_readcharcode
    export function readCharcode(): number {
        return readRaw()
    }
 
    /**
     * Liest die gedrückte Taste als Text. Leerer Text, wenn keine
     * Taste gedrückt ist oder eine Sondertaste (Pfeile usw.) kommt.
     */
    //% block="CardKB lese Text"
    //% blockId=cardkb_readstring
    export function readString(): string {
        let c = readRaw()
        if (c > 0) {
            return String.fromCharCode(c)
        }
        return ""
    }
}
 
