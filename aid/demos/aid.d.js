/**
 * Программа динамического тестирования aid.js
 * 
 * Прелставлен набор вложенных тегов <div> 
 * После запуска тестируются теги, перечисленные в переменной list. 
 * Результаты отображаются в логе DevTools и (наглядно) в заголовках самих div'ов. 
 * Но!
 * Потом можно кликнуть на <body> и результаты будут очищены.
 * А каждый клик по любому div будет (кумулятивно) выполнять его тестирование
 */
import { aid } from '../src/aid.js'

const
    list = ['a1.2.1.2'],    // ['a1.1', 'a1.2.1.2', 'a2.1', 'a1.1']
    addr = new URL(document.URL),
    match = addr.search.match(/\bdebug\b/),
    debug = (match && match[0]) ? 3 : 0

// проверка запуска автономно или из вставленного html     
if (document.scripts[0]?.hasAttribute('isopathtest'))
    window.addEventListener('DOMContentLoaded', initTest)
else
    window.addEventListener('o_included', initTest)

let divs;
function printAll(tag) {
    let shift = ''
    function print(el) {
        const aidO7 = el.aidO7 || ''
        if (el.firstChild?.nodeType === Node.TEXT_NODE)
            el.firstChild.nodeValue = aidO7

        console.log(shift + el.className, ' --> ', aidO7)
        if (el.children?.length) {
            shift = shift + '    '
            for (const child of el.children)
                if (child.nodeName === 'DIV')
                    print(child)
            shift = shift.substring(4)
        }
    }

    console.groupCollapsed('тег=' + tag.className, ' --> ', tag.aidO7, ' ==> =', tag === aid.getEl(tag.aidO7))
    print(document.body)
    console.groupEnd()
}

function doClick(e) {
    const div = e.target.closest('div')

    if (div && [...divs].includes(div)) {
        aid.create(div)
        const opath = aid.create(div)
        const el = aid.getEl(opath)
        if (el !== div)
            throw new Error(`Ошибка восстановления ${opath}`)
    } else
        document.querySelectorAll('*').forEach(el => {
            delete el.aidO7
        })

    printAll(div)
}

function initTest() {
    const bases = document.getElementsByClassName('aid-test')
    if (!bases?.length > 0)
        return

    divs = bases[0].getElementsByTagName('DIV')

    // aid.prepare({ debug })

    for (const cls of list) {
        const tag = document.getElementsByClassName(cls)[0]
        if (!tag) {
            console.error(`Нет тега для className=${cls}`)
            continue
        }
        // debugger    // остановка перед очередным шагом отладки

        tag.aidO7 = tag ? aid.create(tag) : '?'

        printAll(tag)
    }

    document.addEventListener('click', doClick)
}
