import { decodeMessage, encodeMessage, MaxLengthError, MaxSizeError, message, reader, streamMessage } from 'protons-runtime'
import type { Codec, DecodeOptions } from 'protons-runtime'
import type { Uint8ArrayList } from 'uint8arraylist'

export interface MergeLeaf {
  values: number[]
  label: string
}

export interface MergeLeafInput {
  values?: number[]
  label?: string
}

export namespace MergeLeaf {
  let _codec: Codec<MergeLeaf, MergeLeafInput>

  export const codec = (): Codec<MergeLeaf, MergeLeafInput> => {
    if (_codec == null) {
      _codec = message<MergeLeaf, MergeLeafInput>((obj, w, opts = {}) => {
        if (opts.lengthDelimited !== false) {
          w.fork()
        }

        if (obj.values != null && obj.values.length > 0) {
          w.uint32(10)
          w.fork()

          for (const value of obj.values) {
            w.uint32(value)
          }

          w.ldelim()
        }

        if ((obj.label != null && obj.label !== '')) {
          w.uint32(18)
          w.string(obj.label)
        }

        if (opts.lengthDelimited !== false) {
          w.ldelim()
        }
      }, (r, length, opts = {}, target) => {
        const obj: any = target ?? {
          values: [],
          label: ''
        }

        const end = length == null ? r.len : r.pos + length

        while (r.pos < end) {
          const tag = r.uint32()

          switch (tag >>> 3) {
            case 1: {
              const b = r.bytes()
              const r2 = reader(b)

              while (r2.pos < r2.len) {
                if (opts.limits?.values != null && obj.values.length === opts.limits.values) {
                  throw new MaxLengthError('Decode error - repeated field "values" had too many elements')
                }

                obj.values.push(r2.uint32())
              }

              break
            }
            case 2: {
              obj.label = r.string()
              break
            }
            default: {
              r.skipType(tag & 7)
              break
            }
          }
        }

        return obj
      }, function * (r, length, prefix, opts = {}) {
        const obj = {
          values: 0
        }

        const end = length == null ? r.len : r.pos + length

        if (prefix !== '.') {
          yield {
            field: prefix.endsWith('.') ? prefix.substring(0, prefix.length - 1) : prefix,
            type: 'start',
            message: 'MergeLeaf'
          }
        }

        while (r.pos < end) {
          const tag = r.uint32()

          switch (tag >>> 3) {
            case 1: {
              const b = r.bytes()
              const r2 = reader(b)

              while (r2.pos < r2.len) {
                if (opts.limits?.values != null && obj.values === opts.limits.values) {
                  throw new MaxLengthError('Streaming decode error - repeated field "values" had too many elements')
                }

                yield {
                  field: `${prefix}values[]`,
                  index: obj.values,
                  value: r2.uint32()
                }

                obj.values++
              }

              break
            }
            case 2: {
              yield {
                field: `${prefix}label`,
                value: r.string()
              }
              break
            }
            default: {
              r.skipType(tag & 7)
              break
            }
          }
        }

        if (prefix !== '.') {
          yield {
            field: prefix.endsWith('.') ? prefix.substring(0, prefix.length - 1) : prefix,
            type: 'end',
            message: 'MergeLeaf'
          }
        }
      })
    }

    return _codec
  }

  export interface MergeLeafValuesFieldEvent {
    field: '.values[]'
    index: number
    value: number
  }

  export interface MergeLeafLabelFieldEvent {
    field: '.label'
    value: string
  }

  export function encode (obj: MergeLeafInput): Uint8Array<ArrayBuffer> {
    return encodeMessage(obj, MergeLeaf.codec())
  }

  export function decode (buf: Uint8Array | Uint8ArrayList, opts?: DecodeOptions<MergeLeaf>): MergeLeaf {
    return decodeMessage(buf, MergeLeaf.codec(), opts)
  }

  export function stream (buf: Uint8Array | Uint8ArrayList, opts?: DecodeOptions<MergeLeaf>): Generator<MergeLeafValuesFieldEvent | MergeLeafLabelFieldEvent> {
    return streamMessage(buf, MergeLeaf.codec(), opts)
  }
}

export interface MergeInner {
  items: string[]
  name: string
  count: number
  leaf?: MergeLeaf
  leaves: Map<string, MergeLeaf>
}

export interface MergeInnerInput {
  items?: string[]
  name?: string
  count?: number
  leaf?: MergeLeafInput
  leaves?: Map<string, MergeLeafInput>
}

