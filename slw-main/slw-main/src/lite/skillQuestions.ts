import feQuestions from '../../../../Fe/вопросы для оценки навыков ЧЭ.md?raw'
import fiQuestions from '../../../../Fi/вопросы для оценки навыков БЭ.md?raw'
import neQuestions from '../../../../Ne/вопросы для оценки навыков ЧИ.md?raw'
import niQuestions from '../../../../Ni/вопросы для оценки навыков БИ.md?raw'
import type { AspectKey } from '@/types/aspect'

const sources: Partial<Record<AspectKey, string>> = {
  Fe: feQuestions,
  Fi: fiQuestions,
  Ne: neQuestions,
  Ni: niQuestions,
}

export function readSkillQuestions(aspect: AspectKey) {
  const sections = (sources[aspect] ?? '').replace(/\r\n/g, '\n').split(/(?=^#{1,3} )/m)
  return sections.flatMap(section => {
    const heading = /^#{2,3} Навык(?::| \d+\.) (.+)\n/.exec(section)
    if (!heading) return []

    return [{
      title: heading[1].split(' · ')[0],
      text: section.slice(heading[0].length).replace(/\n---\s*$/, '').trim(),
    }]
  })
}
