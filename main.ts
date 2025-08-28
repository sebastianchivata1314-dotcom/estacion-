let humedad = 0
let temperatura = 0
let luz = 0
input.onButtonPressed(Button.A, function () {
    humedad = pins.analogReadPin(AnalogPin.P0)
    // Humedad
    basic.showIcon(IconNames.Umbrella)
    basic.showNumber(humedad)
})
input.onButtonPressed(Button.AB, function () {
    temperatura = pins.analogReadPin(AnalogPin.P2)
    // Temperatura
    basic.showIcon(IconNames.House)
    basic.showNumber(temperatura)
})
input.onButtonPressed(Button.B, function () {
    luz = pins.analogReadPin(AnalogPin.P1)
    // Luz
    basic.showIcon(IconNames.Square)
    basic.showNumber(luz)
})