export namespace MergeInner {
  export interface MergeInner$leavesEntry {
    key: string
    value?: MergeLeaf
  }

  export interface MergeInner$leavesEntryInput {
    key?: string
    value?: MergeLeafInput
  }

  export namespace MergeInner$leavesEntry {
    let _codec: Codec<MergeInner$leavesEntry, MergeInner$leavesEntryInput>

    export const codec = (): Codec<MergeInner$leavesEntry, MergeInner$leavesEntryInput> => {
      if (_codec == null) {
        _codec = message<MergeInner$leavesEntry, MergeInner$leavesEntryInput>((obj, w, opts = {}) => {
          if (opts.lengthDelimited !== false) {
            w.fork()
          }

          if ((obj.key != null && obj.key !== '')) {
            w.uint32(10)
            w.string(obj.key)
          }

          if (obj.value != null) {
            w.uint32(18)
            MergeLeaf.codec().encode(obj.value, w)
          }

          if (opts.lengthDelimited !== false) {
            w.ldelim()
          }
        }, (r, length, opts = {}, target) => {
          const obj: any = target ?? {
            key: ''
          }

          const end = length == null ? r.len : r.pos + length

          while (r.pos < end) {
            const tag = r.uint32()

            switch (tag >>> 3) {
              case 1: {
                obj.key = r.string()
                break
              }
              case 2: {
                obj.value = MergeLeaf.codec().decode(r, r.uint32(), {
                  limits: opts.limits?.value
                }, obj.value)
                break
              }
              default: {
                r.skipType(tag & 7)
                break
              }
            }
          }

          return obj
        }, function * (r, length, prefix, opts = {}) {
          const end = length == null ? r.len : r.pos + length

          if (prefix !== '.') {
            yield {
              field: prefix.endsWith('.') ? prefix.substring(0, prefix.length - 1) : prefix,
              type: 'start',
              message: 'MergeInner.MergeInner$leavesEntry'
            }
          }

          while (r.pos < end) {
            const tag = r.uint32()

            switch (tag >>> 3) {
              case 1: {
                yield {
                  field: `${prefix}key`,
                  value: r.string()
                }
                break
              }
              case 2: {
                yield * MergeLeaf.codec().stream(r, r.uint32(), `${prefix}value.`, {
                  limits: opts.limits?.value
                })

                break
              }
              default: {
                r.skipType(tag & 7)
                break
              }
            }
          }

          if (prefix !== '.') {
            yield {
              field: prefix.endsWith('.') ? prefix.substring(0, prefix.length - 1) : prefix,
              type: 'end',
              message: 'MergeInner.MergeInner$leavesEntry'
            }
          }
        })
      }

      return _codec
    }

    export interface MergeInner$leavesEntryKeyFieldEvent {
      field: '.key'
      value: string
    }

    export interface MergeInner$leavesEntryValueMessageStart {
      field: '.value'
      type: 'start'
    }

    export interface MergeInner$leavesEntryValueMessageEnd {
      field: '.value'
      type: 'end'
    }

    export interface MergeInner$leavesEntryValueValuesFieldEvent {
      field: '.value.values[]'
      index: number
      value: number
    }

    export interface MergeInner$leavesEntryValueLabelFieldEvent {
      field: '.value.label'
      value: string
    }

    export function encode (obj: MergeInner$leavesEntryInput): Uint8Array<ArrayBuffer> {
      return encodeMessage(obj, MergeInner$leavesEntry.codec())
    }

    export function decode (buf: Uint8Array | Uint8ArrayList, opts?: DecodeOptions<MergeInner$leavesEntry>): MergeInner$leavesEntry {
      return decodeMessage(buf, MergeInner$leavesEntry.codec(), opts)
    }

    export function stream (buf: Uint8Array | Uint8ArrayList, opts?: DecodeOptions<MergeInner$leavesEntry>): Generator<MergeInner$leavesEntryKeyFieldEvent | MergeInner$leavesEntryValueMessageStart | MergeInner$leavesEntryValueMessageEnd | MergeInner$leavesEntryValueValuesFieldEvent | MergeInner$leavesEntryValueLabelFieldEvent> {
      return streamMessage(buf, MergeInner$leavesEntry.codec(), opts)
    }
  }

  let _codec: Codec<MergeInner, MergeInnerInput>

