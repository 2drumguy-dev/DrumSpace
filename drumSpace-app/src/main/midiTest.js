// easymidi is the library that lets us talk to MIDI devices (like your drum kit)
const easymidi = require('easymidi')

// getInputs() scans your computer for any connected MIDI devices
// and returns them as a list (array)
const inputs = easymidi.getInputs()
console.log('MIDI devices found:', inputs)

// if the list is empty it means no drum kit is plugged in
// so we print a message and stop the script
if (inputs.length === 0) {
  console.log('No drum kit connected - connect your kit and run again!')
  process.exit()
}

// take the first MIDI device from the list and open a connection to it
// inputs[0] means "the first device in the list"
const input = new easymidi.Input(inputs[0])

console.log('Listening for drum hits...')

// this is an "event listener" - it just sits and waits
// every time you hit a drum pad it fires this function
input.on('noteon', function (msg) {

  // msg contains all the info about the hit:
  // note = which pad was hit (each pad has a number)
  // velocity = how hard you hit it (0-127)
  // channel = which MIDI channel it came from
  console.log('HIT! Note:', msg.note, '| Velocity:', msg.velocity, '| Channel:', msg.channel)

})