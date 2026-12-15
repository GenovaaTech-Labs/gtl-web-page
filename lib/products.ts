/**
 * Hardware shown on the /shop page. Edit this list to match your real stock —
 * no other file needs to change.
 *
 * Each line uses the `item()` helper:
 *   item(id, name, category, icon, description, [specs], { price, inStock, image })
 *
 * - `id`: unique, URL-safe – don't change it once orders start coming in.
 * - `price`: number in rupees (e.g. { price: 549 }); leave it out to show "Price on request".
 * - `inStock`: { inStock: false } shows "Out of stock" and disables ordering.
 * - `image`: optional path to a file in /public (e.g. { image: "/products/esp32.png" }); an icon is shown otherwise.
 * - `icon`: a key of ICONS in components/Icon.tsx, used when there's no image.
 * - `category`: must be one of PRODUCT_CATEGORIES.
 *
 * ⚠️ This is a starter catalog: remove what you don't stock and add prices before going live.
 */

import type { IconName } from "@/components/Icon";

export const PRODUCT_CATEGORIES = [
  "Development Boards",
  "Sensors",
  "Motors & Drivers",
  "Displays",
  "Communication Modules",
  "Passive Components",
  "Semiconductors & ICs",
  "Switches, Relays & Indicators",
  "Power & Batteries",
  "Prototyping & Tools",
  "Kits",
] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export type Product = {
  id: string;
  name: string;
  category: ProductCategory;
  desc: string;
  specs: string[];
  price: number | null;
  inStock: boolean;
  icon: IconName;
  image?: string;
};

function item(
  id: string,
  name: string,
  category: ProductCategory,
  icon: IconName,
  desc: string,
  specs: string[],
  extra: { price?: number; inStock?: boolean; image?: string } = {},
): Product {
  return { id, name, category, icon, desc, specs, price: extra.price ?? null, inStock: extra.inStock ?? true, image: extra.image };
}

const BOARDS: ProductCategory = "Development Boards";
const SENSORS: ProductCategory = "Sensors";
const MOTORS: ProductCategory = "Motors & Drivers";
const DISPLAYS: ProductCategory = "Displays";
const COMMS: ProductCategory = "Communication Modules";
const PASSIVE: ProductCategory = "Passive Components";
const SEMI: ProductCategory = "Semiconductors & ICs";
const SWITCHES: ProductCategory = "Switches, Relays & Indicators";
const POWER: ProductCategory = "Power & Batteries";
const PROTO: ProductCategory = "Prototyping & Tools";
const KITS: ProductCategory = "Kits";