  export const codec = (): Codec<MergeInner, MergeInnerInput> => {
    if (_codec == null) {
      _codec = message<MergeInner, MergeInnerInput>((obj, w, opts = {}) => {
        if (opts.lengthDelimited !== false) {
          w.fork()
        }

        if (obj.items != null && obj.items.length > 0) {
          for (const value of obj.items) {
            w.uint32(10)
            w.string(value)
          }
        }

        if ((obj.name != null && obj.name !== '')) {
          w.uint32(18)
          w.string(obj.name)
        }

        if ((obj.count != null && obj.count !== 0)) {
          w.uint32(24)
          w.uint32(obj.count)
        }

        if (obj.leaf != null) {
          w.uint32(34)
          MergeLeaf.codec().encode(obj.leaf, w)
        }

        if (obj.leaves != null && obj.leaves.size > 0) {
          for (const [key, value] of obj.leaves.entries()) {
            w.uint32(42)
            MergeInner.MergeInner$leavesEntry.codec().encode({ key, value }, w)
          }
        }

        if (opts.lengthDelimited !== false) {
          w.ldelim()
        }
      }, (r, length, opts = {}, target) => {
        const obj: any = target ?? {
          items: [],
          name: '',
          count: 0,
          leaves: new Map<string, MergeLeaf>()
        }

        const end = length == null ? r.len : r.pos + length

        while (r.pos < end) {
          const tag = r.uint32()

          switch (tag >>> 3) {
            case 1: {
              if (opts.limits?.items != null && obj.items.length === opts.limits.items) {
                throw new MaxLengthError('Decode error - repeated field "items" had too many elements')
              }

              obj.items.push(r.string())
              break
            }
            case 2: {
              obj.name = r.string()
              break
            }
            case 3: {
              obj.count = r.uint32()
              break
            }
            case 4: {
              obj.leaf = MergeLeaf.codec().decode(r, r.uint32(), {
                limits: opts.limits?.leaf
              }, obj.leaf)
              break
            }
            case 5: {
              if (opts.limits?.leaves != null && obj.leaves.size === opts.limits.leaves) {
                throw new MaxSizeError('Decode error - map field "leaves" had too many elements')
              }

              const entry = MergeInner.MergeInner$leavesEntry.codec().decode(r, r.uint32(), {
                limits: {
                  value: opts.limits?.leaves$value
                }
              })
              obj.leaves.set(entry.key, entry.value)
              break
            }
            default: {
              r.skipType(tag & 7)
              break
            }
          }
        }

        return obj
      }, function * (r, length, prefix, opts = {}) {
        const obj = {
          items: 0,
          leaves: 0
        }

        const end = length == null ? r.len : r.pos + length

        if (prefix !== '.') {
          yield {
            field: prefix.endsWith('.') ? prefix.substring(0, prefix.length - 1) : prefix,
            type: 'start',
            message: 'MergeInner'
          }
        }

        while (r.pos < end) {
          const tag = r.uint32()

          switch (tag >>> 3) {
            case 1: {
              if (opts.limits?.items != null && obj.items === opts.limits.items) {
                throw new MaxLengthError('Streaming decode error - repeated field "items" had too many elements')
              }

              yield {
                field: `${prefix}items[]`,
                index: obj.items,
                value: r.string()
              }

              obj.items++

              break
            }
            case 2: {
              yield {
                field: `${prefix}name`,
                value: r.string()
              }
              break
            }
            case 3: {
              yield {
                field: `${prefix}count`,
                value: r.uint32()
              }
              break
            }
            case 4: {
              yield * MergeLeaf.codec().stream(r, r.uint32(), `${prefix}leaf.`, {
                limits: opts.limits?.leaf
              })

              break
            }
            case 5: {
              if (opts.limits?.leaves != null && obj.leaves === opts.limits.leaves) {
                throw new MaxLengthError('Decode error - map field "leaves" had too many elements')
              }

              yield * MergeInner.MergeInner$leavesEntry.codec().stream(r, r.uint32(), `${prefix}leaves{}.`, {
                limits: {
                  value: opts.limits?.leaves$value
                }
              })

              obj.leaves++

              break
            }
            default: {
              r.skipType(tag & 7)
              break
            }
          }
        }

        if (prefix !== '.') {
          yield {
            field: prefix.endsWith('.') ? prefix.substring(0, prefix.length - 1) : prefix,
            type: 'end',
            message: 'MergeInner'
          }
        }
      })
    }

    return _codec
  }

