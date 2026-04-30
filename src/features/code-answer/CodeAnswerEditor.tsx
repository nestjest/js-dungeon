import { useState } from 'react'
import CodeMirror from '@uiw/react-codemirror'
import { javascript } from '@codemirror/lang-javascript'
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language'
import { EditorView } from '@codemirror/view'
import { tags } from '@lezer/highlight'
import { Braces, FlaskConical, Send } from 'lucide-react'

type CodeAnswerEditorProps = {
  value: string
  status: 'idle' | 'success' | 'error'
  message: string
  onChange: (value: string) => void
  onCheck: () => void
  onSubmit: () => void
}

const dungeonEditorTheme = EditorView.theme(
  {
    '&': {
      backgroundColor: '#070a10',
      color: '#f7f0d0',
    },
    '.cm-content': {
      caretColor: '#f4b942',
      fontFamily: '"Courier New", Consolas, monospace',
    },
    '.cm-line': {
      color: '#f7f0d0',
    },
    '.cm-gutters': {
      backgroundColor: '#101723',
      color: '#d8c384',
      borderRight: '3px solid #384256',
    },
    '.cm-activeLine': {
      backgroundColor: '#1a2537',
    },
    '.cm-activeLineGutter': {
      backgroundColor: '#1a2537',
      color: '#f4b942',
    },
    '.cm-cursor': {
      borderLeftColor: '#f4b942',
    },
    '&.cm-focused .cm-selectionBackground, .cm-selectionBackground': {
      backgroundColor: 'rgba(244, 185, 66, 0.32)',
    },
    '.cm-matchingBracket': {
      backgroundColor: '#3a2b12',
      outline: '1px solid #f4b942',
    },
    '.cm-placeholder': {
      color: '#8f846b',
    },
  },
  { dark: true },
)

const dungeonHighlightStyle = HighlightStyle.define([
  { tag: tags.keyword, color: '#ff7ab6', fontWeight: '700' },
  { tag: [tags.name, tags.variableName], color: '#f7f0d0' },
  { tag: tags.function(tags.variableName), color: '#79d7ff' },
  { tag: [tags.string, tags.special(tags.string)], color: '#8cff98' },
  { tag: tags.number, color: '#ffd166' },
  { tag: tags.bool, color: '#ffd166' },
  { tag: tags.comment, color: '#ff9f43', fontStyle: 'italic' },
  { tag: tags.operator, color: '#ffffff' },
  { tag: tags.punctuation, color: '#d9e2ff' },
  { tag: tags.propertyName, color: '#67e8f9' },
])

export function CodeAnswerEditor({
  value,
  status,
  message,
  onChange,
  onCheck,
  onSubmit,
}: CodeAnswerEditorProps) {
  const [formatError, setFormatError] = useState('')

  const formatCode = async () => {
    setFormatError('')

    try {
      const [{ format }, babelPlugin, estreePlugin] = await Promise.all([
        import('prettier/standalone'),
        import('prettier/plugins/babel'),
        import('prettier/plugins/estree'),
      ])
      const formatted = await format(value || '', {
        parser: 'babel',
        plugins: [babelPlugin.default, estreePlugin.default],
        semi: false,
        singleQuote: true,
      })
      onChange(formatted.trimEnd())
    } catch {
      setFormatError('Не удалось отформатировать: в коде есть синтаксическая ошибка.')
    }
  }

  const visibleMessage = formatError || message
  const messageStatus = formatError ? 'error' : status

  return (
    <div className={`answer-workspace ${status === 'error' ? 'has-error' : ''}`}>
      <div className="answer-head">
        <label htmlFor="answer-code">Ответ команды</label>
        <button className="ghost-button" type="button" onClick={formatCode}>
          <Braces className="icon" aria-hidden="true" />
          Форматировать
        </button>
      </div>

      <CodeMirror
        id="answer-code"
        value={value}
        height="260px"
        extensions={[
          javascript({ jsx: false, typescript: false }),
          EditorView.lineWrapping,
          dungeonEditorTheme,
          syntaxHighlighting(dungeonHighlightStyle),
        ]}
        basicSetup={{
          autocompletion: true,
          bracketMatching: true,
          closeBrackets: true,
          foldGutter: true,
          highlightActiveLine: true,
          highlightSelectionMatches: true,
          lineNumbers: true,
        }}
        onChange={onChange}
        placeholder="Впишите сюда код решения..."
      />

      {visibleMessage ? (
        <div className={`check-result ${messageStatus}`} role="status">
          <FlaskConical className="icon" aria-hidden="true" />
          <span>{visibleMessage}</span>
        </div>
      ) : null}

      <div className="footer-actions">
        <button className="ghost-button" type="button" onClick={onCheck}>
          <FlaskConical className="icon" aria-hidden="true" />
          Проверить работу кода
        </button>
        <button className="primary-button" type="button" onClick={onSubmit}>
          <Send className="icon" aria-hidden="true" />
          Отправить работу
        </button>
      </div>
    </div>
  )
}
