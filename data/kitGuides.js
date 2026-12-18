// Instruction manuals for the Aurolynx kits, keyed by the slug in kits.js.
// Each section is a title and a list of parts. A part can
// have a label, text, a list of items and a table (first row is the header).
export const kitGuides = {
  electricity: [
    {
      title: "Meet the battery, the filament bulb and the switch",
      parts: [
        {
          label: "Battery",
          text: "A battery has two ends. One end has a plus sign (+). This is called the positive end. The other end has a minus sign (−). This is called the negative end. One cell gives 1.5 volts of electricity. 2 cells put together in a battery holder give 3 volts. The battery runs most of your communication and entertainment devices.",
        },
        {
          label: "Filament bulb",
          text: "A bulb is a small glass light. Inside the bulb there is a very thin wire called a filament. When electricity goes through it, it becomes hot and starts to glow. That is why the bulb gives light. The filament bulb is now vintage, replaced by the LED bulb. However, it helps to know the beginning and the progress we have made.",
        },
        {
          label: "Switch",
          text: "A switch is a small button. It helps us turn electricity ON and OFF. A small metal piece connects the two terminals to allow electricity to flow. When you press the switch, electricity can move across from one end to the other.",
        },
      ],
    },
    {
      title: "Glowing Bulb Fun",
      parts: [
        {
          label: "What you will learn",
          text: "Electricity needs a round path to work.",
        },
        {
          label: "What to do",
          items: [
            "Use the connecting leads with crocodile clips to connect the battery to switch terminal A and terminal C. (Terminals are just metal screws used to make electrical connections.)",
            "Connect the filament bulb to switch terminal B using the crocodile clip leads.",
            "Complete the circuit by connecting the other end of the filament bulb back to terminal C, where the battery is connected.",
            "Press the switch.",
          ],
        },
        {
          label: "What you see",
          text: "The bulb glows! Press the switch again and the bulb turns off.",
        },
        {
          label: "What this means",
          text: "When the switch is pressed, the electrical path is completed and electricity flows. This is called a closed circuit. When you press the switch again, it disconnects terminals A and B, so no electricity flows.",
        },
      ],
    },
    {
      title: "Understand the Switch",
      parts: [
        {
          label: "What you will learn",
          text: "A switch controls the flow of electricity.",
        },
        {
          label: "What to do",
          items: [
            "Make the same connections as in Glowing Bulb Fun.",
            "Press the switch: the bulb turns ON.",
            "Release the switch: the bulb turns OFF.",
          ],
        },
        {
          label: "What this means",
          text: "A switch opens and closes the path for electricity.",
        },
        {
          label: "A secret",
          text: "A switch works by connecting a small metal piece to the two terminals inside it. This is how switches in your home work! A switch also saves you from touching wires that carry electricity.",
        },
      ],
    },
    {
      title: "Open and Closed Circuit",
      parts: [
        {
          label: "What you will learn",
          text: "Electricity flow stops if the path is broken.",
        },
        {
          label: "What to do",
          items: [
            "Make the bulb glow as in Glowing Bulb Fun.",
            "Now disconnect one connecting lead, for example from terminal C, to break the circle.",
          ],
        },
        { label: "What you see", text: "The bulb turns OFF." },
        {
          label: "What this means",
          text: "Electricity needs a full circle to move: a path to return where it came from. If the circle is broken, it is called an open circuit.",
        },
      ],
    },
    {
      title: "Test Conductors (things that let electricity flow)",
      parts: [
        {
          label: "What you will learn",
          text: "Some materials allow electricity to flow.",
        },
        {
          label: "What to do",
          text: "Connect the wires as shown in your printed manual. With the circuit open, place each test material between the two free crocodile clips and reconnect the clips through the material to test it.",
          items: ["Coin", "Metal keys", "Aluminium foil"],
        },
        {
          label: "What you see",
          text: "The bulb glows with metal objects such as a coin.",
        },
        {
          label: "What this means",
          text: "Metal lets electricity pass. These materials are called conductors.",
        },
      ],
    },
    {
      title: "Test Insulators (things that stop electricity)",
      parts: [
        {
          label: "What you will learn",
          text: "Some materials do not allow electricity to pass.",
        },
        {
          label: "What to do",
          text: "With the circuit open, place each test material between the two free crocodile clips and reconnect the clips through the material.",
          items: ["Paper", "Plastic", "Wood"],
        },
        { label: "What you see", text: "The bulb does NOT glow." },
        {
          label: "What this means",
          text: "These materials do not allow electricity to pass. They are called insulators.",
        },
      ],
    },
    {
      title: "LED",
      parts: [
        {
          text: "An LED (light-emitting diode) is a two-terminal semiconductor diode that glows when current passes through it in one direction.",
          items: [
            "Anode (+): the positive terminal, usually the longer leg.",
            "Cathode (− / K): the negative terminal, usually the shorter leg.",
          ],
        },
        {
          label: "What to do",
          items: [
            "Connect the anode of the LED to the switch, and the cathode to the negative connection through terminal C.",
            "Turn the switch ON. The LED glows.",
            "Reverse the anode and cathode connections. The LED does not glow.",
          ],
        },
        {
          label: "What you see",
          text: "The LED glows when its anode is connected to the positive supply through the switch and its cathode to the negative supply through terminal C.",
        },
        {
          label: "What this means",
          text: "An LED has polarity, which means it must be connected the correct way to work. LED bulbs and tubes use much less power, which is why they have replaced our old friend, the filament bulb.",
        },
      ],
    },
    {
      title: "Bulb connections work both ways",
      parts: [
        {
          label: "What you will learn",
          text: "A bulb glows when connected to the battery either way.",
        },
        {
          label: "What to do",
          items: [
            "Use the filament bulb for this experiment.",
            "Reconnect the battery leads with the positive and negative connections reversed.",
            "Turn the switch ON.",
          ],
        },
        { label: "What you see", text: "The bulb still glows." },
        {
          label: "What this means",
          text: "The filament bulb works with either battery polarity. An LED is different: it glows only when the anode is connected to positive and the cathode to negative.",
        },
      ],
    },
  ],

  "seven-segment-display": [
    {
      title: "Instructions",
      parts: [
        {
          label: "Note",
          text: "All black switch caps are initially fitted on the switch terminals. Remove all the caps before you begin.",
        },
        {
          items: [
            "Connect the trainer board to a 9V DC battery and switch ON the power.",
            "Identify the eight switches marked A, B, C, D, E, F, G and DP. Each one corresponds to an LED in the 7-segment display.",
            "Place the switch caps on the required switches to turn the corresponding LED segments ON.",
            "Observe the 7-segment display and identify the LEDs that are switched ON.",
            "Add more switch caps to the terminals and observe the numbers formed.",
            "Change the switch positions to display the numbers from 0 to 9.",
          ],
        },
        { label: "Challenge", text: "How many numbers can you display?" },
      ],
    },
    {
      title: "Cheat code: numbers 0 to 9",
      parts: [
        {
          table: [
            ["Number", "Switches ON"],
            ["0", "A B C D E F"],
            ["1", "B C"],
            ["2", "A B D E G"],
            ["3", "A B C D G"],
            ["4", "B C F G"],
            ["5", "A C D F G"],
            ["6", "A C D E F G"],
            ["7", "A B C"],
            ["8", "A B C D E F G"],
            ["9", "A B C D F G"],
          ],
        },
      ],
    },
  ],

  "electronics-components": [
    {
      title: "Experiment 1: Filament Bulb",
      parts: [
        {
          label: "Theory",
          text: "A filament bulb produces light when electric current heats its thin internal wire (the filament) until it glows. It converts electrical energy into light and heat. A filament bulb has no polarity.",
        },
        {
          label: "Connection steps",
          items: [
            "Connect the battery +6 V terminal to either terminal of the bulb using a banana lead.",
            "Connect the bulb's other terminal to battery 0 V / GND using the second lead.",
            "Observe the bulb glowing. Now swap the two leads at the bulb and observe again.",
          ],
        },
        {
          label: "What you learn",
          text: "The bulb glows with either connection direction. It is not polarity-sensitive.",
        },
        {
          label: "Observation",
          text: "The bulb should glow in both connection directions.",
        },
      ],
    },
    {
      title: "Experiment 2: LED",
      parts: [
        {
          label: "Theory",
          text: "LED means Light Emitting Diode. It produces light when current flows through it in the correct direction. The Anode is the positive (+) side and the Cathode is the negative (−) side.",
        },
        {
          label: "Connection steps",
          items: [
            "Connect battery +6 V to the LED Anode (+) (red terminal).",
            "Connect the LED Cathode (−) (black terminal) to battery 0 V / GND.",
            "Observe the LED glowing. Reverse the two LED connections and observe what happens.",
          ],
        },
        {
          label: "What you learn",
          text: "An LED has polarity. It must be connected in the correct direction to glow. The trainer has a current-limiting resistor fitted on its underside.",
        },
        {
          label: "Observation",
          text: "The LED glows with the correct polarity and does not glow when reversed.",
        },
      ],
    },
    {
      title: "Experiment 3: Buzzer",
      parts: [
        {
          label: "Theory",
          text: "A buzzer converts electrical energy into sound. Buzzers are used in alarms, toys and warning systems to produce an audible alert. The buzzer has positive (+) and negative (−) terminals.",
        },
        {
          label: "Connection steps",
          items: [
            "Connect battery +6 V to the buzzer + terminal.",
            "Connect the buzzer − terminal to battery 0 V / GND.",
            "Listen to the sound produced.",
          ],
        },
        {
          label: "What you learn",
          text: "The buzzer has polarity. Follow the + and − markings when connecting it.",
        },
        {
          label: "Observation",
          text: "The buzzer should produce sound when connected with the correct polarity.",
        },
      ],
    },
    {
      title: "Experiment 4A: Charge the Capacitor",
      parts: [
        {
          label: "Theory",
          text: "A capacitor stores electrical charge and can release that stored energy to operate a component. The trainer uses a 1000 µF, 25 V electrolytic capacitor. 1000 µF is its capacitance; 25 V is its maximum rated working voltage.",
        },
        {
          label: "Connection steps",
          items: [
            "Connect battery +6 V to capacitor + (red terminal).",
            "Connect capacitor − (black terminal) to battery 0 V / GND.",
            "Allow the capacitor to charge, then disconnect both leads from the battery before using the stored charge.",
          ],
        },
        {
          label: "What you learn",
          text: "The capacitor stores electrical charge. It is polarised, so its positive and negative terminals must not be reversed.",
        },
        {
          label: "Observation",
          text: "The capacitor is charged. We will use the charge in the next experiment.",
        },
      ],
    },
    {
      title: "Experiment 4B: Capacitor to LED",
      parts: [
        {
          label: "Theory",
          text: "A charged capacitor can release its stored electrical energy through a connected load. As the capacitor discharges, the current and voltage available to the LED decrease.",
        },
        {
          label: "Connection steps",
          items: [
            "First charge the capacitor as shown in Experiment 4A, then disconnect it from the battery.",
            "Connect capacitor + to LED Anode (+).",
            "Connect LED Cathode (−) to capacitor −.",
            "Observe the LED glow briefly and gradually fade.",
          ],
        },
        {
          label: "What you learn",
          text: "The LED uses the energy stored in the capacitor. Its light fades as the capacitor discharges.",
        },
        { label: "Important", text: "Do not make any other connections." },
      ],
    },
    {
      title: "Experiment 4C: Capacitor to Buzzer",
      parts: [
        {
          label: "Theory",
          text: "The capacitor can also release its stored energy to a buzzer. The buzzer converts this electrical energy into sound while the capacitor discharges.",
        },
        {
          label: "Connection steps",
          items: [
            "Charge the capacitor as shown in Experiment 4A, then disconnect it from the battery.",
            "Connect capacitor + to buzzer +.",
            "Connect buzzer − to capacitor −.",
            "Listen as the buzzer sounds briefly and then stops.",
          ],
        },
        {
          label: "What you learn",
          text: "A capacitor can temporarily power different loads, such as an LED or a buzzer.",
        },
        {
          label: "Observation",
          text: "The capacitor discharges in a short while and needs to be recharged for further use.",
        },
      ],
    },
    {
      title: "Experiment 5: Diode and Filament Bulb",
      parts: [
        {
          label: "Theory",
          text: "A diode allows current to flow in one direction and blocks it in the opposite direction. Think of it as a one-way policeman for electricity. The Anode is the side connected towards battery positive. The Cathode is identified by the band on the diode.",
        },
        {
          label: "Connection steps",
          items: [
            "Connect battery +6 V to the diode Anode.",
            "Connect the diode Cathode (banded end) to one terminal of the filament bulb.",
            "Connect the bulb's other terminal to battery 0 V / GND.",
            "Observe the bulb glowing. Reverse the diode connections and observe again.",
          ],
        },
        {
          label: "What you learn",
          text: "The diode allows current in its forward direction. When reversed, it blocks current and the bulb goes off. The bulb acts as the load and indicator.",
        },
        {
          label: "Observation",
          text: "The band on the diode marks its Cathode.",
        },
      ],
    },
    {
      title: "Experiment 6: Resistance and LED Brightness",
      parts: [
        {
          label: "Theory",
          text: "A resistor opposes the flow of electric current. Resistance is measured in ohms (Ω). The trainer provides three resistance values. With the same supply and LED, a lower resistance allows more current to flow than a higher resistance.",
        },
        {
          label: "Connection steps",
          items: [
            "Connect battery +6 V to the common green resistor terminal, and the LED Cathode (−) directly to battery 0 V / GND.",
            "Connect the 470 Ω yellow output terminal to the LED Anode (+).",
            "Observe the LED brightness.",
            "Reconnect the LED Anode to the other two resistances and observe the brightness decrease.",
          ],
        },
        {
          label: "What you learn",
          text: "470 Ω is the lowest resistance on the trainer, so it gives the brightest LED. 2.2 kΩ is the highest, so it makes the LED dimmest.",
        },
        {
          label: "Observation",
          text: "Use only one yellow resistor output at a time.",
        },
      ],
    },
  ],

  "robot-car": [
    {
      title: "Learn about the components",
      parts: [
        {
          label: "IR sensor module",
          text: "Sends out infrared (IR) light and detects the light reflected from a hand or obstacle.",
        },
        {
          label: "2N2222 transistor",
          text: "A small signal switch (inverter). Turns HIGH to LOW and LOW to HIGH.",
        },
        {
          label: "MOSFET (IRFZ44N)",
          text: "An electronic switch that can handle higher current to drive the motor.",
        },
        {
          label: "10KΩ resistor",
          items: [
            "In series with IR OUT (limits current).",
            "From +V to Collector (pull-up, keeps the collector HIGH when the transistor is OFF).",
          ],
        },
      ],
    },
    {
      title: "Basic connections",
      parts: [
        {
          label: "Already made in the RoboCar",
          items: ["Power supply's + (red wire) to the switch."],
        },
        {
          label: "Make these connections",
          items: [
            "Connect the switch's other free terminal to the +V supply rail on the PCB.",
            "Connect the power supply's − (black wire) to the −V supply rail on the PCB.",
            "Connect the two wires coming from the DC motor to the two terminals shown in your printed manual.",
          ],
        },
      ],
    },
    {
      title: "Terminal functions",
      parts: [
        {
          table: [
            ["Terminal", "Connected to"],
            ["+V (6 V)", "Battery positive (power supply)"],
            ["GND (0 V)", "Battery negative (common ground)"],
            ["B (Base)", "IR OUT (through 10K), for Follow Me / Run Away mode"],
            ["C (Collector)", "MOSFET Gate (G), for Follow Me / Run Away mode"],
            ["G (Gate)", "IR OUT (through 10K), for Obstacle mode"],
            [
              "Motor terminals",
              "DC motor (swap the two wires to reverse direction)",
            ],
          ],
        },
      ],
    },
    {
      title: "Mode 1: Obstacle Detecting",
      parts: [
        {
          label: "What to do",
          items: [
            "Connect one end of a wire to the IR sensor's output (O) terminal and the other end to the MOSFET's Gate (G) terminal.",
            "Press the switch to switch ON the car.",
            "When you bring an obstacle in front of the car, it will stop. It will run again once there is no obstacle.",
          ],
        },
        {
          label: "Working",
          table: [
            ["Condition", "IR OUT", "MOSFET", "Motor"],
            ["No obstacle (clear)", "HIGH", "ON", "Runs"],
            ["Obstacle detected", "LOW", "OFF", "Stops"],
          ],
        },
      ],
    },
    {
      title: "Mode 2: Follow Me",
      parts: [
        {
          label: "What to do",
          items: [
            "Connect one end of a wire to the IR sensor's output (O) terminal and the other end to the transistor's Base (B) terminal.",
            "Connect one end of another wire to the transistor's Collector (C) terminal and the other end to the MOSFET's Gate (G) terminal.",
            "Press the switch to switch ON the car.",
            "When you bring your hand in front of the car, it will run and follow your hand. When you remove your hand, it will stop.",
          ],
        },
        {
          label: "Working",
          table: [
            ["Condition", "IR OUT", "2N2222", "MOSFET", "Motor"],
            ["No hand (clear)", "HIGH", "ON", "OFF", "Stops"],
            ["Hand detected", "LOW", "OFF", "ON", "Runs"],
          ],
        },
      ],
    },
    {
      title: "Mode 3: Run Away From Me",
      parts: [
        {
          label: "What to do",
          items: [
            "Use the same connections as in Mode 2.",
            "Reverse the connections of the DC motor (check your printed manual).",
            "Press the switch to switch ON the car.",
            "Now, if you place your hand in front of the car, it will run away from you. When you remove your hand, it will stop.",
          ],
        },
        {
          label: "Working",
          table: [
            ["Condition", "IR OUT", "2N2222", "MOSFET", "Motor"],
            ["No hand (clear)", "HIGH", "ON", "OFF", "Stops"],
            ["Hand detected", "LOW", "OFF", "ON", "Runs away"],
          ],
        },
        {
          label: "Note",
          text: "The PCB layout, copper tracks and component positions are exactly as in your kit.",
        },
      ],
    },
  ],
};