  export interface MergeInnerItemsFieldEvent {
    field: '.items[]'
    index: number
    value: string
  }

  export interface MergeInnerNameFieldEvent {
    field: '.name'
    value: string
  }

  export interface MergeInnerCountFieldEvent {
    field: '.count'
    value: number
  }

  export interface MergeInnerLeafMessageStart {
    field: '.leaf'
    type: 'start'
  }

  export interface MergeInnerLeafMessageEnd {
    field: '.leaf'
    type: 'end'
  }

  export interface MergeInnerLeafValuesFieldEvent {
    field: '.leaf.values[]'
    index: number
    value: number
  }

  export interface MergeInnerLeafLabelFieldEvent {
    field: '.leaf.label'
    value: string
  }

  export interface MergeInnerLeavesValuesFieldEvent {
    field: '.leaves{}.values[]'
    index: number
    value: MergeLeaf
    key: string
  }

  export interface MergeInnerLeavesLabelFieldEvent {
    field: '.leaves{}.label'
    value: MergeLeaf
    key: string
  }

  export interface MergeInnerLeavesMessageStartEvent {
    field: '.leaves{}'
    key: string
    type: 'start'
    message: string
  }

  export interface MergeInnerLeavesMessageEndEvent {
    field: '.leaves{}'
    key: string
    type: 'end'
    message: string
  }

  export function encode (obj: MergeInnerInput): Uint8Array<ArrayBuffer> {
    return encodeMessage(obj, MergeInner.codec())
  }

  export function decode (buf: Uint8Array | Uint8ArrayList, opts?: DecodeOptions<MergeInner>): MergeInner {
    return decodeMessage(buf, MergeInner.codec(), opts)
  }

  export function stream (buf: Uint8Array | Uint8ArrayList, opts?: DecodeOptions<MergeInner>): Generator<MergeInnerItemsFieldEvent | MergeInnerNameFieldEvent | MergeInnerCountFieldEvent | MergeInnerLeafMessageStart | MergeInnerLeafMessageEnd | MergeInnerLeafValuesFieldEvent | MergeInnerLeafLabelFieldEvent | MergeInnerLeavesValuesFieldEvent | MergeInnerLeavesLabelFieldEvent | MergeInnerLeavesMessageStartEvent | MergeInnerLeavesMessageEndEvent> {
    return streamMessage(buf, MergeInner.codec(), opts)
  }
}

export interface MergeOuter {
  inner?: MergeInner
  list: MergeInner[]
  leafChoice?: MergeLeaf
  text?: string
}

export interface MergeOuterInput {
  inner?: MergeInnerInput
  list?: MergeInnerInput[]
  leafChoice?: MergeLeafInput
  text?: string
}

export namespace MergeOuter {
  let _codec: Codec<MergeOuter, MergeOuterInput>

