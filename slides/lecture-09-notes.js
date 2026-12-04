(window.SLIDE_NOTES = window.SLIDE_NOTES || {})["slides/lecture-09.html"] = {
"lecture": "09",
"slides": {
"1": {
"t": "Файлы, исключения и программа анализа FASTA",
"e": [
"Как прочитать данные из файла, не сломаться на плохом входе и оставить отчет: чтение и запись файлов, таблицы CSV и TSV, исключения, отладка и журнал, программа анализа FASTA целиком."
]
},
"2": {
"t": "Сегодня",
"e": [
"До сих пор FASTA-текст жил у нас в строке прямо в коде. Настоящие данные приходят файлом, и этот файл может не найтись, оказаться пустым или испорченным.",
"Сегодня мы научимся читать и писать файлы, перехватывать ошибки и вести журнал работы программы. В конце соберем программу: она читает <code>sequences.fasta</code>, проверяет записи и пишет таблицу-отчет."
],
"m": "Вопрос лекции: как прочитать FASTA-файл, не сломаться на плохих данных и оставить отчет; пять шагов от файла до готовой программы."
},
"3": {
"t": "Блок 1. Чтение и запись текстовых файлов",
"e": [
"Первый блок о файлах: как открыть файл, прочитать его целиком и по строкам, записать результат и не потерять русские буквы."
],
"sec": [
"files",
"Чтение и запись текстовых файлов"
]
},
"4": {
"t": "Вопрос для размышления",
"e": [
"FASTA был строкой в коде. Как прочитать его из файла?"
],
"a": "Программе нужны три вещи: где лежит файл (путь), как перевести его байты в буквы (кодировка) и что с ним делать, читать или писать (режим). Все три задаются при открытии файла функцией <code>open()</code>. Прочитать текст можно целиком или по строкам.",
"sec": [
"files",
"Чтение и запись текстовых файлов"
]
},
"5": {
"t": "<code>open()</code> и <code>with</code>",
"e": [
"Функция <code>open()</code> получает путь к файлу и кодировку. Путь <code>\"sequences.fasta\"</code> относительный: Python ищет файл в текущей рабочей папке, то есть там, откуда запустили программу, а не обязательно рядом с файлом <code>.py</code>. Абсолютный путь начинается от корня диска, например <code>C:\\Users\\...</code>. Обратите внимание на первую строку вывода: <code>open()</code> вернула не текст, а файловый объект.",
"Он знает имя файла, режим и кодировку, а текст дает метод <code>.read()</code>. В файле 65 символов и три знака <code>&gt;</code>. Слово <code>with</code> открывает блок, а файловый объект работает в нем как менеджер контекста: когда блок кончается, файл закрывается сам, и <code>f.closed</code> уже <code>True</code>."
],
"m": "<code>open()</code> возвращает файловый объект, а не текст; текст дает <code>f.read()</code>; <code>with</code> закрывает файл в конце блока, после него <code>f.closed</code> равно <code>True</code>.",
"s": "The Python Tutorial 3.14, разд. 7.2 Reading and Writing Files, https://docs.python.org/3.14/tutorial/inputoutput.html; Downey A. Think Python, 3rd ed., 2024, гл. 13, с. 191 (текущая рабочая папка)",
"sec": [
"files",
"Чтение и запись текстовых файлов"
],
"code": [
{
"name": "Пример",
"src": "# в браузере нет папки с файлами: создаем sequences.fasta\nwith open(\"sequences.fasta\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"\"\"\\\n>seq1\nATGCGATCGATCGATCG\n>seq2\nATATGCGCGATAT\n>seq3\nGGCGCGATATATGC\n\"\"\")\n# --- программа ---\n\nwith open(\"sequences.fasta\",\n          encoding=\"utf-8\") as f:\n    print(f)\n    text = f.read()\nprint(len(text), text.count(\">\"))\nprint(f.closed)",
"stdin": "",
"steps": []
}
]
},
"6": {
"t": "Чтение по строкам",
"e": [
"У файлового объекта есть текущее место чтения, как закладка в книге. <code>readline()</code> прочитала первую строку и сдвинула закладку. Цикл <code>for</code> начал со второй строки, поэтому заголовок <code>&gt;seq1</code> в вывод не попал, только <code>&gt;seq2</code> и <code>&gt;seq3</code>.",
"Посмотрите на последнюю строку вывода: в <code>'&gt;seq1'</code> пять видимых символов, а длина 6. Шестой символ <code>\\n</code>, перевод строки, он остается в конце каждой прочитанной строки. Поэтому строку из файла почти всегда сначала очищают <code>.strip()</code>."
],
"m": "<code>f.readline()</code> берет одну строку вместе с <code>\\n</code>, а цикл <code>for line in f</code> продолжает с того места, где остановилось чтение; длина <code>'&gt;seq1\\n'</code> равна 6, после <code>.strip()</code> равна 5.",
"s": "The Python Tutorial 3.14, разд. 7.2.1 Methods of File Objects, https://docs.python.org/3.14/tutorial/inputoutput.html",
"sec": [
"files",
"Чтение и запись текстовых файлов"
],
"code": [
{
"name": "Пример",
"src": "# в браузере нет папки с файлами: создаем sequences.fasta\nwith open(\"sequences.fasta\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"\"\"\\\n>seq1\nATGCGATCGATCGATCG\n>seq2\nATATGCGCGATAT\n>seq3\nGGCGCGATATATGC\n\"\"\")\n# --- программа ---\n\nwith open(\"sequences.fasta\",\n          encoding=\"utf-8\") as f:\n    first = f.readline()\n    for line in f:\n        if line.startswith(\">\"):\n            print(line.strip())\nprint(len(first), len(first.strip()))",
"stdin": "",
"steps": []
}
]
},
"7": {
"t": "Запись: режимы <code>\"w\"</code> и <code>\"a\"</code>",
"e": [
"Второй аргумент <code>open()</code> задает режим. Режим <code>\"w\"</code> открывает файл для записи: если файла нет, он создается, а если есть, его содержимое стирается сразу при открытии. Режим <code>\"a\"</code> дописывает в конец.",
"Метод <code>.write()</code> пишет ровно ту строку, которую получил: перевод строки мы ставим сами, символом <code>\\n</code>. Он возвращает число записанных символов: в строке <code>\"seq1\\n\"</code> их пять. Список в последней строке показывает строки файла вместе с <code>\\n</code>."
],
"m": "Режим <code>\"w\"</code> создает файл или стирает старый, <code>\"a\"</code> дописывает в конец; <code>write()</code> пишет ровно переданную строку и возвращает число символов, <code>\\n</code> добавляют сами.",
"s": "The Python Tutorial 3.14, разд. 7.2 Reading and Writing Files, https://docs.python.org/3.14/tutorial/inputoutput.html",
"sec": [
"files",
"Чтение и запись текстовых файлов"
],
"code": [
{
"name": "Пример",
"src": "with open(\"ids.txt\", \"w\",\n          encoding=\"utf-8\") as out:\n    n = out.write(\"seq1\\n\")\n    out.write(\"seq2\\n\")\nwith open(\"ids.txt\", \"a\",\n          encoding=\"utf-8\") as out:\n    out.write(\"seq3\\n\")\nprint(n)\nwith open(\"ids.txt\",\n          encoding=\"utf-8\") as f:\n    print(f.readlines())",
"stdin": "",
"steps": []
}
]
},
"8": {
"t": "Кодировка: всегда <code>encoding=\"utf-8\"</code>",
"e": [
"Мы помним из лекции 2: в файле лежат байты, а кодировка переводит их в буквы. Записали «ГЦ-состав» в UTF-8, прочитали той же программой как cp1251 и получили кракозябры. Ровно это происходит, когда кодировку не указали: Python берет кодировку системы.",
"В Linux и macOS обычно UTF-8, а на русской Windows в Python 3.14 и раньше cp1251. В Python 3.15 по умолчанию уже UTF-8, но у коллеги может стоять 3.12 или 3.14, и программа, которая работала у вас, у него сломается. Поэтому правило одно: <code>encoding=\"utf-8\"</code> всегда, при чтении и при записи."
],
"m": "Файл хранит байты; текст, записанный в UTF-8 и прочитанный как cp1251, превращается в кракозябры; без <code>encoding</code> Python 3.14 и раньше берет кодировку системы (на русской Windows cp1251), а Python 3.15 берет UTF-8; программа должна одинаково работать у всех, поэтому <code>encoding=\"utf-8\"</code> пишут всегда.",
"s": "The Python Standard Library 3.14: Built-in Functions, open(), https://docs.python.org/3.14/library/functions.html#open; PEP 686: Make UTF-8 mode default, https://peps.python.org/pep-0686/",
"sec": [
"files",
"Чтение и запись текстовых файлов"
],
"code": [
{
"name": "Пример",
"src": "with open(\"note.txt\", \"w\",\n          encoding=\"utf-8\") as f:\n    f.write(\"ГЦ-состав\")\nwith open(\"note.txt\",\n          encoding=\"cp1251\") as f:\n    print(f.read())\nwith open(\"note.txt\",\n          encoding=\"utf-8\") as f:\n    print(f.read())",
"stdin": "",
"steps": []
}
]
},
"9": {
"t": "Вопрос: что напечатает программа?",
"e": [
"Что делает режим <code>\"w\"</code> с файлом, который уже есть?"
],
"a": "Правильный ответ б: <code>B</code>. Второе открытие в режиме <code>\"w\"</code> стерло файл, в нем осталась только <code>B</code>.",
"sec": [
"files",
"Чтение и запись текстовых файлов"
],
"code": [
{
"name": "Пример",
"src": "with open(\"log.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"A\")\nwith open(\"log.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"B\")\nwith open(\"log.txt\", encoding=\"utf-8\") as f:\n    print(f.read())",
"stdin": "",
"steps": []
}
]
},
"10": {
"t": "Задача 1: что выведет программа?",
"e": [
"Сначала предскажите вывод сами, строку за строкой, и только потом листайте разбор или запускайте код."
],
"a": "<code>6</code>, <code>18</code>, <code>17</code>: каждая строка из <code>readlines()</code> сохраняет <code>\\n</code> в конце. Типичные неверные ответы: <code>3</code> (считают записи, а не строки), <code>17</code> и <code>17</code> (забывают <code>\\n</code>), <code>6</code>, <code>6</code>, <code>5</code> (считают индексы с 1: <code>lines[1]</code> для них заголовок <code>'&gt;seq1\\n'</code>).",
"sec": [
"files",
"Чтение и запись текстовых файлов"
],
"code": [
{
"name": "Пример",
"src": "# в браузере нет папки с файлами: создаем sequences.fasta\nwith open(\"sequences.fasta\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"\"\"\\\n>seq1\nATGCGATCGATCGATCG\n>seq2\nATATGCGCGATAT\n>seq3\nGGCGCGATATATGC\n\"\"\")\n# --- программа ---\n\nwith open(\"sequences.fasta\",\n          encoding=\"utf-8\") as f:\n    lines = f.readlines()\nprint(len(lines))\nprint(len(lines[1]))\nprint(len(lines[1].strip()))",
"stdin": "",
"steps": []
}
]
},
"11": {
"t": "Шпаргалка блока 1",
"e": [
"Правила блока «Чтение и запись текстовых файлов»: Открывать файл через <code>with</code> и <code>encoding</code>: <code>with open(path, encoding=\"utf-8\") as f:</code>; Читать весь текст <code>f.read()</code>, строки по одной <code>for line in f:</code>, списком <code>f.readlines()</code>; Очищать строку <code>.strip()</code>: в конце у нее <code>\\n</code>; Писать <code>\"w\"</code> (стирает старое) или <code>\"a\"</code> (дописывает), <code>\\n</code> ставить самим; Указывать <code>encoding=\"utf-8\"</code> всегда."
],
"sec": [
"files",
"Чтение и запись текстовых файлов"
]
},
"12": {
"t": "Блок 2. Таблицы CSV и TSV, модуль <code>csv</code>",
"e": [
"Таблицы в биоинформатике чаще всего хранят текстом: метаданные образцов, результаты анализа, наш будущий отчет. Вопрос блока: почему такую таблицу нельзя просто разрезать <code>split(\",\")</code>? Разберемся, как такой текст устроен и почему его читают модулем <code>csv</code>."
],
"sec": [
"csv",
"Таблицы CSV и TSV, модуль `csv`"
]
},
"13": {
"t": "CSV vs TSV",
"e": [
"CSV, comma-separated values, значения через запятую; TSV, tab-separated values, значения через табуляцию. Сложность в поле, внутри которого есть запятая: «insulin, chain A».",
"В CSV такое поле берут в двойные кавычки, поэтому строку CSV нельзя резать по каждой запятой. В TSV табуляция внутри поля запрещена, и кавычки не нужны."
],
"m": "Одна таблица в двух форматах: CSV разделяет поля запятой и берет в кавычки поле с запятой; TSV разделяет поля табуляцией, и табуляции внутри поля быть не может.",
"s": "Shafranovich Y. RFC 4180: Common Format and MIME Type for CSV Files, разд. 2, https://www.rfc-editor.org/rfc/rfc4180; IANA: text/tab-separated-values, https://www.iana.org/assignments/media-types/text/tab-separated-values",
"sec": [
"csv",
"Таблицы CSV и TSV, модуль `csv`"
]
},
"14": {
"t": "<code>csv.reader</code> vs <code>split(\",\")</code>",
"e": [
"Модуль <code>csv</code> из стандартной библиотеки читает и пишет такие таблицы. Функция <code>csv.reader</code> получает открытый файл и в цикле выдает каждую строку списком полей. Файл для <code>csv</code> открываем с <code>newline=\"\"</code>: перевод строки может стоять и внутри поля в кавычках, и разбирать его должен сам модуль.",
"Поле с запятой в кавычках пришло целиком: <code>'insulin, chain A'</code>, а сами кавычки модуль убрал. Нижние две строки кода делают то же «вручную»: <code>split(\",\")</code> режет по каждой запятой, и поле развалилось на два куска с кавычками. Обратите внимание: число <code>21</code> пришло строкой <code>'21'</code>, считать с ним придется через <code>int()</code>."
],
"m": "<code>csv.reader</code> учитывает кавычки и дает список из трех полей; <code>split(\",\")</code> режет по каждой запятой и дает четыре куска с кавычками внутри.",
"s": "The Python Standard Library 3.14: csv, разд. Module Contents (csv.reader), https://docs.python.org/3.14/library/csv.html",
"sec": [
"csv",
"Таблицы CSV и TSV, модуль `csv`"
],
"code": [
{
"name": "Пример",
"src": "# в браузере нет папки с файлами: создаем genes.csv\nwith open(\"genes.csv\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"\"\"\\\nid,description,length\nseq1,\"insulin, chain A\",21\nseq2,GAPDH,335\n\"\"\")\n# --- программа ---\n\nimport csv\nwith open(\"genes.csv\", newline=\"\",\n          encoding=\"utf-8\") as f:\n    for row in csv.reader(f):\n        print(row)\nline = 'seq1,\"insulin, chain A\",21'\nprint(line.split(\",\"))",
"stdin": "",
"steps": []
}
]
},
"15": {
"t": "Запись TSV: <code>csv.writer</code>",
"e": [
"Это заготовка нашего отчета, сразу функцией <code>write_report()</code>: она получает строки таблицы и имя файла. Строки лежат в списке списков, как в лекции 5. Объект <code>csv.writer</code> получает файл и разделитель <code>\"\\t\"</code>. Метод <code>.writerow()</code> пишет одну строку: заголовок с именами столбцов.",
"Метод <code>.writerows()</code> пишет сразу весь список. Числа 17 и 0.53 модуль сам превратил в текст, и <code>str()</code> вызывать не нужно. Такой файл откроет и Excel. Функцию вместе со строкой <code>import csv</code> положим в <code>seqtools.py</code>, рядом с функциями лекции 7: в блоке 5 ее вызовет программа."
],
"m": "Функция <code>write_report()</code> пишет отчет TSV через <code>csv.writer(f, delimiter=\"\\t\", lineterminator=\"\\n\")</code>: <code>.writerow()</code> пишет строку таблицы, <code>.writerows()</code> несколько строк; числа превращаются в текст сами.",
"s": "The Python Standard Library 3.14: csv, разд. Writer Objects, https://docs.python.org/3.14/library/csv.html",
"sec": [
"csv",
"Таблицы CSV и TSV, модуль `csv`"
],
"code": [
{
"name": "Пример",
"src": "import csv\ndef write_report(rows, path):\n    with open(path, \"w\", newline=\"\",\n              encoding=\"utf-8\") as f:\n        w = csv.writer(f, delimiter=\"\\t\",\n                       lineterminator=\"\\n\")\n        w.writerow([\"id\", \"length\", \"gc\"])\n        w.writerows(rows)\nrows = [[\"seq1\", 17, 0.53], [\"seq2\", 13, 0.38]]\nwrite_report(rows, \"report.tsv\")\nwith open(\"report.tsv\", encoding=\"utf-8\") as f:\n    print(f.read())",
"stdin": "",
"steps": []
}
]
},
"16": {
"t": "Вопрос: что напечатает программа?",
"e": [
"Сколько запятых стоит вне кавычек?"
],
"a": "Правильный ответ в: <code>3</code>. Вне кавычек две запятые, значит полей три: <code>'seq1'</code>, <code>'GC, AT'</code> и <code>'17'</code>.",
"sec": [
"csv",
"Таблицы CSV и TSV, модуль `csv`"
],
"code": [
{
"name": "Пример",
"src": "import csv\nlines = ['seq1,\"GC, AT\",17']\nfor row in csv.reader(lines):\n    print(len(row))",
"stdin": "",
"steps": []
}
]
},
"17": {
"t": "Задача 2: что выведет программа?",
"e": [
"Сначала предскажите вывод сами, строку за строкой, и только потом листайте разбор или запускайте код."
],
"a": "<code>30</code>: каждая строка дает два поля-строки, <code>int()</code> превращает длину в число. Типичные неверные ответы: <code>1713</code> (не замечают <code>int()</code> и думают, что строки склеятся), <code>TypeError</code> (думают, что <code>0 + '17'</code>), <code>2</code> (считают строки).",
"sec": [
"csv",
"Таблицы CSV и TSV, модуль `csv`"
],
"code": [
{
"name": "Пример",
"src": "import csv\nlines = [\"seq1\\t17\", \"seq2\\t13\"]\nr = csv.reader(lines, delimiter=\"\\t\")\ntotal = 0\nfor name, n in r:\n    total = total + int(n)\nprint(total)",
"stdin": "",
"steps": []
}
]
},
"18": {
"t": "Шпаргалка блока 2",
"e": [
"Правила блока «Таблицы CSV и TSV, модуль <code>csv</code>»: Разбирать CSV модулем <code>csv</code>, а не <code>split(\",\")</code>; Открывать файл таблицы с <code>newline=\"\"</code> и <code>encoding=\"utf-8\"</code>; Читать строки списками: <code>for row in csv.reader(f):</code>; Писать TSV: <code>csv.writer(f, delimiter=\"\\t\", lineterminator=\"\\n\")</code>; Превращать поля-числа <code>int()</code> и <code>float()</code>: все поля приходят строками."
],
"sec": [
"csv",
"Таблицы CSV и TSV, модуль `csv`"
]
},
"19": {
"t": "Блок 3. Исключения: <code>try</code>, <code>except</code>, <code>finally</code>, <code>raise</code>",
"e": [
"Третий блок об ошибках во время работы программы: что Python делает при ошибке, как ее перехватить и как сообщить о своей."
],
"sec": [
"exceptions",
"Исключения: `try`, `except`, `finally`, `raise`"
]
},
"20": {
"t": "Вопрос для размышления",
"e": [
"Что сделает программа, если файла нет?",
"Подсказка: в имени опечатка, <code>sequence.fasta</code> вместо <code>sequences.fasta</code>"
],
"a": "Python не вернет пустую строку и не продолжит молча: <code>open()</code> бросит исключение <code>FileNotFoundError</code>, программа остановится и напечатает трассировку. Дальше разберем, как читать трассировку и как перехватить ошибку, чтобы программа сама решила, что делать.",
"sec": [
"exceptions",
"Исключения: `try`, `except`, `finally`, `raise`"
]
},
"21": {
"t": "Необработанное исключение",
"e": [
"Синтаксическую ошибку Python находит до запуска, а эта ошибка возникла во время работы, на строке 2. Такую ошибку называют исключением. Python создал исключение <code>FileNotFoundError</code>, «файл не найден», и стал искать, кто его обработает. Никто не обработал, поэтому программа остановилась и напечатала трассировку.",
"Читаем снизу: тип <code>FileNotFoundError</code> и сообщение с именем файла. Выше: файл программы и номер строки, <code>line 2</code>, и сама строка. «Готово» не напечаталось: после исключения следующие строки не выполняются."
],
"m": "Отсутствие файла дает исключение <code>FileNotFoundError</code>; никто его не перехватил, поэтому программа останавливается с трассировкой, и <code>print(\"готово\")</code> не выполняется.",
"s": "The Python Tutorial 3.14, разд. 8.2 Exceptions, https://docs.python.org/3.14/tutorial/errors.html",
"sec": [
"exceptions",
"Исключения: `try`, `except`, `finally`, `raise`"
],
"code": [
{
"name": "Пример",
"src": "name = \"sequence.fasta\"\nwith open(name, encoding=\"utf-8\") as f:\n    text = f.read()\nprint(\"готово\")",
"stdin": "",
"steps": []
}
]
},
"22": {
"t": "Перехват: <code>try</code> и <code>except</code>",
"e": [
"Слово <code>try</code> значит «попробуй». Python выполняет блок <code>try</code>, и на строке с <code>open()</code> возникает исключение. Строка <code>text = f.read()</code> уже не выполняется: Python ищет <code>except</code> с подходящим типом. Тип совпал, выполняется блок <code>except</code>: сообщение и пустой текст.",
"После этого программа идет дальше и печатает 0. Мы назвали тип <code>FileNotFoundError</code> явно. Другую ошибку этот <code>except</code> не перехватит, и это правильно: о ней мы хотим узнать."
],
"m": "Код, который может бросить исключение, ставят в <code>try</code>; <code>except FileNotFoundError:</code> перехватывает только это исключение, и программа продолжает работу.",
"s": "The Python Tutorial 3.14, разд. 8.3 Handling Exceptions, https://docs.python.org/3.14/tutorial/errors.html",
"sec": [
"exceptions",
"Исключения: `try`, `except`, `finally`, `raise`"
],
"code": [
{
"name": "Пример",
"src": "name = \"sequence.fasta\"\ntry:\n    with open(name, encoding=\"utf-8\") as f:\n        text = f.read()\nexcept FileNotFoundError:\n    print(\"нет файла:\", name)\n    text = \"\"\nprint(len(text))",
"stdin": "",
"steps": []
}
]
},
"23": {
"t": "<code>else</code> и <code>finally</code>",
"e": [
"У <code>try</code> две необязательные ветви. <code>else</code> выполняется, только если исключения не было: для <code>\"17\"</code> печатается «число». <code>finally</code> выполняется всегда: и для <code>\"17\"</code>, и для <code>\"17a\"</code>. Почему не написать печать «число» прямо в <code>try</code>?",
"Тогда <code>except ValueError</code> защищал бы и ее, и случайная ошибка в этой строке тоже попала бы в «не число». В <code>finally</code> обычно освобождают ресурс, например закрывают файл. Для файлов это за нас делает <code>with</code>: он закрывает файл даже при исключении внутри блока."
],
"m": "<code>else</code> выполняется, только если в <code>try</code> не было исключения; <code>finally</code> выполняется всегда, с исключением и без.",
"s": "The Python Tutorial 3.14, разд. 8.3 Handling Exceptions, 8.7 Defining Clean-up Actions, https://docs.python.org/3.14/tutorial/errors.html",
"sec": [
"exceptions",
"Исключения: `try`, `except`, `finally`, `raise`"
],
"code": [
{
"name": "Пример",
"src": "for s in [\"17\", \"17a\"]:\n    try:\n        n = int(s)\n    except ValueError:\n        print(\"не число:\", s)\n    else:\n        print(\"число:\", n)\n    finally:\n        print(\"finally:\", s)",
"stdin": "",
"steps": []
}
]
},
"24": {
"t": "Вопрос: что напечатает программа?",
"e": [
"Выполнится ли <code>print(\"A\")</code>, если ошибка случилась строкой выше?"
],
"a": "Правильный ответ г: <code>B</code>, <code>D</code>. <code>int(\"12x\")</code> бросил <code>ValueError</code>: <code>print(\"A\")</code> пропущен, выполнились <code>except</code> и <code>finally</code>, <code>else</code> нет.",
"sec": [
"exceptions",
"Исключения: `try`, `except`, `finally`, `raise`"
],
"code": [
{
"name": "Пример",
"src": "try:\n    n = int(\"12x\")\n    print(\"A\")\nexcept ValueError:\n    print(\"B\")\nelse:\n    print(\"C\")\nfinally:\n    print(\"D\")",
"stdin": "",
"steps": []
}
]
},
"25": {
"t": "Задача 3: что выведет программа?",
"e": [
"Сначала предскажите вывод сами, строку за строкой, и только потом листайте разбор или запускайте код."
],
"a": "<code>finally 5</code>, <code>finally x</code>, <code>4</code>: <code>finally</code> выполняется перед выходом из функции, даже после <code>return</code>. Типичные неверные ответы: только <code>4</code> (думают, что после <code>return</code> ничего не выполняется), <code>finally 5</code> и <code>4</code> без <code>finally x</code>.",
"sec": [
"exceptions",
"Исключения: `try`, `except`, `finally`, `raise`"
],
"code": [
{
"name": "Пример",
"src": "def safe_int(s):\n    try:\n        return int(s)\n    except ValueError:\n        return -1\n    finally:\n        print(\"finally\", s)\nprint(safe_int(\"5\") + safe_int(\"x\"))",
"stdin": "",
"steps": []
}
]
},
"26": {
"t": "Иерархия исключений",
"e": [
"Исключения устроены как дерево. <code>FileNotFoundError</code> считается частным случаем <code>OSError</code>, ошибки операционной системы.",
"<code>except</code> ловит указанное исключение и все, что ниже него: <code>except OSError:</code> поймает и «нет файла», и «нет прав». Голый <code>except:</code>, без имени исключения, ловит вообще все, даже Ctrl+C, и прячет опечатки в нашем коде."
],
"m": "Исключения образуют дерево; <code>except</code> ловит указанное исключение и все его разновидности ниже по дереву, поэтому <code>except OSError:</code> поймает и <code>FileNotFoundError</code>, а голый <code>except:</code> поймает вообще все, даже Ctrl+C.",
"s": "The Python Standard Library 3.14: Built-in Exceptions, разд. Exception hierarchy, https://docs.python.org/3.14/library/exceptions.html",
"sec": [
"exceptions",
"Исключения: `try`, `except`, `finally`, `raise`"
]
},
"27": {
"t": "<code>raise</code> и свое исключение",
"e": [
"Исключения бросает не только Python, их можно бросать самим. Функция <code>check_header()</code> проверяет, что строка начинается с <code>&gt;</code>. Если нет, оператор <code>raise</code> бросает исключение, и функция дальше не выполняется. Чтобы отличать ошибки в FASTA от прочих, заводим свое исключение.",
"Первые две строки составляют шаблон: слово <code>class</code> задает новый вид объектов, подробно классы будут во втором семестре. В скобках <code>ValueError</code>: наша ошибка считается его разновидностью, «неверным значением». Сообщение собираем f-строкой, как в лекции 2."
],
"m": "<code>class FastaError(ValueError): pass</code> задает свою ошибку, разновидность <code>ValueError</code>; <code>raise FastaError(...)</code> бросает ее с сообщением, <code>except FastaError as e</code> перехватывает и дает доступ к сообщению.",
"s": "The Python Tutorial 3.14, разд. 8.4 Raising Exceptions, 8.6 User-defined Exceptions, https://docs.python.org/3.14/tutorial/errors.html",
"sec": [
"exceptions",
"Исключения: `try`, `except`, `finally`, `raise`"
],
"code": [
{
"name": "Пример",
"src": "class FastaError(ValueError):\n    pass\ndef check_header(line):\n    if not line.startswith(\">\"):\n        raise FastaError(f\"нет '>': {line}\")\n    return line[1:]\nprint(check_header(\">seq1\"))\ntry:\n    check_header(\"ATGC\")\nexcept FastaError as e:\n    print(\"ошибка:\", e)",
"stdin": "",
"steps": []
}
]
},
"28": {
"t": "Задача 4: что выведет программа?",
"e": [
"Сначала предскажите вывод сами, строку за строкой, и только потом листайте разбор или запускайте код."
],
"a": "<code>ok &gt;a</code>, затем <code>ValueError ATGC</code>: <code>except ValueError</code> ловит и <code>FastaError</code>, потому что в скобках у нее стоит <code>ValueError</code>. Типичные неверные ответы: <code>ok &gt;a</code> и трассировка <code>FastaError</code> (думают, что <code>except ValueError</code> не ловит свое исключение), <code>ok &gt;a</code>, <code>ok ATGC</code> (не замечают <code>raise</code>), <code>ValueError FastaError</code> (думают, что <code>print(e)</code> печатает тип).",
"sec": [
"exceptions",
"Исключения: `try`, `except`, `finally`, `raise`"
],
"code": [
{
"name": "Пример",
"src": "class FastaError(ValueError):\n    pass\nfor s in [\">a\", \"ATGC\"]:\n    try:\n        if not s.startswith(\">\"):\n            raise FastaError(s)\n        print(\"ok\", s)\n    except ValueError as e:\n        print(\"ValueError\", e)",
"stdin": "",
"steps": []
}
]
},
"29": {
"t": "Шпаргалка блока 3",
"e": [
"Правила блока «Исключения: <code>try</code>, <code>except</code>, <code>finally</code>, <code>raise</code>»: Читать трассировку снизу: тип, сообщение, номер строки; Перехватывать конкретное исключение: <code>except FileNotFoundError:</code>; Держать блок <code>try</code> коротким, код «без ошибки» ставить в <code>else</code>; Освобождать ресурсы в <code>finally</code> или через <code>with</code>; Бросать свою ошибку: <code>raise FastaError(\"...\")</code>; Избегать голого <code>except:</code>."
],
"sec": [
"exceptions",
"Исключения: `try`, `except`, `finally`, `raise`"
]
},
"30": {
"t": "Блок 4. Отладка и журналирование",
"e": [
"Четвертый блок о том, как искать ошибки: по трассировке, по точному виду строки, отладчиком, и как программа сама рассказывает о своей работе через журнал."
],
"sec": [
"debugging",
"Отладка и журналирование"
]
},
"31": {
"t": "Вопрос для размышления",
"e": [
"Программа не упала, а GC-состав неверный. Где искать ошибку?"
],
"a": "Трассировки нет, поэтому место ошибки ищут сами. Начинают с данных: как на самом деле выглядят строки, которые прочитала программа (<code>repr()</code>). Затем проходят программу по шагам отладчиком, а журнал рассказывает, что программа делала. Тесты проверяют функции на маленьких примерах, где ответ известен заранее.",
"sec": [
"debugging",
"Отладка и журналирование"
]
},
"32": {
"t": "Трассировка: цепочка вызовов",
"e": [
"Программа из двух функций: <code>main()</code> передает имя файла в <code>read_text()</code>, а та открывает файл. Файла <code>seqs.fasta</code> в папке нет. Запустим и посмотрим, что напечатает Python."
],
"m": "Программа из двух функций: <code>main()</code> передает в <code>read_text()</code> имя файла, которого нет; трассировку этой программы разбираем следом.",
"s": "Beazley D. Python Distilled, 2022, разд. 3.4.5 Exception Tracebacks, с. 73",
"sec": [
"debugging",
"Отладка и журналирование"
],
"code": [
{
"name": "Пример",
"src": "def read_text(path):\n    with open(path, encoding=\"utf-8\") as f:\n        return f.read()\n\ndef main():\n    text = read_text(\"seqs.fasta\")\n    print(len(text))\n\nmain()",
"stdin": "",
"steps": []
}
]
},
"33": {
"t": "Трассировка: цепочка вызовов",
"e": [
"Слова «most recent call last» значат «последний вызов внизу». Поэтому читаем снизу вверх. Внизу что случилось: файла <code>seqs.fasta</code> нет.",
"Над этим где: строка 2, функция <code>read_text()</code>, вызов <code>open()</code>. Еще выше кто вызвал: <code>main()</code> на строке 6, а ее вызвала сама программа на строке 9. Ошибка возникла в <code>read_text()</code>, но исправлять нужно <code>main()</code>: именно там записано неверное имя файла."
],
"m": "Трассировка перечисляет вызовы от первого к последнему: внизу тип и сообщение, над ними строка, где возникло исключение, выше те, кто ее вызвал.",
"s": "Beazley D. Python Distilled, 2022, разд. 3.4.5 Exception Tracebacks, с. 73",
"sec": [
"debugging",
"Отладка и журналирование"
]
},
"34": {
"t": "<code>print()</code> vs <code>repr()</code>",
"e": [
"Функция <code>is_valid_dna()</code> из лекции 7 говорит <code>False</code> для строки, которая на экране выглядит как ACGT. <code>print()</code> не помогает: пробел в конце не виден, <code>\\n</code> дает просто пустую строку. Функция <code>repr()</code> показывает строку так, как ее пишут в коде: в кавычках, с пробелом и <code>\\n</code>.",
"Теперь причина видна, и <code>.strip()</code> ее устраняет. При отладке строк из файла печатайте <code>repr()</code>."
],
"m": "<code>print()</code> не показывает пробел и <code>\\n</code> в конце строки, поэтому <code>is_valid_dna()</code> «неожиданно» дает <code>False</code>; <code>repr()</code> показывает строку так, как она записана в коде.",
"s": "Slatkin B. Effective Python, 3rd ed., 2025, Item 12, с. 58–62",
"sec": [
"debugging",
"Отладка и журналирование"
],
"code": [
{
"name": "Пример",
"src": "# в браузере нет папки с файлами: создаем seqtools.py\nimport sys\nsys.path.insert(0, \".\")\nwith open(\"seqtools.py\", \"w\", encoding=\"utf-8\") as f:\n    f.write(r\"\"\"\nimport csv\n\n\nclass FastaError(ValueError):\n    pass\n\n\ndef is_valid_dna(seq):\n    for base in seq:\n        if base not in \"ACGT\":\n            return False\n    return True\n\n\ndef gc_content(seq):\n    gc = 0\n    for base in seq.upper():\n        if base in \"GC\":\n            gc = gc + 1\n    return gc / len(seq)\n\n\ndef write_report(rows, path):\n    with open(path, \"w\", newline=\"\",\n              encoding=\"utf-8\") as f:\n        w = csv.writer(f, delimiter=\"\\t\",\n                       lineterminator=\"\\n\")\n        w.writerow([\"id\", \"length\", \"gc\"])\n        w.writerows(rows)\n\n\ndef read_fasta(path):\n    records = []\n    with open(path, encoding=\"utf-8\") as f:\n        for line in f:\n            line = line.strip()\n            if line.startswith(\">\"):\n                records.append([line[1:], \"\"])\n            elif not records:\n                raise FastaError(\"нет '>' в начале\")\n            else:\n                records[-1][1] += line.upper()\n    return records\n\"\"\")\n# --- программа ---\n\nfrom seqtools import is_valid_dna\nline = \"ACGT \\n\"\nprint(line)\nprint(is_valid_dna(line))\nprint(repr(line))\nprint(is_valid_dna(line.strip()))",
"stdin": "",
"steps": []
}
]
},
"35": {
"t": "Отладчик <code>pdb</code>: программа по шагам",
"e": [
"Функция считает буквы G и C, но для <code>\"Gc\"</code> печатает 1, а не 2. Ставим в цикл <code>breakpoint()</code>: программа остановится, и мы окажемся в отладчике <code>pdb</code>. Команда <code>p</code> печатает значение: первая буква <code>'G'</code>, счет 0. Команда <code>n</code> выполняет одну строку.",
"Команда <code>c</code> продолжает работу до следующей остановки, то есть до второй буквы. Печатаем <code>base</code>: это строчная <code>'c'</code>, и проверка <code>base in \"GC\"</code> дает <code>False</code>. Ошибка найдена: в функции нет <code>.upper()</code>, как было в <code>gc_content()</code> лекции 7."
],
"m": "<code>breakpoint()</code> останавливает программу в отладчике <code>pdb</code>; команда <code>p</code> печатает значение, <code>n</code> выполняет строку, <code>c</code> идет до следующей остановки; так видно, что <code>'c'</code> не проходит проверку <code>in \"GC\"</code>.",
"s": "The Python Standard Library 3.14: pdb, https://docs.python.org/3.14/library/pdb.html",
"sec": [
"debugging",
"Отладка и журналирование"
]
},
"36": {
"t": "Журнал: модуль <code>logging</code>",
"e": [
"<code>print()</code> печатает результат для пользователя. Журнал рассказывает, что делала программа: сколько записей прочитала, что пропустила. У каждого сообщения журнала есть уровень, от отладочного <code>DEBUG</code> до критического <code>CRITICAL</code>.",
"<code>basicConfig()</code> настраивает журнал один раз, до первого сообщения журнала: порог <code>INFO</code> и вид строки. Сообщение <code>DEBUG</code> ниже порога и не вывелось. Поднимем порог до <code>WARNING</code>, и останутся только предупреждения и ошибки, а код менять не придется."
],
"m": "Сообщение журнала имеет уровень: DEBUG, INFO, WARNING, ERROR, CRITICAL; <code>basicConfig(level=...)</code> задает порог, сообщения ниже порога не выводятся; <code>filename=\"run.log\"</code> с <code>encoding=\"utf-8\"</code> пишет журнал в файл.",
"s": "Python HOWTOs 3.14: Logging HOWTO, разд. Basic Logging Tutorial, https://docs.python.org/3.14/howto/logging.html",
"sec": [
"debugging",
"Отладка и журналирование"
],
"code": [
{
"name": "Пример",
"src": "import logging\nlogger = logging.getLogger(__name__)\nlogging.basicConfig(level=logging.INFO,\n                    format=\"%(levelname)s %(message)s\")\nlogger.debug(\"строка 1: >seq1\")\nlogger.info(\"прочитано записей: 3\")\nlogger.warning(\"seq2: пустая\")\nlogger.error(\"seq4: символ X\")",
"stdin": "",
"steps": []
}
]
},
"37": {
"t": "Вопрос: сколько строк напечатает журнал?",
"e": [
"Какой порог у журнала, если <code>level</code> не указан?"
],
"a": "Правильный ответ в: <code>2</code>. Порог по умолчанию <code>WARNING</code>: выводятся сообщения <code>b</code> и <code>c</code>, а <code>info</code> и <code>debug</code> ниже порога.",
"sec": [
"debugging",
"Отладка и журналирование"
],
"code": [
{
"name": "Пример",
"src": "import logging\nlogger = logging.getLogger(__name__)\nlogging.basicConfig()\nlogger.info(\"a\")\nlogger.warning(\"b\")\nlogger.error(\"c\")\nlogger.debug(\"d\")",
"stdin": "",
"steps": []
}
]
},
"38": {
"t": "Задача 5: что выведет программа?",
"e": [
"Сначала предскажите вывод сами, строку за строкой, и только потом листайте разбор или запускайте код."
],
"a": "<code>'AC GTtt' 7</code>: <code>.strip()</code> чистит только края строки, пробел внутри остается, и <code>is_valid_dna()</code> такую строку не пропустит. Типичные неверные ответы: <code>'ACGTtt' 6</code> (думают, что <code>.strip()</code> убирает все пробелы), <code>'AC GT\\n\\ntt\\n' 10</code> (думают, что <code>.strip()</code> убирает только пробелы, а <code>\\n</code> оставляет), <code>8</code> (считают <code>\\n</code>).",
"sec": [
"debugging",
"Отладка и журналирование"
],
"code": [
{
"name": "Пример",
"src": "lines = [\">s1\\n\", \"AC GT\\n\", \"\\n\", \"tt\\n\"]\nseq = \"\"\nfor line in lines[1:]:\n    seq = seq + line.strip()\nprint(repr(seq), len(seq))",
"stdin": "",
"steps": []
}
]
},
"39": {
"t": "Шпаргалка блока 4",
"e": [
"Правила блока «Отладка и журналирование»: Читать трассировку снизу вверх: что, где, кто вызвал; Печатать строки при отладке через <code>repr()</code>; Останавливать программу <code>breakpoint()</code>: команды <code>p</code>, <code>n</code>, <code>s</code>, <code>c</code>, <code>q</code>; Настраивать журнал один раз, до первого сообщения: <code>logging.basicConfig(level=..., filename=..., encoding=\"utf-8\")</code>; Писать в журнал <code>logger.info()</code>, <code>logger.warning()</code>, <code>logger.error()</code>."
],
"sec": [
"debugging",
"Отладка и журналирование"
]
},
"40": {
"t": "Блок 5. Проверка входа: программа целиком",
"e": [
"Последний блок собирает все вместе. Вопрос блока: где программа проверяет входной файл и что она делает с плохими данными? В конце проверим ее тестами."
],
"sec": [
"program",
"Проверка входа: программа целиком"
]
},
"41": {
"t": "Путь данных в программе",
"e": [
"Вот программа, которую мы соберем. Вход проверяется дважды, и обе проверки стоят до анализа. Первая линия: файл должен прочитаться и быть похожим на FASTA. Если нет, <code>open()</code> или <code>read_fasta()</code> бросает исключение, <code>main()</code> его ловит, записывает причину в журнал и останавливает программу: продолжать не с чем. Вторая линия: каждая запись. Пустую запись или запись с лишними символами <code>main()</code> пропускает с предупреждением в том же журнале, а остальные анализирует.",
"Справа от второй линии данные чистые: <code>gc_content()</code> из лекции 7 мы не меняем. Стив Макконнелл называет такую границу баррикадой. Файл при этом читаем сразу в <code>try</code>: это стиль EAFP, «проще попросить прощения, чем разрешения». Стиль LBYL, «посмотри, прежде чем прыгать», сначала проверяет, есть ли файл. Но между проверкой и <code>open()</code> файл могут удалить, а то, что файл есть, ничего не говорит о его содержимом."
],
"m": "Вход проверяют дважды, и оба раза до анализа: если файл не читается или не похож на FASTA, <code>main()</code> останавливает программу; пустую или неверную запись <code>main()</code> пропускает; причина в обоих случаях попадает в журнал <code>run.log</code>; <code>gc_content()</code> и отчет получают только чистые записи.",
"s": "McConnell S. Code Complete, 2nd ed., 2004, разд. 8.5 Barricade Your Program to Contain the Damage Caused by Errors, с. 203–204; The Python Glossary 3.14 (EAFP, LBYL), https://docs.python.org/3.14/glossary.html",
"sec": [
"program",
"Проверка входа: программа целиком"
]
},
"42": {
"t": "<code>read_fasta()</code>: чтение с проверкой",
"e": [
"По формату NCBI строка-определение начинается с <code>&gt;</code>, а последовательность идет на следующих строках, и строк может быть несколько. Функция так и читает. Встретили <code>&gt;</code>: начинаем новую запись с пустой последовательностью.",
"Встретили обычную строку: приписываем ее к последней записи, сразу заглавными буквами. Если обычная строка пришла, а записей еще нет, файл не начинается с <code>&gt;</code>, и функция бросает <code>FastaError</code>. <code>FileNotFoundError</code> функция не ловит: это дело <code>main()</code>."
],
"m": "<code>read_fasta()</code> идет по строкам файла: заголовок <code>&gt;</code> начинает новую запись, строки последовательности приписываются к последней записи; если последовательность встретилась до первого <code>&gt;</code>, функция бросает <code>FastaError</code>.",
"s": "NCBI. FASTA Format for Nucleotide Sequences, https://www.ncbi.nlm.nih.gov/genbank/fastaformat/",
"sec": [
"program",
"Проверка входа: программа целиком"
],
"code": [
{
"name": "Пример",
"src": "def read_fasta(path):\n    records = []\n    with open(path, encoding=\"utf-8\") as f:\n        for line in f:\n            line = line.strip()\n            if line.startswith(\">\"):\n                records.append([line[1:], \"\"])\n            elif not records:\n                raise FastaError(\"нет '>' в начале\")\n            else:\n                records[-1][1] += line.upper()\n    return records",
"stdin": "",
"steps": []
}
]
},
"43": {
"t": "<code>main()</code>: ошибки на входе",
"e": [
"Это начало программы <code>analyze.py</code>. Импорт в скобках можно разбить на две строки. Внутри <code>main()</code> в блоке <code>try</code> только одна строка: чтение. Одним <code>except</code> ловим все, что может помешать прочитать файл: <code>OSError</code>, то есть нет файла или нет прав, <code>UnicodeDecodeError</code>, если файл не в UTF-8, и наш плохой формат <code>FastaError</code>.",
"Сначала записываем причину в журнал уровнем <code>ERROR</code>: кто откроет журнал после неудачного запуска, увидит, что случилось. Затем <code>sys.exit()</code> с текстом: Python печатает этот текст не в обычный вывод, а в поток ошибок <code>sys.stderr</code>, и завершает программу с кодом 1. Ноль значит «все хорошо», ненулевой код значит «ошибка», и другие программы и скрипты это видят."
],
"m": "<code>main()</code> ловит ошибки чтения (<code>OSError</code>, <code>UnicodeDecodeError</code>) и формата (<code>FastaError</code>) одним <code>except</code>, записывает причину в журнал <code>logger.error()</code> и завершает программу <code>sys.exit(\"ошибка: ...\")</code>: текст уходит в поток ошибок <code>sys.stderr</code>, ненулевой код 1 сообщает об аварийном завершении.",
"s": "The Python Standard Library 3.14: sys, разд. sys.exit(), sys.stderr, https://docs.python.org/3.14/library/sys.html",
"sec": [
"program",
"Проверка входа: программа целиком"
]
},
"44": {
"t": "<code>main()</code>: отчет и журнал",
"e": [
"Дальше <code>main()</code> идет по записям. Пустая запись или запись с недопустимым символом не мешает анализировать остальные. Поэтому здесь мы не завершаемся, а пропускаем ее и пишем предупреждение в журнал. Хорошие записи превращаются в строки отчета: имя, длина, GC-состав.",
"Функция <code>round(x, 2)</code> округляет GC-состав до двух знаков после точки. Функции <code>is_valid_dna()</code> и <code>gc_content()</code> взяты из лекции 7 без изменений. Отчет тоже может не записаться: нет прав на запись в папку, или на месте файла <code>report.tsv</code> стоит папка с тем же именем. Эту ошибку ловим так же, как ошибку чтения: запись в журнал, сообщение и код 1; блок <code>try</code> снова короткий."
],
"m": "Плохую запись (пустую или с недопустимыми символами) <code>main()</code> пропускает с предупреждением в журнале, хорошие записи идут в <code>report.tsv</code>; ошибку записи отчета <code>main()</code> ловит так же, как ошибку чтения.",
"s": "Python HOWTOs 3.14: Logging HOWTO, разд. When to use logging, https://docs.python.org/3.14/howto/logging.html",
"sec": [
"program",
"Проверка входа: программа целиком"
]
},
"45": {
"t": "Результат работы программы",
"e": [
"Последние строки стоят под условием <code>if __name__ == \"__main__\":</code>. У запускаемого файла <code>__name__</code> равно <code>\"__main__\"</code>, поэтому при запуске <code>analyze.py</code> журнал настроится и <code>main()</code> вызовется, а при импорте из теста нет. Журнал пишем в <code>run.log</code> в UTF-8: сообщения русские.",
"На файле с двумя плохими записями, <code>seq4</code> с буквой X и пустой <code>seq5</code>, отчет содержит три хорошие записи, а журнал говорит, что две пропущены. Если входного файла нет, нового отчета нет, в потоке ошибок одна понятная строка вместо трассировки, а в журнале строка <code>ERROR</code>."
],
"m": "Последние строки <code>analyze.py</code> стоят под <code>if __name__ == \"__main__\":</code>: журнал с <code>encoding=\"utf-8\"</code> настраивается и <code>main()</code> вызывается, только когда файл запущен как программа, а не импортирован; для файла с тремя хорошими и двумя плохими записями <code>report.tsv</code> содержит три строки, <code>run.log</code> два предупреждения и итог; без входного файла программа пишет причину в <code>run.log</code>, печатает сообщение в <code>sys.stderr</code> и завершается с кодом 1, нового отчета нет.",
"s": "Python HOWTOs 3.14: Logging HOWTO, разд. Logging to a file, https://docs.python.org/3.14/howto/logging.html",
"sec": [
"program",
"Проверка входа: программа целиком"
]
},
"46": {
"t": "Вопрос: что сделает <code>analyze.py</code>?",
"e": [
"Плохая запись или плохой файл?"
],
"a": "Правильный ответ а: сообщение в <code>sys.stderr</code>, код 1. <code>read_fasta()</code> бросает <code>FastaError</code> на первой строке, <code>main()</code> ловит ее, а <code>sys.exit()</code> печатает сообщение и завершает программу с кодом 1.",
"sec": [
"program",
"Проверка входа: программа целиком"
]
},
"47": {
"t": "Задача 6: что выведет программа?",
"e": [
"Сначала предскажите вывод сами, строку за строкой, и только потом листайте разбор или запускайте код."
],
"a": "<code>[['a', 'AC'], ['b', '']]</code>: пустая строка ничего не меняет, запись <code>b</code> без последовательности; ее отсеет <code>if seq</code> в <code>main()</code>. Типичные неверные ответы: <code>'ac'</code> строчными (забыли <code>.upper()</code>), <code>FastaError</code> (думают, что пустая строка или пустая запись означают ошибку формата), запись <code>b</code> пропущена.",
"sec": [
"program",
"Проверка входа: программа целиком"
],
"code": [
{
"name": "Пример",
"src": "# в браузере нет папки с файлами: создаем seqtools.py\nimport sys\nsys.path.insert(0, \".\")\nwith open(\"seqtools.py\", \"w\", encoding=\"utf-8\") as f:\n    f.write(r\"\"\"\nimport csv\n\n\nclass FastaError(ValueError):\n    pass\n\n\ndef is_valid_dna(seq):\n    for base in seq:\n        if base not in \"ACGT\":\n            return False\n    return True\n\n\ndef gc_content(seq):\n    gc = 0\n    for base in seq.upper():\n        if base in \"GC\":\n            gc = gc + 1\n    return gc / len(seq)\n\n\ndef write_report(rows, path):\n    with open(path, \"w\", newline=\"\",\n              encoding=\"utf-8\") as f:\n        w = csv.writer(f, delimiter=\"\\t\",\n                       lineterminator=\"\\n\")\n        w.writerow([\"id\", \"length\", \"gc\"])\n        w.writerows(rows)\n\n\ndef read_fasta(path):\n    records = []\n    with open(path, encoding=\"utf-8\") as f:\n        for line in f:\n            line = line.strip()\n            if line.startswith(\">\"):\n                records.append([line[1:], \"\"])\n            elif not records:\n                raise FastaError(\"нет '>' в начале\")\n            else:\n                records[-1][1] += line.upper()\n    return records\n\"\"\")\n# --- программа ---\n\nfrom seqtools import read_fasta\nwith open(\"t.fasta\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\">a\\nac\\n\\n>b\\n\")\nprint(read_fasta(\"t.fasta\"))",
"stdin": "",
"steps": []
}
]
},
"48": {
"t": "Тесты для <code>read_fasta()</code>",
"e": [
"Мы проверяли функции, глядя на вывод. Тест делает это сам. Файл <code>test_seqtools.py</code> содержит две функции, их имена начинаются с <code>test_</code>.",
"Первая записывает маленький FASTA-файл во временную папку и сравнивает результат <code>read_fasta()</code> с ожидаемым: строка с <code>assert</code> проверяет условие, и если оно ложно, тест не пройден. Вторая проверяет плохой файл: последовательность стоит до первого <code>&gt;</code>, и мы ждем <code>FastaError</code>. Это проверяет <code>with pytest.raises(FastaError):</code>, еще один пример <code>with</code>, не связанный с файлами."
],
"m": "Тестом называют функцию с именем <code>test_...</code>, которая проверяет результат оператором <code>assert</code>; <code>with pytest.raises(FastaError):</code> проходит, только если внутри блока бросается <code>FastaError</code>.",
"s": "pytest documentation: Get Started, https://docs.pytest.org/en/stable/getting-started.html; How to write and report assertions, https://docs.pytest.org/en/stable/how-to/assert.html; How to use temporary directories and files in tests, https://docs.pytest.org/en/stable/how-to/tmp_path.html",
"sec": [
"program",
"Проверка входа: программа целиком"
]
},
"49": {
"t": "Тесты для <code>read_fasta()</code>",
"e": [
"Команда <code>python -m pytest</code> находит такие функции и запускает их; ключ <code>-q</code> просит короткий вывод: две точки значат «оба теста пройдены»."
],
"m": "<code>python -m pytest</code> находит функции <code>test_...</code> и запускает их; точка в выводе <code>-q</code> значит «тест пройден».",
"s": "pytest documentation: Get Started, https://docs.pytest.org/en/stable/getting-started.html; How to write and report assertions, https://docs.pytest.org/en/stable/how-to/assert.html; How to use temporary directories and files in tests, https://docs.pytest.org/en/stable/how-to/tmp_path.html",
"sec": [
"program",
"Проверка входа: программа целиком"
]
},
"50": {
"t": "Вопрос: что будет в первой строке вывода <code>pytest -q</code>?",
"e": [
"Какой из двух тестов ждет исключения?"
],
"a": "Правильный ответ б: <code>.F</code>. <code>test_two_records</code> проходит (точка), а в <code>test_no_header</code> исключения нет: <code>pytest</code> пишет <code>DID NOT RAISE FastaError</code> и ставит <code>F</code>.",
"sec": [
"program",
"Проверка входа: программа целиком"
]
},
"51": {
"t": "Шпаргалка блока 5",
"e": [
"Правила блока «Проверка входа: программа целиком»: Проверять вход до анализа: формат файла в <code>read_fasta()</code>, каждую запись в <code>main()</code>; Открывать файл в <code>try</code> (EAFP), а не проверять заранее (LBYL); Бросать <code>FastaError</code> из <code>read_fasta()</code>, ловить в <code>main()</code>; Завершать программу при плохом файле: <code>logger.error()</code>, затем <code>sys.exit(\"ошибка: ...\")</code>; Пропускать плохую запись с <code>logger.warning()</code>; Проверять функции тестами: <code>assert</code>, <code>pytest.raises</code>."
],
"sec": [
"program",
"Проверка входа: программа целиком"
]
},
"52": {
"t": "Итоги",
"e": [
"Подведем итог. Мы начали с вопроса, как прочитать FASTA-файл и не сломаться на плохих данных. Файл открываем с <code>with</code> и кодировкой, таблицы пишем модулем <code>csv</code>. Вход проверяем до анализа: формат файла и каждую запись, а об ошибке формата сообщаем своим исключением.",
"Ловим только то, что умеем обработать, и там, где знаем, что делать: плохой файл останавливает программу с понятным сообщением, плохая запись пропускается, и в обоих случаях причина остается в журнале. Самые неприятные ошибки тихие, и для них есть <code>repr()</code>, отладчик и тесты. В настоящей работе FASTA обычно читают готовой библиотекой Biopython, но теперь вы знаете, что она делает внутри."
],
"m": "Файлы открывают с <code>with</code> и <code>encoding</code>; вход проверяют до анализа, формат файла и каждую запись; ловят только то, что умеют обработать; плохой файл останавливает программу с сообщением и кодом 1, плохая запись пропускается, причина в обоих случаях остается в журнале; тихие ошибки ищут <code>repr()</code>, отладчиком и тестами.",
"sec": [
"summary",
"Итоги лекции"
]
},
"53": {
"t": "Задача 7: что выведет программа?",
"e": [
"Сначала предскажите вывод сами, строку за строкой, и только потом листайте разбор или запускайте код."
],
"a": "Вывод: <code>4\n''</code>.",
"sec": [
"self-check",
"Задачи для самопроверки"
],
"code": [
{
"name": "Пример",
"src": "with open(\"ids.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"a\\nb\\n\")\nwith open(\"ids.txt\", encoding=\"utf-8\") as f:\n    print(len(f.read()))\n    print(repr(f.readline()))",
"stdin": "",
"steps": []
}
]
},
"54": {
"t": "Задача 8: что выведет программа?",
"e": [
"Сначала предскажите вывод сами, строку за строкой, и только потом листайте разбор или запускайте код."
],
"a": "Вывод: <code>seq1,\"GC, AT\",17</code>.",
"sec": [
"self-check",
"Задачи для самопроверки"
],
"code": [
{
"name": "Пример",
"src": "import csv\nimport sys\nw = csv.writer(sys.stdout)\nw.writerow([\"seq1\", \"GC, AT\", 17])",
"stdin": "",
"steps": []
}
]
},
"55": {
"t": "Задача 9: что выведет программа?",
"e": [
"Сначала предскажите вывод сами, строку за строкой, и только потом листайте разбор или запускайте код."
],
"a": "Вывод: <code>OSError</code>.",
"sec": [
"self-check",
"Задачи для самопроверки"
],
"code": [
{
"name": "Пример",
"src": "try:\n    with open(\"нет.txt\", encoding=\"utf-8\") as f:\n        print(f.read())\nexcept OSError:\n    print(\"OSError\")\nexcept FileNotFoundError:\n    print(\"FileNotFoundError\")",
"stdin": "",
"steps": []
}
]
},
"56": {
"t": "Задача 10: что выведет программа?",
"e": [
"Сначала предскажите вывод сами, строку за строкой, и только потом листайте разбор или запускайте код."
],
"a": "Вывод: <code>finally 3\n3\nfinally x\nValueError: invalid literal for int() with base 10: 'x'</code>.",
"sec": [
"self-check",
"Задачи для самопроверки"
],
"code": [
{
"name": "Пример",
"src": "def to_int(s):\n    try:\n        return int(s)\n    finally:\n        print(\"finally\", s)\nprint(to_int(\"3\"))\nprint(to_int(\"x\"))\nprint(\"конец\")",
"stdin": "",
"steps": []
}
]
},
"57": {
"t": "Благодарю за внимание",
"e": [
"Задачи к лекции на сайте практик, материалы в канале курса."
]
}
}
};
