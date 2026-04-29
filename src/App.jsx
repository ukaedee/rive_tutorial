import { useState } from 'react'
import {
  Fit,
  Layout,
  useRive,
  useViewModel,
  useViewModelInstance,
  useViewModelInstanceBoolean,
  useViewModelInstanceTrigger,
  useViewModelInstanceColor,
  useViewModelInstanceString,
  useViewModelInstanceNumber,
  useViewModelInstanceArtboard,
} from '@rive-app/react-canvas'
import './App.css'

const buttonArtboard = 'buttonArtboard'
const buttonRootViewModel = 'buttonRootViewModel'
const buttonStateMachine = 'buttonStateMachine'
const rivePath = '/riv/tutorial_try.riv'
const isHoverPath = 'isHover'
const isIconMovePath = 'isIconMove'
const pressPath = 'press'
const primaryPath = 'primary'
const buttonNamePath = 'buttonName'
const numPath = 'num'
const iconPath = 'icon'

const iconOptions = ['icon_star', 'icon_cart', 'icon_send', 'icon_lock']

function App() {
  const { RiveComponent, rive } = useRive({
    src: rivePath,
    artboard: buttonArtboard,
    stateMachines: buttonStateMachine,
    autoplay: true,
    layout: new Layout({ fit: Fit.Contain }),
  })

  const viewModel = useViewModel(rive, { name: buttonRootViewModel })
  const viewModelInstance = useViewModelInstance(viewModel, {
    useDefault: true,
    rive,
  })
  const hoverBinding = useViewModelInstanceBoolean(isHoverPath, viewModelInstance)
  const iconMoveBinding = useViewModelInstanceBoolean(isIconMovePath, viewModelInstance)
  const pressBinding = useViewModelInstanceTrigger(pressPath, viewModelInstance)
  const primaryBinding = useViewModelInstanceColor(primaryPath, viewModelInstance)
  const buttonNameBinding = useViewModelInstanceString(buttonNamePath, viewModelInstance)
  const numBinding = useViewModelInstanceNumber(numPath, viewModelInstance)
  const iconBinding = useViewModelInstanceArtboard(iconPath, viewModelInstance)

  const [selectedIcon, setSelectedIcon] = useState('icon_star')

  const hoverValue = hoverBinding.value ?? false
  const iconMoveValue = iconMoveBinding.value ?? false
  const primaryValue = primaryBinding.value ?? 0xff000000
  const buttonNameValue = buttonNameBinding.value ?? ''
  const numValue = numBinding.value ?? 0

  // RiveのColor（ARGB 32bit整数）をHEXに変換
  const colorToHex = (color) => {
    const r = (color >> 16) & 0xff
    const g = (color >> 8) & 0xff
    const b = color & 0xff
    return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`
  }

  // HEXをRiveのColor（ARGB 32bit整数）に変換
  const hexToColor = (hex) => {
    const r = parseInt(hex.slice(1, 3), 16)
    const g = parseInt(hex.slice(3, 5), 16)
    const b = parseInt(hex.slice(5, 7), 16)
    return 0xff000000 | (r << 16) | (g << 8) | b
  }

  const handleToggleHover = () => {
    hoverBinding.setValue(!hoverValue)
  }

  const handleToggleIconMove = () => {
    iconMoveBinding.setValue(!iconMoveValue)
  }

  const handlePress = () => {
    pressBinding.trigger()
  }

  const handlePrimaryChange = (e) => {
    primaryBinding.setValue(hexToColor(e.target.value))
  }

  const handleButtonNameChange = (e) => {
    buttonNameBinding.setValue(e.target.value)
  }

  const handleNumChange = (e) => {
    numBinding.setValue(Number(e.target.value))
  }

  const handleIconChange = (e) => {
    const newIcon = e.target.value
    setSelectedIcon(newIcon)
    const artboard = rive?.getArtboard(newIcon)
    if (artboard) {
      iconBinding.setValue(artboard)
    }
  }

  return (
    <main className="app">
      <h1>Rive Data Binding</h1>

      <section className="viewer">
        <RiveComponent />
      </section>

      <section className="controls">
        <button type="button" onClick={handleToggleHover}>
          isHover (DataBind): {String(hoverValue)}
        </button>
        <button type="button" onClick={handleToggleIconMove}>
          isIconMove (DataBind): {String(iconMoveValue)}
        </button>
        <button type="button" onClick={handlePress}>
          press (DataBind trigger)
        </button>

        <div className="control-group">
          <label>
            primary (Color):
            <input
              type="color"
              value={colorToHex(primaryValue)}
              onChange={handlePrimaryChange}
            />
          </label>
        </div>

        <div className="control-group">
          <label>
            buttonName (String):
            <input
              type="text"
              value={buttonNameValue}
              onChange={handleButtonNameChange}
              placeholder="ボタン名を入力"
            />
          </label>
        </div>

        <div className="control-group">
          <label>
            num (Number):
            <input
              type="number"
              value={numValue}
              onChange={handleNumChange}
            />
          </label>
        </div>

        <div className="control-group">
          <label>
            icon (Artboard):
            <select value={selectedIcon} onChange={handleIconChange}>
              {iconOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>

    </main>
  )
}

export default App