  export const codec = (): Codec<MergeOuter, MergeOuterInput> => {
    if (_codec == null) {
      _codec = message<MergeOuter, MergeOuterInput>((obj, w, opts = {}) => {
        if (opts.lengthDelimited !== false) {
          w.fork()
        }

        obj = { ...obj }

        if (obj.text != null) {
          obj.leafChoice = undefined
        }

        if (obj.leafChoice != null) {
          obj.text = undefined
        }

        if (obj.inner != null) {
          w.uint32(10)
          MergeInner.codec().encode(obj.inner, w)
        }

        if (obj.list != null && obj.list.length > 0) {
          for (const value of obj.list) {
            w.uint32(18)
            MergeInner.codec().encode(value, w)
          }
        }

        if (obj.leafChoice != null) {
          w.uint32(26)
          MergeLeaf.codec().encode(obj.leafChoice, w)
        }

        if (obj.text != null) {
          w.uint32(34)
          w.string(obj.text)
        }

        if (opts.lengthDelimited !== false) {
          w.ldelim()
        }
      }, (r, length, opts = {}, target) => {
        const obj: any = target ?? {
          list: []
        }

        const end = length == null ? r.len : r.pos + length

        while (r.pos < end) {
          const tag = r.uint32()

          switch (tag >>> 3) {
            case 1: {
              obj.inner = MergeInner.codec().decode(r, r.uint32(), {
                limits: opts.limits?.inner
              }, obj.inner)
              break
            }
            case 2: {
              if (opts.limits?.list != null && obj.list.length === opts.limits.list) {
                throw new MaxLengthError('Decode error - repeated field "list" had too many elements')
              }

              obj.list.push(MergeInner.codec().decode(r, r.uint32(), {
                limits: opts.limits?.list$
              }))
              break
            }
            case 3: {
              obj.leafChoice = MergeLeaf.codec().decode(r, r.uint32(), {
                limits: opts.limits?.leafChoice
              }, obj.leafChoice)

              if (obj.text != null) {
                delete obj.text
              }

              break
            }
            case 4: {
              obj.text = r.string()

              if (obj.leafChoice != null) {
                delete obj.leafChoice
              }

              break
            }
            default: {
              r.skipType(tag & 7)
              break
            }
          }
        }

        return obj
      }, function * (r, length, prefix, opts = {}) {
        const obj = {
          list: 0
        }

        const end = length == null ? r.len : r.pos + length

        if (prefix !== '.') {
          yield {
            field: prefix.endsWith('.') ? prefix.substring(0, prefix.length - 1) : prefix,
            type: 'start',
            message: 'MergeOuter'
          }
        }

        while (r.pos < end) {
          const tag = r.uint32()

          switch (tag >>> 3) {
            case 1: {
              yield * MergeInner.codec().stream(r, r.uint32(), `${prefix}inner.`, {
                limits: opts.limits?.inner
              })

              break
            }
            case 2: {
              if (opts.limits?.list != null && obj.list === opts.limits.list) {
                throw new MaxLengthError('Streaming decode error - repeated field "list" had too many elements')
              }

              for (const evt of MergeInner.codec().stream(r, r.uint32(), `${prefix}list[].`, {
                limits: opts.limits?.list$
              })) {
                yield {
                  ...evt,
                  index: obj.list
                }
              }

              obj.list++

              break
            }
            case 3: {
              yield * MergeLeaf.codec().stream(r, r.uint32(), `${prefix}leafChoice.`, {
                limits: opts.limits?.leafChoice
              })

              break
            }
            case 4: {
              yield {
                field: `${prefix}text`,
                value: r.string()
              }
              break
            }
            default: {
              r.skipType(tag & 7)
              break
            }
          }
        }

        if (prefix !== '.') {
          yield {
            field: prefix.endsWith('.') ? prefix.substring(0, prefix.length - 1) : prefix,
            type: 'end',
            message: 'MergeOuter'
          }
        }
      })
    }

    return _codec
  }

  export interface MergeOuterInnerMessageStart {
    field: '.inner'
    type: 'start'
  }

  export interface MergeOuterInnerMessageEnd {
    field: '.inner'
    type: 'end'
  }

  export interface MergeOuterInnerItemsFieldEvent {
    field: '.inner.items[]'
    index: number
    value: string
  }

  export interface MergeOuterInnerNameFieldEvent {
    field: '.inner.name'
    value: string
  }

  export interface MergeOuterInnerCountFieldEvent {
    field: '.inner.count'
    value: number
  }

  export interface MergeOuterInnerLeafMessageStart {
    field: '.inner.leaf'
    type: 'start'
  }

  export interface MergeOuterInnerLeafMessageEnd {
    field: '.inner.leaf'
    type: 'end'
  }

  export interface MergeOuterInnerLeafValuesFieldEvent {
    field: '.inner.leaf.values[]'
    index: number
    value: number
  }

  export interface MergeOuterInnerLeafLabelFieldEvent {
    field: '.inner.leaf.label'
    value: string
  }

  export interface MergeOuterInnerLeavesValuesFieldEvent {
    field: '.inner.leaves{}.values[]'
    index: number
    value: MergeLeaf
    key: string
  }

  export interface MergeOuterInnerLeavesLabelFieldEvent {
    field: '.inner.leaves{}.label'
    value: MergeLeaf
    key: string
  }

  export interface MergeOuterInnerLeavesMessageStartEvent {
    field: '.inner.leaves{}'
    key: string
    type: 'start'
    message: string
  }

  export interface MergeOuterInnerLeavesMessageEndEvent {
    field: '.inner.leaves{}'
    key: string
    type: 'end'
    message: string
  }

  export interface MergeOuterListItemsFieldEvent {
    field: '.list[].items[]'
    index: number
    value: string
  }

  export interface MergeOuterListNameFieldEvent {
    field: '.list[].name'
    value: string
    index: number
  }

  export interface MergeOuterListCountFieldEvent {
    field: '.list[].count'
    value: number
    index: number
  }

  export interface MergeOuterListLeafMessageStart {
    field: '.list[].leaf'
    type: 'start'
    index: number
  }

