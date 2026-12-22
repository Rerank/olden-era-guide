import type { Artifact, ObjectReward, Troop } from '../../data/types'
import { fill, lang, t } from '../../i18n'
import { RarityMark } from '../../shared/artifacts/RarityMark'
import { creatureIcon } from '../../shared/creatures/creatureIcons'
import { CreatureMention } from '../../shared/creatures/CreatureMention'
import { creatureById } from '../../shared/creatures/creatures'
import { count } from '../../shared/plural'
import { ResourceList } from '../../shared/resources/ResourceList'
import { RichText } from '../../shared/wiki/RichText'

/**
 * Награды варианта. Несколько — одна на выбор, со второй — через «или».
 * Одинаковые на выбор («Монти-Холл»: три артефакта одной редкости) — одной
 * строкой: «один из 3 редких артефактов».
 */
export function Rewards({ rewards }: { rewards: ObjectReward[] }) {
  const same = rewards.every((reward) => JSON.stringify(reward) === JSON.stringify(rewards[0]))
  const rarity = rewards[0].artifacts?.[0]
  if (rewards.length > 1 && same && rarity) {
    return (
      <div className="object-reward">
        <ArtifactLine rarity={rarity}>
          {fill(t.objects.oneOf, {
            count: String(rewards.length),
            artifacts: t.objects.artifacts[rarity].many,
          })}
        </ArtifactLine>
      </div>
    )
  }

  return rewards.map((reward, i) => (
    <div key={i} className="object-reward">
      {i > 0 && <span className="object-reward__or">{t.objects.or}</span>}
      <div className="object-reward__body">
        {reward.resources && <ResourceList resources={reward.resources} />}
        {reward.artifacts && <Artifacts rarities={reward.artifacts} />}
        {reward.text && <RichText text={reward.text} />}
        {reward.creatures && <CreatureCounts troops={reward.creatures} />}
        {reward.curses && <Curses curses={reward.curses} />}
      </div>
    </div>
  ))
}

/** Артефакты — по одной редкости на строке: «2 легендарных артефакта». */
export function Artifacts({ rarities }: { rarities: Artifact['rarity'][] }) {
  return [...new Set(rarities)].map((rarity) => {
    const amount = rarities.filter((other) => other === rarity).length
    const forms = t.objects.artifacts[rarity]
    return (
      <ArtifactLine key={rarity} rarity={rarity}>
        {amount > 1 ? count(amount, forms) : forms.one}
      </ArtifactLine>
    )
  })
}

function ArtifactLine({ rarity, children }: { rarity: Artifact['rarity']; children: string }) {
  return (
    <span className="object-artifact">
      <RarityMark rarity={rarity} />
      {children}
    </span>
  )
}

/** Одно из проклятий или ни одного — достаётся вместе с наградой. */
function Curses({ curses }: { curses: string[] }) {
  return (
    <div className="object-curses">
      {t.objects.curses}
      <ul className="object-curses__list">
        {curses.map((curse) => (
          <li key={curse}>
            {/* в игре это фразы с точкой, в списке она лишняя */}
            <RichText text={curse.replace(/\.$/, '')} />
          </li>
        ))}
        <li>{t.objects.noCurse}</li>
      </ul>
    </div>
  )
}

/** Существа списком: значок, имя ссылкой, количество — награда и превращение. */
export function CreatureCounts({ troops }: { troops: Troop[] }) {
  return (
    <ul className="object-troops">
      {troops.map(([id, amount]) => (
        <li key={id} className="object-troops__item">
          <img
            className="object-troops__icon"
            src={creatureIcon(id)}
            alt=""
            width={24}
            height={24}
          />
          <CreatureMention creature={creatureById(id)} />
          <span className="object-troops__count">{amount.toLocaleString(lang)}</span>
        </li>
      ))}
    </ul>
  )
}
