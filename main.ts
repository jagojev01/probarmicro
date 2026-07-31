input.onButtonPressed(Button.A, function () {
    velocidad = Math.map(PlanetX_Basic.trimpot(PlanetX_Basic.AnalogRJPin.J2), 0, 1023, 0, 100)
    neZha.setMotorSpeed(neZha.MotorList.M2, velocidad)
    neZha.setMotorSpeed(neZha.MotorList.M3, velocidad)
})
input.onButtonPressed(Button.AB, function () {
    neZha.setServoSpeed(neZha.ServoList.S2, velocidad)
})
input.onButtonPressed(Button.B, function () {
    neZha.stopAllMotor()
})
let velocidad = 0
PlanetX_IOT.initWIFI(PlanetX_IOT.DigitalRJPin.J1, BaudRate.BaudRate115200)
PlanetX_IOT.connectWifi("Noar", "Tecnologia154")
if (PlanetX_IOT.wifiState(true)) {
    basic.showIcon(IconNames.Happy)
} else {
    basic.showIcon(IconNames.Sad)
}
basic.forever(function () {
    if (PlanetX_Basic.ultrasoundSensor(PlanetX_Basic.DigitalRJPin.J3, PlanetX_Basic.Distance_Unit_List.Distance_Unit_cm) < 15) {
        PlanetX_Display.ledBrightness(PlanetX_Display.DigitalRJPin.J4, false)
    } else {
        PlanetX_Display.ledBrightness(PlanetX_Display.DigitalRJPin.J4, true)
    }
})
basic.forever(function () {
    if (PlanetX_Basic.Crash(PlanetX_Basic.DigitalRJPin.J2)) {
        music.play(music.tonePlayable(523, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    } else {
        music.stopMelody(MelodyStopOptions.All)
    }
})
basic.forever(function () {
    if (PlanetX_Basic.trackingSensor(PlanetX_Basic.DigitalRJPin.J4, PlanetX_Basic.TrackingStateType.Tracking_State_0)) {
        for (let index = 0; index < 2; index++) {
            music.ringTone(988)
            music.stopAllSounds()
        }
    }
    if (PlanetX_Basic.trackingSensor(PlanetX_Basic.DigitalRJPin.J4, PlanetX_Basic.TrackingStateType.Tracking_State_3)) {
        for (let index = 0; index < 2; index++) {
            music.ringTone(196)
            music.stopAllSounds()
        }
    }
})
basic.forever(function () {
    if (PlanetX_Basic.soilHumidity(PlanetX_Basic.AnalogRJPin.J2) < 30) {
        for (let index = 0; index < 2; index++) {
            basic.clearScreen()
            basic.showString("Seco")
        }
    }
    if (true) {
        for (let index = 0; index < 2; index++) {
            basic.clearScreen()
            basic.showString("Humedo")
        }
    }
})