  export interface MergeOuterListLeafMessageEnd {
    field: '.list[].leaf'
    type: 'end'
    index: number
  }

  export interface MergeOuterListLeafValuesFieldEvent {
    field: '.list[].leaf.values[]'
    index: number
    value: number
  }

  export interface MergeOuterListLeafLabelFieldEvent {
    field: '.list[].leaf.label'
    value: string
    index: number
  }

  export interface MergeOuterListLeavesValuesFieldEvent {
    field: '.list[].leaves{}.values[]'
    index: number
    value: MergeLeaf
    key: string
  }

  export interface MergeOuterListLeavesLabelFieldEvent {
    field: '.list[].leaves{}.label'
    value: MergeLeaf
    key: string
    index: number
  }

  export interface MergeOuterListLeavesMessageStartEvent {
    field: '.list[].leaves{}'
    key: string
    type: 'start'
    message: string
    index: number
  }

  export interface MergeOuterListLeavesMessageEndEvent {
    field: '.list[].leaves{}'
    key: string
    type: 'end'
    message: string
    index: number
  }

  export interface MergeOuterListMessageStartEvent {
    field: '.list[]'
    index: number
    type: 'start'
    message: string
  }

  export interface MergeOuterListMessageEndEvent {
    field: '.list[]'
    index: number
    type: 'end'
    message: string
  }

  export interface MergeOuterLeafChoiceMessageStart {
    field: '.leafChoice'
    type: 'start'
  }

  export interface MergeOuterLeafChoiceMessageEnd {
    field: '.leafChoice'
    type: 'end'
  }

  export interface MergeOuterLeafChoiceValuesFieldEvent {
    field: '.leafChoice.values[]'
    index: number
    value: number
  }

  export interface MergeOuterLeafChoiceLabelFieldEvent {
    field: '.leafChoice.label'
    value: string
  }

  export interface MergeOuterTextFieldEvent {
    field: '.text'
    value: string
  }

  export function encode (obj: MergeOuterInput): Uint8Array<ArrayBuffer> {
    return encodeMessage(obj, MergeOuter.codec())
  }

  export function decode (buf: Uint8Array | Uint8ArrayList, opts?: DecodeOptions<MergeOuter>): MergeOuter {
    return decodeMessage(buf, MergeOuter.codec(), opts)
  }

  export function stream (buf: Uint8Array | Uint8ArrayList, opts?: DecodeOptions<MergeOuter>): Generator<MergeOuterInnerMessageStart | MergeOuterInnerMessageEnd | MergeOuterInnerItemsFieldEvent | MergeOuterInnerNameFieldEvent | MergeOuterInnerCountFieldEvent | MergeOuterInnerLeafMessageStart | MergeOuterInnerLeafMessageEnd | MergeOuterInnerLeafValuesFieldEvent | MergeOuterInnerLeafLabelFieldEvent | MergeOuterInnerLeavesValuesFieldEvent | MergeOuterInnerLeavesLabelFieldEvent | MergeOuterInnerLeavesMessageStartEvent | MergeOuterInnerLeavesMessageEndEvent | MergeOuterListItemsFieldEvent | MergeOuterListNameFieldEvent | MergeOuterListCountFieldEvent | MergeOuterListLeafMessageStart | MergeOuterListLeafMessageEnd | MergeOuterListLeafValuesFieldEvent | MergeOuterListLeafLabelFieldEvent | MergeOuterListLeavesValuesFieldEvent | MergeOuterListLeavesLabelFieldEvent | MergeOuterListLeavesMessageStartEvent | MergeOuterListLeavesMessageEndEvent | MergeOuterListMessageStartEvent | MergeOuterListMessageEndEvent | MergeOuterLeafChoiceMessageStart | MergeOuterLeafChoiceMessageEnd | MergeOuterLeafChoiceValuesFieldEvent | MergeOuterLeafChoiceLabelFieldEvent | MergeOuterTextFieldEvent> {
    return streamMessage(buf, MergeOuter.codec(), opts)
  }
}

export interface MergeWrap {
  outer?: MergeOuter
}

export interface MergeWrapInput {
  outer?: MergeOuterInput
}

export namespace MergeWrap {
  let _codec: Codec<MergeWrap, MergeWrapInput>

