# Clock

Four tabs in the toolbar: World Clock, Alarms, Stopwatch, Timers (cmd+1 to cmd+4). The toolbar's Add menu button adds to whichever tab is open. Check which tab is selected (its value is 1) before reading anything.

## Timers
- Clock keeps several timers at once, each with its own label. Running ones are listed under Active; finished ones under Recents.
- A recent length starts again with one click: each row under Recents ("five minutes", "twenty minutes") starts that timer. Use one when it matches the request exactly.
- For a new length, use the picker (identifier TimePicker, its value shows the whole length, e.g. 00:05:00). It has three sliders: hours, minutes, seconds.
  - Split the request first: 90 seconds is 0 h 1 min 30 s; 2.5 hours is 2 h 30 min 0 s. One timer goes up to 23:59:59; for longer, tell the user.
  - Click a slider, then type its number (at most two digits). Setting the slider's value directly may not stick.
  - Check the picker's value reads the length you meant before pressing Start.
- The text field under the picker is the label ("Pasta"): fill it in when the user named the timer. The pop-up next to it is the sound.
- Start is the button with identifier PauseResumeButton (it says Pause or Resume once running). Cancel ends a timer.
- Say the exact length you set and that it will ring.

## Alarms
- Add (in the toolbar, on the Alarms tab) opens the new-alarm sheet; an existing alarm opens with a double click or its Edit alarm… menu item.
- In the sheet: the time field (set it in the same format it already shows, e.g. "07:30"; AM/PM follows), Repeat (Never, Workdays, Non-Workdays or Custom days), Label, Sound and Snooze. Save to keep it.
- Each alarm in the list has a switch to turn it on or off. Ask before deleting an alarm or turning one off, and say the exact time you set.
- Bedtime alarms belong to the sleep schedule: leave them alone unless asked.

## Stopwatch
- One Start/Stop button and one Lap/Reset button. Before pressing anything, read which it says: Stop means it is running.
- Lap adds a row (Lap No., Split, Total); Reset clears it, so ask first when laps are showing.
- The Analog/Digital view only changes how it looks.

## World Clock
- Each clock's name holds the city, its time and offset ("Amsterdam, 11:02, Daytime, +0 HRS"): read times from the list instead of opening anything.
- Add opens Choose a City: type the city in its search field, then click the city's name. A city already in the list needs no adding.
- The world map repeats the cities and can lag behind: trust the list.
- Remove a city with its Delete clock menu item. There is a limit on clocks ("Too many world clocks"): then ask which to remove.