export const PRODUCTS: Product[] = [
  // ── Development boards ─────────────────────────────────────────────
  item("esp32-devkit", "ESP32 DevKit V1", BOARDS, "cpu", "Dual-core Wi-Fi + Bluetooth board – the go-to for IoT projects.", ["Dual-core 240 MHz", "Wi-Fi & BLE", "30-pin, USB programming"]),
  item("esp8266-nodemcu", "NodeMCU ESP8266", BOARDS, "wifi", "Low-cost Wi-Fi board for simple IoT and home-automation projects.", ["80/160 MHz", "Wi-Fi", "Lua / Arduino"]),
  item("esp32-cam", "ESP32-CAM with OV2640", BOARDS, "camera", "Wi-Fi camera board for surveillance, face detection and Edge AI vision.", ["2 MP camera", "Wi-Fi & BLE", "microSD slot"]),
  item("arduino-uno", "Arduino Uno R3 (compatible)", BOARDS, "microchip", "The classic beginner board for learning electronics and C.", ["ATmega328P", "14 digital / 6 analog I/O", "USB-B cable included"]),
  item("arduino-nano", "Arduino Nano (compatible)", BOARDS, "microchip", "Breadboard-friendly Arduino for compact projects.", ["ATmega328P", "Mini-USB", "Pins soldered"]),
  item("arduino-mega", "Arduino Mega 2560 (compatible)", BOARDS, "microchip", "Lots of I/O for robotics, 3D printers and big projects.", ["ATmega2560", "54 digital / 16 analog I/O", "4 hardware UARTs"]),
  item("stm32-bluepill", "STM32F103 Blue Pill", BOARDS, "microchip", "Low-cost ARM Cortex-M3 board for bare-metal programming.", ["72 MHz Cortex-M3", "64 KB Flash", "Needs ST-Link to program"]),
  item("stm32-blackpill", "STM32F411 Black Pill", BOARDS, "microchip", "ARM Cortex-M4 board for RTOS and DSP work.", ["100 MHz Cortex-M4F", "512 KB Flash", "USB-C"]),
  item("raspberry-pi-5", "Raspberry Pi 5 (4 GB)", BOARDS, "circuit", "Single-board computer for Embedded Linux and Edge AI.", ["Quad-core Cortex-A76", "4 GB RAM", "Dual 4K HDMI"]),
  item("raspberry-pi-pico", "Raspberry Pi Pico", BOARDS, "microchip", "RP2040 microcontroller board – great for C and MicroPython.", ["Dual-core RP2040", "264 KB RAM", "PIO state machines"]),
  item("fpga-board", "FPGA Development Board", BOARDS, "circuit", "Entry-level FPGA board for Verilog / VHDL learning.", ["LEDs, switches & 7-segment", "USB programming", "Expansion headers"]),

  // ── Sensors ────────────────────────────────────────────────────────
  item("hc-sr04", "HC-SR04 Ultrasonic Sensor", SENSORS, "waves", "Distance measurement for obstacle avoidance and level sensing.", ["2 cm – 4 m range", "5 V", "Trigger / echo"]),
  item("pir-hc-sr501", "PIR Motion Sensor (HC-SR501)", SENSORS, "eye", "Detects human movement for security and automatic lighting.", ["Up to 7 m", "Adjustable delay & sensitivity", "Digital output"]),
  item("ir-sensor", "IR Obstacle Sensor Module", SENSORS, "eye", "Infrared proximity sensor for line followers and object counters.", ["2–30 cm adjustable", "Digital output", "3.3–5 V"]),
  item("dht11", "DHT11 Temperature & Humidity Sensor", SENSORS, "thermometer", "Basic temperature and humidity sensor for weather stations.", ["0–50 °C", "20–90% RH", "Single-wire"]),
  item("dht22", "DHT22 Temperature & Humidity Sensor", SENSORS, "thermometer", "Accurate temperature and humidity sensor.", ["-40 to 80 °C", "0–100% RH", "±0.5 °C"]),
  item("ds18b20", "DS18B20 Waterproof Temperature Probe", SENSORS, "thermometer", "Sealed digital temperature probe for liquids and soil.", ["-55 to 125 °C", "1-Wire", "1 m cable"]),
  item("lm35", "LM35 Temperature Sensor", SENSORS, "thermometer", "Analog temperature sensor IC – 10 mV per °C.", ["0–100 °C", "TO-92", "Analog output"]),
  item("ldr", "LDR Light Sensor (pack of 5)", SENSORS, "lightbulb", "Light-dependent resistors for day/night and light-level detection.", ["5 mm", "Pack of 5"]),
  item("soil-moisture", "Soil Moisture Sensor", SENSORS, "droplets", "Measures soil moisture for smart irrigation projects.", ["Analog + digital output", "Corrosion-resistant capacitive version available"]),
  item("rain-sensor", "Rain Drop Sensor Module", SENSORS, "droplets", "Detects rain for automatic wipers, shades and alerts.", ["Analog + digital output", "Adjustable threshold"]),
  item("water-level", "Water Level Sensor", SENSORS, "droplets", "Measures liquid level for tank monitoring.", ["Analog output", "3–5 V"]),
  item("mq2", "MQ-2 Gas / Smoke Sensor", SENSORS, "flame", "Detects LPG, smoke and combustible gases.", ["Analog + digital output", "5 V heater"]),
  item("mq3", "MQ-3 Alcohol Sensor", SENSORS, "flame", "Breath-alcohol detection for drunk-driving prevention projects.", ["Analog + digital output", "5 V heater"]),
  item("mq135", "MQ-135 Air Quality Sensor", SENSORS, "flame", "Detects NH3, CO2, benzene and smoke for air-quality monitors.", ["Analog + digital output", "5 V heater"]),
  item("flame-sensor", "Flame Sensor Module", SENSORS, "flame", "IR flame detector for fire-alarm projects.", ["760–1100 nm", "Digital + analog output"]),
  item("mpu6050", "MPU6050 Accelerometer + Gyroscope", SENSORS, "activity", "6-axis motion sensor for drones, balancing robots and fall detection.", ["3-axis accel + 3-axis gyro", "I2C"]),
  item("max30102", "MAX30102 Heart Rate & SpO2 Sensor", SENSORS, "activity", "Pulse-oximeter sensor for wearable health monitors.", ["Heart rate + SpO2", "I2C", "1.8 / 3.3 V"]),
  item("pulse-sensor", "Pulse Sensor", SENSORS, "activity", "Clip-on heart-rate sensor for beginner health projects.", ["Analog output", "Ear / finger clip"]),
  item("acs712", "ACS712 Current Sensor (20 A)", SENSORS, "zap", "Hall-effect current sensor for energy meters.", ["±20 A", "Analog output", "AC & DC"]),
  item("zmpt101b", "ZMPT101B AC Voltage Sensor", SENSORS, "zap", "Isolated AC mains voltage measurement for smart meters.", ["Up to 250 V AC", "Analog output"]),
  item("bmp280", "BMP280 Pressure Sensor", SENSORS, "gauge", "Barometric pressure and altitude sensor.", ["300–1100 hPa", "I2C / SPI"]),
  item("hall-sensor", "Hall Effect Sensor Module", SENSORS, "magnet", "Detects magnets for RPM counters and door sensors.", ["Digital output", "3.3–5 V"]),
  item("sound-sensor", "Sound Sensor Module", SENSORS, "waves", "Microphone module for clap switches and noise detection.", ["Analog + digital output", "Adjustable sensitivity"]),
  item("load-cell", "Load Cell 5 kg + HX711 Amplifier", SENSORS, "gauge", "Weight measurement for digital scales.", ["5 kg capacity", "24-bit HX711 ADC"]),
  item("fingerprint", "R307 Fingerprint Sensor", SENSORS, "eye", "Optical fingerprint module for biometric attendance and locks.", ["Stores up to 1000 prints", "UART"]),

  // ── Motors & drivers ───────────────────────────────────────────────
  item("sg90", "SG90 Micro Servo Motor", MOTORS, "cog", "Small 180° servo for robot arms, pan-tilt and locks.", ["1.8 kg·cm torque", "180° rotation", "4.8–6 V"]),
  item("mg996r", "MG996R Metal Gear Servo", MOTORS, "cog", "High-torque metal-gear servo for robotic arms.", ["~10 kg·cm torque", "180° rotation", "4.8–7.2 V"]),
  item("bo-motor", "BO Motor with Wheel (pair)", MOTORS, "disc", "Plastic gear motors with wheels for robot cars.", ["3–6 V DC", "Pair with wheels"]),
  item("dc-gear-motor", "DC Geared Motor (12 V, 100 RPM)", MOTORS, "cog", "Metal gearbox motor for heavier robots and conveyors.", ["12 V DC", "100 RPM", "Other RPMs on request"]),
  item("28byj48", "28BYJ-48 Stepper Motor + ULN2003 Driver", MOTORS, "cog", "Small stepper motor for precise positioning.", ["5 V", "Gear ratio 1:64", "Driver board included"]),
  item("nema17", "NEMA 17 Stepper Motor", MOTORS, "cog", "Standard stepper for 3D printers, CNC and plotters.", ["1.8° step", "~4 kg·cm", "4-wire bipolar"]),
  item("vibration-motor", "Coin Vibration Motor (pack of 2)", MOTORS, "activity", "Haptic feedback for wearables and alerts.", ["3 V", "10 mm"]),
  item("dc-fan", "12 V DC Cooling Fan", MOTORS, "fan", "Cooling fan for enclosures and temperature-control projects.", ["12 V", "80 mm"]),
  item("water-pump", "Mini Submersible Water Pump", MOTORS, "droplets", "Small pump for smart irrigation and water dispensers.", ["3–6 V DC", "Tube included"]),
  item("l298n", "L298N Dual Motor Driver", MOTORS, "circuit", "Drives two DC motors or one stepper – used in most robot cars.", ["2 A per channel", "5–35 V", "Built-in 5 V regulator"]),
  item("l293d-shield", "L293D Motor Driver Shield", MOTORS, "circuit", "Arduino shield for 4 DC motors or 2 steppers plus 2 servos.", ["4 DC / 2 stepper", "Plugs onto Uno / Mega"]),
  item("a4988", "A4988 Stepper Driver", MOTORS, "circuit", "Micro-stepping driver for NEMA 17 steppers.", ["Up to 2 A", "1/16 micro-stepping", "Heatsink included"]),
  item("pca9685", "PCA9685 16-Channel Servo Driver", MOTORS, "circuit", "Control up to 16 servos over I2C.", ["16 PWM channels", "12-bit", "I2C"]),

  // ── Displays ───────────────────────────────────────────────────────
  item("lcd-16x2", "16×2 LCD Display with I2C", DISPLAYS, "monitor", "Character LCD with I2C backpack – only 4 wires needed.", ["16×2 characters", "Blue backlight", "I2C adapter soldered"]),
  item("lcd-20x4", "20×4 LCD Display with I2C", DISPLAYS, "monitor", "Larger character LCD for menus and dashboards.", ["20×4 characters", "I2C adapter soldered"]),
  item("oled-096", "0.96\" OLED Display (I2C)", DISPLAYS, "monitor", "Crisp, low-power graphic display for wearables and small UIs.", ["128×64 px", "SSD1306", "I2C"]),
  item("tft-18", "1.8\" Color TFT Display (SPI)", DISPLAYS, "monitor", "Color screen for graphs, images and menus.", ["128×160 px", "ST7735", "SPI"]),
  item("seven-segment", "7-Segment Display (pack of 4)", DISPLAYS, "monitor", "Single-digit common-cathode displays for counters and clocks.", ["0.56\"", "Common cathode", "Pack of 4"]),
  item("tm1637", "TM1637 4-Digit Display Module", DISPLAYS, "monitor", "Ready-made 4-digit clock display – just 2 data wires.", ["4 digits with colon", "2-wire interface"]),
  item("max7219", "MAX7219 8×8 LED Matrix Module", DISPLAYS, "monitor", "Chain-able LED matrix for scrolling text.", ["8×8 red LEDs", "SPI", "Cascadable"]),

  // ── Communication modules ──────────────────────────────────────────
  item("hc05", "HC-05 Bluetooth Module", COMMS, "bluetooth", "Classic Bluetooth serial module for phone-controlled projects.", ["Master / slave", "UART", "~10 m range"]),
  item("nrf24l01", "NRF24L01 2.4 GHz Transceiver", COMMS, "radio", "Low-cost wireless link between two microcontrollers.", ["2.4 GHz", "SPI", "Up to 100 m (PA+LNA version)"]),
  item("lora-sx1278", "LoRa SX1278 Module (433 MHz)", COMMS, "antenna", "Long-range, low-power radio for remote sensor networks.", ["433 MHz", "Several km range", "SPI"]),
  item("sim800l", "SIM800L GSM/GPRS Module", COMMS, "antenna", "Send SMS, make calls and use GPRS from your project.", ["Quad-band 2G", "UART", "Needs 3.7–4.2 V supply"]),
  item("neo6m", "NEO-6M GPS Module", COMMS, "satellite", "GPS receiver for vehicle tracking and location logging.", ["UART", "Antenna included", "1 Hz update"]),
  item("rc522", "RC522 RFID Reader + Tags", COMMS, "radio", "13.56 MHz RFID kit for attendance and access-control systems.", ["SPI", "Card + key-tag included"]),
  item("ir-receiver", "IR Receiver + Remote Kit", COMMS, "radio", "TSOP receiver with remote for TV-remote-controlled projects.", ["38 kHz", "Remote included"]),
  item("rs485", "RS485 to TTL Module", COMMS, "cable", "Long-distance wired serial communication for industrial projects.", ["MAX485", "Up to 1200 m"]),

  // ── Passive components ─────────────────────────────────────────────
  item("resistor-kit", "Resistor Kit (600 pcs, 30 values)", PASSIVE, "sliders", "Assorted ¼ W metal-film resistors from 10 Ω to 1 MΩ.", ["30 values × 20 pcs", "¼ W, 1%", "Labelled storage"]),
  item("resistor-pack", "Resistors ¼ W – pack of 10 (any value)", PASSIVE, "sliders", "Pick any standard value – mention it in your order.", ["¼ W, 1%", "Pack of 10", "Common values: 220 Ω, 1 kΩ, 10 kΩ"]),
  item("ceramic-cap-kit", "Ceramic Capacitor Kit (300 pcs)", PASSIVE, "sliders", "Assorted ceramic capacitors from 10 pF to 100 nF.", ["30 values", "50 V"]),
  item("electrolytic-cap-kit", "Electrolytic Capacitor Kit (120 pcs)", PASSIVE, "sliders", "Assorted electrolytic capacitors from 1 µF to 1000 µF.", ["12 values", "16–50 V"]),
  item("capacitor-pack", "Capacitors – pack of 10 (any value)", PASSIVE, "sliders", "Ceramic or electrolytic – mention value and voltage in your order.", ["Pack of 10", "Common: 100 nF, 10 µF, 100 µF, 1000 µF"]),
  item("potentiometer", "Potentiometer 10 kΩ (pack of 5)", PASSIVE, "sliders", "Rotary pots for volume, brightness and analog input.", ["10 kΩ linear", "Other values on request"]),
  item("preset-kit", "Trimpot / Preset Kit", PASSIVE, "sliders", "Assorted multi-turn and single-turn trim potentiometers.", ["100 Ω – 1 MΩ", "Assorted pack"]),
  item("inductor-kit", "Inductor Kit", PASSIVE, "sliders", "Assorted through-hole inductors for filters and power supplies.", ["1 µH – 1 mH", "Assorted pack"]),
  item("crystal-16mhz", "16 MHz Crystal + 22 pF Capacitors", PASSIVE, "sliders", "Clock crystal set for ATmega and other microcontrollers.", ["16 MHz HC-49", "2 × 22 pF caps"]),

  // ── Semiconductors & ICs ───────────────────────────────────────────
  item("diode-kit", "Diode Kit (1N4007, 1N4148, Zener)", SEMI, "zap", "Rectifier, signal and Zener diodes for power and protection circuits.", ["1N4007, 1N4148", "Zeners 3.3 V – 12 V"]),
  item("transistor-kit", "Transistor Kit (BC547, BC557, 2N2222…)", SEMI, "microchip", "Common NPN/PNP transistors for switching and amplifiers.", ["NPN & PNP", "TO-92", "Assorted pack"]),
  item("mosfet", "IRFZ44N MOSFET (pack of 2)", SEMI, "microchip", "Power MOSFET for switching motors, LED strips and heaters.", ["55 V, 49 A", "TO-220"]),
  item("voltage-regulators", "Voltage Regulators (7805, 7812, LM317)", SEMI, "zap", "Linear regulators for building your own power supply.", ["Fixed 5 V / 12 V", "Adjustable LM317", "TO-220"]),
  item("ams1117", "AMS1117 3.3 V Regulator Module", SEMI, "zap", "Steps 5 V down to 3.3 V for ESP and sensor modules.", ["800 mA", "Module with caps"]),
  item("ne555", "NE555 Timer IC (pack of 5)", SEMI, "microchip", "Classic timer IC for blinkers, PWM and tone generators.", ["DIP-8", "Pack of 5"]),
  item("opamp", "Op-Amp ICs (LM358, LM741)", SEMI, "microchip", "Operational amplifiers for sensor conditioning and comparators.", ["DIP-8", "Dual & single op-amps"]),
  item("logic-ics", "Logic Gate IC Set (74HC series)", SEMI, "microchip", "AND, OR, NOT, NAND, NOR, XOR gates for digital-electronics labs.", ["74HC00/02/04/08/32/86", "DIP-14"]),
  item("shift-register", "74HC595 Shift Register (pack of 5)", SEMI, "microchip", "Expand outputs to drive many LEDs with 3 pins.", ["8-bit SIPO", "DIP-16"]),
  item("optocoupler", "PC817 Optocoupler (pack of 5)", SEMI, "microchip", "Isolates microcontrollers from high-voltage circuits.", ["DIP-4", "Pack of 5"]),
  item("atmega328p", "ATmega328P with Bootloader", SEMI, "microchip", "Arduino chip for building your own standalone boards.", ["DIP-28", "Arduino bootloader"]),
  item("ic-sockets", "IC Socket Set", SEMI, "microchip", "DIP sockets so you never solder an IC directly.", ["8, 14, 16, 28 pin"]),

  // ── Switches, relays & indicators ──────────────────────────────────
  item("relay-1ch", "5 V Relay Module – 1 Channel", SWITCHES, "toggle", "Switch AC appliances from a microcontroller safely.", ["10 A, 250 V AC", "Opto-isolated", "Active-low"]),
  item("relay-4ch", "5 V Relay Module – 4 Channel", SWITCHES, "toggle", "Control four appliances for home-automation projects.", ["4 × 10 A", "Opto-isolated"]),
  item("led-kit", "LED Kit (5 mm, 5 colours, 100 pcs)", SWITCHES, "lightbulb", "Red, green, blue, yellow and white LEDs.", ["5 mm", "100 pcs assorted"]),
  item("rgb-led", "RGB LED (pack of 5)", SWITCHES, "lightbulb", "Common-cathode RGB LEDs for colour-mixing projects.", ["5 mm", "Common cathode"]),
  item("ws2812b", "WS2812B Addressable LED Strip (1 m)", SWITCHES, "lightbulb", "Individually controllable RGB LEDs for lighting effects.", ["60 LEDs / m", "5 V", "Single data pin"]),
  item("buzzer", "Buzzer – Active & Passive (pack of 4)", SWITCHES, "bell", "Sound alerts and simple melodies.", ["5 V", "2 active + 2 passive"]),
  item("push-buttons", "Tactile Push Buttons (pack of 20)", SWITCHES, "toggle", "Breadboard-friendly momentary switches with caps.", ["6×6 mm & 12×12 mm", "Pack of 20"]),
  item("toggle-switches", "Toggle & Slide Switch Set", SWITCHES, "toggle", "On/off switches for power and mode selection.", ["SPDT / SPST", "Assorted"]),
  item("keypad-4x4", "4×4 Matrix Keypad", SWITCHES, "keyboard", "Number keypad for password locks and calculators.", ["16 keys", "8-pin"]),
  item("joystick", "Dual-Axis Joystick Module", SWITCHES, "gamepad", "Analog joystick for robot and game controllers.", ["X/Y analog + push button"]),
  item("rotary-encoder", "Rotary Encoder Module", SWITCHES, "sliders", "Endless knob for menus and precise input.", ["20 steps / rev", "Push button"]),

  // ── Power & batteries ──────────────────────────────────────────────
  item("li-ion-18650", "18650 Li-ion Battery (2600 mAh)", POWER, "battery", "Rechargeable cell for portable and wearable projects.", ["3.7 V", "2600 mAh"]),
  item("battery-holder", "18650 Battery Holder (1S / 2S)", POWER, "battery", "Holders with leads for one or two 18650 cells.", ["1 or 2 cells", "Wire leads"]),
  item("tp4056", "TP4056 Li-ion Charger Module", POWER, "battery", "USB-C charging board with battery protection.", ["1 A charge", "Over-discharge protection"]),
  item("battery-9v", "9 V Battery + Snap Connector", POWER, "battery", "For quick Arduino and circuit testing.", ["9 V", "Snap with DC jack lead"]),
  item("lm2596", "LM2596 Buck Converter", POWER, "zap", "Adjustable step-down converter – up to 3 A.", ["4–40 V in", "1.25–37 V out", "3 A"]),
  item("mt3608", "MT3608 Boost Converter", POWER, "zap", "Adjustable step-up converter for battery projects.", ["2–24 V in", "Up to 28 V out", "2 A"]),
  item("breadboard-psu", "Breadboard Power Supply Module", POWER, "plug", "Plugs onto a breadboard and gives 3.3 V and 5 V rails.", ["3.3 V / 5 V selectable", "DC jack + USB input"]),
  item("adapter-12v", "12 V 2 A DC Adapter", POWER, "plug", "Wall adapter for motors, LED strips and relays.", ["12 V 2 A", "5.5 mm DC jack"]),
  item("power-supply-5v", "5 V 3 A USB-C Power Supply", POWER, "plug", "Reliable adapter for Raspberry Pi and dev boards.", ["5 V 3 A", "USB-C"]),
  item("solar-panel", "Mini Solar Panel (6 V)", POWER, "zap", "Small solar panel for solar-powered IoT nodes.", ["6 V", "~1 W"]),

  // ── Prototyping & tools ────────────────────────────────────────────
  item("breadboard-830", "Breadboard 830 Points", PROTO, "circuit", "Full-size solderless breadboard for prototyping.", ["830 tie points", "Power rails"]),
  item("breadboard-400", "Breadboard 400 Points", PROTO, "circuit", "Half-size breadboard for small circuits.", ["400 tie points"]),
  item("jumper-wires", "Jumper Wire Set (120 pcs)", PROTO, "cable", "M-M, M-F and F-F jumper wires.", ["3 × 40 pcs", "20 cm"]),
  item("zero-pcb", "Zero PCB / Dot Board (pack of 5)", PROTO, "circuit", "Perfboards for making permanent circuits.", ["Assorted sizes", "Pack of 5"]),
  item("header-pins", "Male & Female Header Pins", PROTO, "ruler", "Berg strips for modules and shields.", ["40-pin strips", "Male + female"]),
  item("screw-terminals", "Screw Terminal Blocks (pack of 10)", PROTO, "plug", "PCB terminals for secure wire connections.", ["2 & 3 pin", "5.08 mm pitch"]),
  item("soldering-iron", "Soldering Iron Kit (60 W)", PROTO, "wrench", "Temperature-adjustable iron with stand and solder wire.", ["60 W adjustable", "Stand, wire, spare tips"]),
  item("solder-wire", "Solder Wire + Flux", PROTO, "wrench", "Lead-tin solder wire with flux paste.", ["0.8 mm", "Flux included"]),
  item("multimeter", "Digital Multimeter", PROTO, "gauge", "Measure voltage, current, resistance and continuity.", ["DC/AC volts & current", "Continuity buzzer"]),
  item("wire-stripper", "Wire Stripper & Cutter", PROTO, "wrench", "Strip and cut wires cleanly.", ["Multi-gauge"]),
  item("usb-ttl", "USB to TTL Adapter (CP2102)", PROTO, "cable", "Program and debug boards over UART – rescues ESP32s with dead USB chips.", ["3.3 V / 5 V", "TX, RX, DTR"]),
  item("st-link", "ST-Link V2 Programmer", PROTO, "cable", "Programmer and debugger for STM32 boards.", ["SWD", "USB"]),
  item("usb-cables", "USB Data Cables (Micro / Type-C / Type-B)", PROTO, "cable", "Proper data cables – not charge-only.", ["Micro-USB, USB-C, USB-B"]),

  // ── Kits ───────────────────────────────────────────────────────────
  item("arduino-starter-kit", "Arduino Starter Kit", KITS, "package", "Uno board with breadboard, LEDs, sensors, motors and components – 30+ experiments.", ["Arduino Uno + cable", "Sensors, LEDs, servo", "Breadboard & wires"]),
  item("iot-starter-kit", "ESP32 IoT Starter Kit", KITS, "package", "ESP32 with sensors, relay and display – everything for the IoT course.", ["ESP32 board", "10+ sensors & modules", "OLED, relay, breadboard"]),
  item("robot-car-kit", "2WD / 4WD Robot Car Kit", KITS, "package", "Chassis, motors, wheels and driver for line-follower and obstacle-avoider robots.", ["Chassis + BO motors", "L298N driver", "Battery holder"]),
  item("sensor-kit-37", "37-in-1 Sensor Kit", KITS, "package", "A box of 37 popular sensor modules for experimenting.", ["37 modules", "Storage box"]),
  item("embedded-c-kit", "Embedded C Learning Kit", KITS, "package", "Microcontroller board with LEDs, buttons, display and buzzer for hands-on labs.", ["MCU board", "LCD display", "Lab exercise guide"]),
  item("component-kit", "Electronic Component Starter Kit", KITS, "package", "Resistors, capacitors, LEDs, transistors, diodes and ICs in one box – ideal for ECE students.", ["500+ parts", "Storage box"]),
];

/** "₹1,299" or "Price on request". */
export function formatPrice(price: number | null): string {
  return price === null
    ? "Price on request"
    : new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price);
}