  export const codec = (): Codec<MergeWrap, MergeWrapInput> => {
    if (_codec == null) {
      _codec = message<MergeWrap, MergeWrapInput>((obj, w, opts = {}) => {
        if (opts.lengthDelimited !== false) {
          w.fork()
        }

        if (obj.outer != null) {
          w.uint32(10)
          MergeOuter.codec().encode(obj.outer, w)
        }

        if (opts.lengthDelimited !== false) {
          w.ldelim()
        }
      }, (r, length, opts = {}, target) => {
        const obj: any = target ?? {}

        const end = length == null ? r.len : r.pos + length

        while (r.pos < end) {
          const tag = r.uint32()

          switch (tag >>> 3) {
            case 1: {
              obj.outer = MergeOuter.codec().decode(r, r.uint32(), {
                limits: opts.limits?.outer
              }, obj.outer)
              break
            }
            default: {
              r.skipType(tag & 7)
              break
            }
          }
        }

        return obj
      }, function * (r, length, prefix, opts = {}) {
        const end = length == null ? r.len : r.pos + length

        if (prefix !== '.') {
          yield {
            field: prefix.endsWith('.') ? prefix.substring(0, prefix.length - 1) : prefix,
            type: 'start',
            message: 'MergeWrap'
          }
        }

        while (r.pos < end) {
          const tag = r.uint32()

          switch (tag >>> 3) {
            case 1: {
              yield * MergeOuter.codec().stream(r, r.uint32(), `${prefix}outer.`, {
                limits: opts.limits?.outer
              })

              break
            }
            default: {
              r.skipType(tag & 7)
              break
            }
          }
        }

        if (prefix !== '.') {
          yield {
            field: prefix.endsWith('.') ? prefix.substring(0, prefix.length - 1) : prefix,
            type: 'end',
            message: 'MergeWrap'
          }
        }
      })
    }

    return _codec
  }

  export interface MergeWrapOuterMessageStart {
    field: '.outer'
    type: 'start'
  }

  export interface MergeWrapOuterMessageEnd {
    field: '.outer'
    type: 'end'
  }

  export interface MergeWrapOuterInnerMessageStart {
    field: '.outer.inner'
    type: 'start'
  }

  export interface MergeWrapOuterInnerMessageEnd {
    field: '.outer.inner'
    type: 'end'
  }

  export interface MergeWrapOuterInnerItemsFieldEvent {
    field: '.outer.inner.items[]'
    index: number
    value: string
  }

  export interface MergeWrapOuterInnerNameFieldEvent {
    field: '.outer.inner.name'
    value: string
  }

  export interface MergeWrapOuterInnerCountFieldEvent {
    field: '.outer.inner.count'
    value: number
  }

  export interface MergeWrapOuterInnerLeafMessageStart {
    field: '.outer.inner.leaf'
    type: 'start'
  }

  export interface MergeWrapOuterInnerLeafMessageEnd {
    field: '.outer.inner.leaf'
    type: 'end'
  }

  export interface MergeWrapOuterInnerLeafValuesFieldEvent {
    field: '.outer.inner.leaf.values[]'
    index: number
    value: number
  }

  export interface MergeWrapOuterInnerLeafLabelFieldEvent {
    field: '.outer.inner.leaf.label'
    value: string
  }

  export interface MergeWrapOuterInnerLeavesValuesFieldEvent {
    field: '.outer.inner.leaves{}.values[]'
    index: number
    value: MergeLeaf
    key: string
  }

  export interface MergeWrapOuterInnerLeavesLabelFieldEvent {
    field: '.outer.inner.leaves{}.label'
    value: MergeLeaf
    key: string
  }

  export interface MergeWrapOuterInnerLeavesMessageStartEvent {
    field: '.outer.inner.leaves{}'
    key: string
    type: 'start'
    message: string
  }

  export interface MergeWrapOuterInnerLeavesMessageEndEvent {
    field: '.outer.inner.leaves{}'
    key: string
    type: 'end'
    message: string
  }

  export interface MergeWrapOuterListItemsFieldEvent {
    field: '.outer.list[].items[]'
    index: number
    value: string
  }

  export interface MergeWrapOuterListNameFieldEvent {
    field: '.outer.list[].name'
    value: string
    index: number
  }

  export interface MergeWrapOuterListCountFieldEvent {
    field: '.outer.list[].count'
    value: number
    index: number
  }

  export interface MergeWrapOuterListLeafMessageStart {
    field: '.outer.list[].leaf'
    type: 'start'
    index: number
  }

  export interface MergeWrapOuterListLeafMessageEnd {
    field: '.outer.list[].leaf'
    type: 'end'
    index: number
  }

