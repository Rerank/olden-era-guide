import { Fragment } from 'react'
import arrowIcon from '../../assets/images/arrow_right.webp'
import swapIcon from '../../assets/images/swap.svg'
import { t } from '../../i18n'
import { useCalculator } from './useCalculator'
import { ScreenHeader } from '../../shared/ScreenHeader'
import { RangedFields } from './RangedFields'
import { Results } from './Results'
import { UnitSide } from './UnitSide'
import { Button } from '../../shared/ui/Button'
import { IconButton } from '../../shared/ui/IconButton'
import './battle.css'

/** Экран калькулятора урона: шапка, две стороны, удар и результаты. */
export function CalculatorScreen() {
  const {
    input,
    fresh,
    pinned,
    enteringIds,
    leavingIds,
    patchSide,
    patchAttack,
    selectTemplate,
    swap,
    strike,
    pin,
    unpin,
  } = useCalculator()

  const notes = t.calculator.formulaNotes

  return (
    <>
      <ScreenHeader title={t.calculator.title} lead={<Formula />}>
        <p>
          <strong>K</strong>&nbsp;— {notes.multiplier}
        </p>
        <p>
          <strong>{t.calculator.outgoing}</strong>&nbsp;— {notes.outgoing}
          <br />
          <strong>{t.calculator.incoming}</strong>&nbsp;— {notes.incoming}
          <br />
          {notes.where}
        </p>
        <p>{notes.floor}</p>
        <p>{notes.stacking}</p>
        <p>{notes.abilities}</p>
      </ScreenHeader>

      <main className="battle">
        <UnitSide
          role="attacker"
          side={input.attacker}
          onChange={(patch) => patchSide('attacker', patch)}
          onTemplateChange={(templateId) => selectTemplate('attacker', templateId)}
          extra={
            <RangedFields
              ranged={input.ranged}
              rangePenalty={input.rangePenalty}
              onRangedChange={(ranged) => patchAttack({ ranged })}
              onPenaltyChange={(rangePenalty) => patchAttack({ rangePenalty })}
            />
          }
        />

        <div className="battle__swap">
          <IconButton icon={swapIcon} label={t.calculator.swapSides} onClick={swap} />
        </div>

        <UnitSide
          role="defender"
          side={input.defender}
          onChange={(patch) => patchSide('defender', patch)}
          onTemplateChange={(templateId) => selectTemplate('defender', templateId)}
        />

        <div className="battle__strike">
          <img className="battle__arrow" src={arrowIcon} alt="" />
          <Button variant="strike" onClick={strike}>
            {t.calculator.strike}
          </Button>
        </div>
      </main>

      <Results
        fresh={fresh}
        pinned={pinned}
        enteringIds={enteringIds}
        leavingIds={leavingIds}
        onPin={pin}
        onUnpin={unpin}
      />
    </>
  )
}

/**
 * Формула урона в шапке. Делится на слагаемые по « × », каждое не разрывается:
 * на узком экране строка переносится только перед знаком умножения, а скобки
 * вроде «K(ATK − DEF)» остаются целыми.
 */
function Formula() {
  const terms = t.calculator.headerFormula.split(' × ')

  return terms.map((term, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      <span className="screen-header__term">{i > 0 ? `× ${term}` : term}</span>
    </Fragment>
  ))
}