  export interface MergeWrapOuterListLeafValuesFieldEvent {
    field: '.outer.list[].leaf.values[]'
    index: number
    value: number
  }

  export interface MergeWrapOuterListLeafLabelFieldEvent {
    field: '.outer.list[].leaf.label'
    value: string
    index: number
  }

  export interface MergeWrapOuterListLeavesValuesFieldEvent {
    field: '.outer.list[].leaves{}.values[]'
    index: number
    value: MergeLeaf
    key: string
  }

  export interface MergeWrapOuterListLeavesLabelFieldEvent {
    field: '.outer.list[].leaves{}.label'
    value: MergeLeaf
    key: string
    index: number
  }

  export interface MergeWrapOuterListLeavesMessageStartEvent {
    field: '.outer.list[].leaves{}'
    key: string
    type: 'start'
    message: string
    index: number
  }

  export interface MergeWrapOuterListLeavesMessageEndEvent {
    field: '.outer.list[].leaves{}'
    key: string
    type: 'end'
    message: string
    index: number
  }

  export interface MergeWrapOuterListMessageStartEvent {
    field: '.outer.list[]'
    index: number
    type: 'start'
    message: string
  }

  export interface MergeWrapOuterListMessageEndEvent {
    field: '.outer.list[]'
    index: number
    type: 'end'
    message: string
  }

  export interface MergeWrapOuterLeafChoiceMessageStart {
    field: '.outer.leafChoice'
    type: 'start'
  }

  export interface MergeWrapOuterLeafChoiceMessageEnd {
    field: '.outer.leafChoice'
    type: 'end'
  }

  export interface MergeWrapOuterLeafChoiceValuesFieldEvent {
    field: '.outer.leafChoice.values[]'
    index: number
    value: number
  }

  export interface MergeWrapOuterLeafChoiceLabelFieldEvent {
    field: '.outer.leafChoice.label'
    value: string
  }

  export interface MergeWrapOuterTextFieldEvent {
    field: '.outer.text'
    value: string
  }

  export function encode (obj: MergeWrapInput): Uint8Array<ArrayBuffer> {
    return encodeMessage(obj, MergeWrap.codec())
  }

  export function decode (buf: Uint8Array | Uint8ArrayList, opts?: DecodeOptions<MergeWrap>): MergeWrap {
    return decodeMessage(buf, MergeWrap.codec(), opts)
  }

  export function stream (buf: Uint8Array | Uint8ArrayList, opts?: DecodeOptions<MergeWrap>): Generator<MergeWrapOuterMessageStart | MergeWrapOuterMessageEnd | MergeWrapOuterInnerMessageStart | MergeWrapOuterInnerMessageEnd | MergeWrapOuterInnerItemsFieldEvent | MergeWrapOuterInnerNameFieldEvent | MergeWrapOuterInnerCountFieldEvent | MergeWrapOuterInnerLeafMessageStart | MergeWrapOuterInnerLeafMessageEnd | MergeWrapOuterInnerLeafValuesFieldEvent | MergeWrapOuterInnerLeafLabelFieldEvent | MergeWrapOuterInnerLeavesValuesFieldEvent | MergeWrapOuterInnerLeavesLabelFieldEvent | MergeWrapOuterInnerLeavesMessageStartEvent | MergeWrapOuterInnerLeavesMessageEndEvent | MergeWrapOuterListItemsFieldEvent | MergeWrapOuterListNameFieldEvent | MergeWrapOuterListCountFieldEvent | MergeWrapOuterListLeafMessageStart | MergeWrapOuterListLeafMessageEnd | MergeWrapOuterListLeafValuesFieldEvent | MergeWrapOuterListLeafLabelFieldEvent | MergeWrapOuterListLeavesValuesFieldEvent | MergeWrapOuterListLeavesLabelFieldEvent | MergeWrapOuterListLeavesMessageStartEvent | MergeWrapOuterListLeavesMessageEndEvent | MergeWrapOuterListMessageStartEvent | MergeWrapOuterListMessageEndEvent | MergeWrapOuterLeafChoiceMessageStart | MergeWrapOuterLeafChoiceMessageEnd | MergeWrapOuterLeafChoiceValuesFieldEvent | MergeWrapOuterLeafChoiceLabelFieldEvent | MergeWrapOuterTextFieldEvent> {
    return streamMessage(buf, MergeWrap.codec(), opts)
  }
}
