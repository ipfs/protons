import { decodeMessage, encodeMessage, enumeration, message, streamMessage } from 'protons-runtime'
import type { Codec, DecodeOptions } from 'protons-runtime'
import type { Uint8ArrayList } from 'uint8arraylist'

export enum EnumType {
  Val1 = 'Val1',
  Val2 = 'Val2'
}

enum __EnumTypeValues {
  Val1 = 0,
  Val2 = 1
}

export namespace EnumType {
  export const codec = (): Codec<EnumType, EnumType> => {
    return enumeration<EnumType>(__EnumTypeValues)
  }
}

export interface SubMessage {
  foo: string
  bar: number
}

export interface SubMessageInput {
  foo?: string
  bar?: number
}

export namespace SubMessage {
  let _codec: Codec<SubMessage, SubMessageInput>

  export const codec = (): Codec<SubMessage, SubMessageInput> => {
    if (_codec == null) {
      _codec = message<SubMessage, SubMessageInput>((obj, w, opts = {}) => {
        if (opts.lengthDelimited !== false) {
          w.fork()
        }

        if ((obj.foo != null && obj.foo !== '')) {
          w.uint32(10)
          w.string(obj.foo)
        }

        if ((obj.bar != null && obj.bar !== 0)) {
          w.uint32(16)
          w.uint32(obj.bar)
        }

        if (opts.lengthDelimited !== false) {
          w.ldelim()
        }
      }, (r, length, _opts, target) => {
        const obj: any = target ?? {
          foo: '',
          bar: 0
        }

        const end = length == null ? r.len : r.pos + length

        while (r.pos < end) {
          const tag = r.uint32()

          switch (tag >>> 3) {
            case 1: {
              obj.foo = r.string()
              break
            }
            case 2: {
              obj.bar = r.uint32()
              break
            }
            default: {
              r.skipType(tag & 7)
              break
            }
          }
        }

        return obj
      }, function * (r, length, prefix) {
        const end = length == null ? r.len : r.pos + length

        if (prefix !== '.') {
          yield {
            field: prefix.endsWith('.') ? prefix.substring(0, prefix.length - 1) : prefix,
            type: 'start',
            message: 'SubMessage'
          }
        }

        while (r.pos < end) {
          const tag = r.uint32()

          switch (tag >>> 3) {
            case 1: {
              yield {
                field: `${prefix}foo`,
                value: r.string()
              }
              break
            }
            case 2: {
              yield {
                field: `${prefix}bar`,
                value: r.uint32()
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
            message: 'SubMessage'
          }
        }
      })
    }

    return _codec
  }

  export interface SubMessageFooFieldEvent {
    field: '.foo'
    value: string
  }

  export interface SubMessageBarFieldEvent {
    field: '.bar'
    value: number
  }

  export function encode (obj: SubMessageInput): Uint8Array<ArrayBuffer> {
    return encodeMessage(obj, SubMessage.codec())
  }

  export function decode (buf: Uint8Array | Uint8ArrayList, opts?: DecodeOptions<SubMessage>): SubMessage {
    return decodeMessage(buf, SubMessage.codec(), opts)
  }

  export function stream (buf: Uint8Array | Uint8ArrayList, opts?: DecodeOptions<SubMessage>): Generator<SubMessageFooFieldEvent | SubMessageBarFieldEvent> {
    return streamMessage(buf, SubMessage.codec(), opts)
  }
}

export interface OneOfMessage {
  fieldOne?: string
  fieldTwo?: string
  fieldThree?: EnumType
  fieldFour?: EnumType
  fieldFive: string
  fieldSix?: SubMessage
  fieldSeven?: string
}

export interface OneOfMessageInput {
  fieldOne?: string
  fieldTwo?: string
  fieldThree?: EnumType
  fieldFour?: EnumType
  fieldFive?: string
  fieldSix?: SubMessageInput
  fieldSeven?: string
}

export namespace OneOfMessage {
  let _codec: Codec<OneOfMessage, OneOfMessageInput>

  export const codec = (): Codec<OneOfMessage, OneOfMessageInput> => {
    if (_codec == null) {
      _codec = message<OneOfMessage, OneOfMessageInput>((obj, w, opts = {}) => {
        if (opts.lengthDelimited !== false) {
          w.fork()
        }

        obj = { ...obj }

        if (obj.fieldTwo != null) {
          obj.fieldOne = undefined
        }

        if (obj.fieldOne != null) {
          obj.fieldTwo = undefined
        }

        if (obj.fieldFour != null) {
          obj.fieldThree = undefined
        }

        if (obj.fieldThree != null) {
          obj.fieldFour = undefined
        }

        if (obj.fieldSeven != null) {
          obj.fieldSix = undefined
        }

        if (obj.fieldSix != null) {
          obj.fieldSeven = undefined
        }

        if (obj.fieldOne != null) {
          w.uint32(10)
          w.string(obj.fieldOne)
        }

        if (obj.fieldTwo != null) {
          w.uint32(18)
          w.string(obj.fieldTwo)
        }

        if (obj.fieldThree != null) {
          w.uint32(24)
          EnumType.codec().encode(obj.fieldThree, w)
        }

        if (obj.fieldFour != null) {
          w.uint32(32)
          EnumType.codec().encode(obj.fieldFour, w)
        }

        if ((obj.fieldFive != null && obj.fieldFive !== '')) {
          w.uint32(42)
          w.string(obj.fieldFive)
        }

        if (obj.fieldSix != null) {
          w.uint32(50)
          SubMessage.codec().encode(obj.fieldSix, w)
        }

        if (obj.fieldSeven != null) {
          w.uint32(58)
          w.string(obj.fieldSeven)
        }

        if (opts.lengthDelimited !== false) {
          w.ldelim()
        }
      }, (r, length, opts = {}, target) => {
        const obj: any = target ?? {
          fieldFive: ''
        }

        const end = length == null ? r.len : r.pos + length

        while (r.pos < end) {
          const tag = r.uint32()

          switch (tag >>> 3) {
            case 1: {
              obj.fieldOne = r.string()

              if (obj.fieldTwo != null) {
                delete obj.fieldTwo
              }

              break
            }
            case 2: {
              obj.fieldTwo = r.string()

              if (obj.fieldOne != null) {
                delete obj.fieldOne
              }

              break
            }
            case 3: {
              obj.fieldThree = EnumType.codec().decode(r)

              if (obj.fieldFour != null) {
                delete obj.fieldFour
              }

              break
            }
            case 4: {
              obj.fieldFour = EnumType.codec().decode(r)

              if (obj.fieldThree != null) {
                delete obj.fieldThree
              }

              break
            }
            case 5: {
              obj.fieldFive = r.string()
              break
            }
            case 6: {
              obj.fieldSix = SubMessage.codec().decode(r, r.uint32(), {
                limits: opts.limits?.fieldSix
              }, obj.fieldSix)

              if (obj.fieldSeven != null) {
                delete obj.fieldSeven
              }

              break
            }
            case 7: {
              obj.fieldSeven = r.string()

              if (obj.fieldSix != null) {
                delete obj.fieldSix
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
        const end = length == null ? r.len : r.pos + length

        if (prefix !== '.') {
          yield {
            field: prefix.endsWith('.') ? prefix.substring(0, prefix.length - 1) : prefix,
            type: 'start',
            message: 'OneOfMessage'
          }
        }

        while (r.pos < end) {
          const tag = r.uint32()

          switch (tag >>> 3) {
            case 1: {
              yield {
                field: `${prefix}fieldOne`,
                value: r.string()
              }
              break
            }
            case 2: {
              yield {
                field: `${prefix}fieldTwo`,
                value: r.string()
              }
              break
            }
            case 3: {
              yield {
                field: `${prefix}fieldThree`,
                value: EnumType.codec().decode(r)
              }
              break
            }
            case 4: {
              yield {
                field: `${prefix}fieldFour`,
                value: EnumType.codec().decode(r)
              }
              break
            }
            case 5: {
              yield {
                field: `${prefix}fieldFive`,
                value: r.string()
              }
              break
            }
            case 6: {
              yield * SubMessage.codec().stream(r, r.uint32(), `${prefix}fieldSix.`, {
                limits: opts.limits?.fieldSix
              })

              break
            }
            case 7: {
              yield {
                field: `${prefix}fieldSeven`,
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
            message: 'OneOfMessage'
          }
        }
      })
    }

    return _codec
  }

  export interface OneOfMessageFieldOneFieldEvent {
    field: '.fieldOne'
    value: string
  }

  export interface OneOfMessageFieldTwoFieldEvent {
    field: '.fieldTwo'
    value: string
  }

  export interface OneOfMessageFieldThreeFieldEvent {
    field: '.fieldThree'
    value: EnumType
  }

  export interface OneOfMessageFieldFourFieldEvent {
    field: '.fieldFour'
    value: EnumType
  }

  export interface OneOfMessageFieldFiveFieldEvent {
    field: '.fieldFive'
    value: string
  }

  export interface OneOfMessageFieldSixMessageStart {
    field: '.fieldSix'
    type: 'start'
  }

  export interface OneOfMessageFieldSixMessageEnd {
    field: '.fieldSix'
    type: 'end'
  }

  export interface OneOfMessageFieldSixFooFieldEvent {
    field: '.fieldSix.foo'
    value: string
  }

  export interface OneOfMessageFieldSixBarFieldEvent {
    field: '.fieldSix.bar'
    value: number
  }

  export interface OneOfMessageFieldSevenFieldEvent {
    field: '.fieldSeven'
    value: string
  }

  export function encode (obj: OneOfMessageInput): Uint8Array<ArrayBuffer> {
    return encodeMessage(obj, OneOfMessage.codec())
  }

  export function decode (buf: Uint8Array | Uint8ArrayList, opts?: DecodeOptions<OneOfMessage>): OneOfMessage {
    return decodeMessage(buf, OneOfMessage.codec(), opts)
  }

  export function stream (buf: Uint8Array | Uint8ArrayList, opts?: DecodeOptions<OneOfMessage>): Generator<OneOfMessageFieldOneFieldEvent | OneOfMessageFieldTwoFieldEvent | OneOfMessageFieldThreeFieldEvent | OneOfMessageFieldFourFieldEvent | OneOfMessageFieldFiveFieldEvent | OneOfMessageFieldSixMessageStart | OneOfMessageFieldSixMessageEnd | OneOfMessageFieldSixFooFieldEvent | OneOfMessageFieldSixBarFieldEvent | OneOfMessageFieldSevenFieldEvent> {
    return streamMessage(buf, OneOfMessage.codec(), opts)
  }
}

export interface MessageWithoutOneOfs {
  fieldOne: string
  fieldTwo: string
  fieldThree: EnumType
  fieldFour: EnumType
  fieldFive: string
  fieldSix?: SubMessage
  fieldSeven: string
}

export interface MessageWithoutOneOfsInput {
  fieldOne?: string
  fieldTwo?: string
  fieldThree?: EnumType
  fieldFour?: EnumType
  fieldFive?: string
  fieldSix?: SubMessageInput
  fieldSeven?: string
}

export namespace MessageWithoutOneOfs {
  let _codec: Codec<MessageWithoutOneOfs, MessageWithoutOneOfsInput>

  export const codec = (): Codec<MessageWithoutOneOfs, MessageWithoutOneOfsInput> => {
    if (_codec == null) {
      _codec = message<MessageWithoutOneOfs, MessageWithoutOneOfsInput>((obj, w, opts = {}) => {
        if (opts.lengthDelimited !== false) {
          w.fork()
        }

        if ((obj.fieldOne != null && obj.fieldOne !== '')) {
          w.uint32(10)
          w.string(obj.fieldOne)
        }

        if ((obj.fieldTwo != null && obj.fieldTwo !== '')) {
          w.uint32(18)
          w.string(obj.fieldTwo)
        }

        if (obj.fieldThree != null && __EnumTypeValues[obj.fieldThree] !== 0) {
          w.uint32(24)
          EnumType.codec().encode(obj.fieldThree, w)
        }

        if (obj.fieldFour != null && __EnumTypeValues[obj.fieldFour] !== 0) {
          w.uint32(32)
          EnumType.codec().encode(obj.fieldFour, w)
        }

        if ((obj.fieldFive != null && obj.fieldFive !== '')) {
          w.uint32(42)
          w.string(obj.fieldFive)
        }

        if (obj.fieldSix != null) {
          w.uint32(50)
          SubMessage.codec().encode(obj.fieldSix, w)
        }

        if ((obj.fieldSeven != null && obj.fieldSeven !== '')) {
          w.uint32(58)
          w.string(obj.fieldSeven)
        }

        if (opts.lengthDelimited !== false) {
          w.ldelim()
        }
      }, (r, length, opts = {}, target) => {
        const obj: any = target ?? {
          fieldOne: '',
          fieldTwo: '',
          fieldThree: EnumType.Val1,
          fieldFour: EnumType.Val1,
          fieldFive: '',
          fieldSeven: ''
        }

        const end = length == null ? r.len : r.pos + length

        while (r.pos < end) {
          const tag = r.uint32()

          switch (tag >>> 3) {
            case 1: {
              obj.fieldOne = r.string()
              break
            }
            case 2: {
              obj.fieldTwo = r.string()
              break
            }
            case 3: {
              obj.fieldThree = EnumType.codec().decode(r)
              break
            }
            case 4: {
              obj.fieldFour = EnumType.codec().decode(r)
              break
            }
            case 5: {
              obj.fieldFive = r.string()
              break
            }
            case 6: {
              obj.fieldSix = SubMessage.codec().decode(r, r.uint32(), {
                limits: opts.limits?.fieldSix
              }, obj.fieldSix)
              break
            }
            case 7: {
              obj.fieldSeven = r.string()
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
            message: 'MessageWithoutOneOfs'
          }
        }

        while (r.pos < end) {
          const tag = r.uint32()

          switch (tag >>> 3) {
            case 1: {
              yield {
                field: `${prefix}fieldOne`,
                value: r.string()
              }
              break
            }
            case 2: {
              yield {
                field: `${prefix}fieldTwo`,
                value: r.string()
              }
              break
            }
            case 3: {
              yield {
                field: `${prefix}fieldThree`,
                value: EnumType.codec().decode(r)
              }
              break
            }
            case 4: {
              yield {
                field: `${prefix}fieldFour`,
                value: EnumType.codec().decode(r)
              }
              break
            }
            case 5: {
              yield {
                field: `${prefix}fieldFive`,
                value: r.string()
              }
              break
            }
            case 6: {
              yield * SubMessage.codec().stream(r, r.uint32(), `${prefix}fieldSix.`, {
                limits: opts.limits?.fieldSix
              })

              break
            }
            case 7: {
              yield {
                field: `${prefix}fieldSeven`,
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
            message: 'MessageWithoutOneOfs'
          }
        }
      })
    }

    return _codec
  }

  export interface MessageWithoutOneOfsFieldOneFieldEvent {
    field: '.fieldOne'
    value: string
  }

  export interface MessageWithoutOneOfsFieldTwoFieldEvent {
    field: '.fieldTwo'
    value: string
  }

  export interface MessageWithoutOneOfsFieldThreeFieldEvent {
    field: '.fieldThree'
    value: EnumType
  }

  export interface MessageWithoutOneOfsFieldFourFieldEvent {
    field: '.fieldFour'
    value: EnumType
  }

  export interface MessageWithoutOneOfsFieldFiveFieldEvent {
    field: '.fieldFive'
    value: string
  }

  export interface MessageWithoutOneOfsFieldSixMessageStart {
    field: '.fieldSix'
    type: 'start'
  }

  export interface MessageWithoutOneOfsFieldSixMessageEnd {
    field: '.fieldSix'
    type: 'end'
  }

  export interface MessageWithoutOneOfsFieldSixFooFieldEvent {
    field: '.fieldSix.foo'
    value: string
  }

  export interface MessageWithoutOneOfsFieldSixBarFieldEvent {
    field: '.fieldSix.bar'
    value: number
  }

  export interface MessageWithoutOneOfsFieldSevenFieldEvent {
    field: '.fieldSeven'
    value: string
  }

  export function encode (obj: MessageWithoutOneOfsInput): Uint8Array<ArrayBuffer> {
    return encodeMessage(obj, MessageWithoutOneOfs.codec())
  }

  export function decode (buf: Uint8Array | Uint8ArrayList, opts?: DecodeOptions<MessageWithoutOneOfs>): MessageWithoutOneOfs {
    return decodeMessage(buf, MessageWithoutOneOfs.codec(), opts)
  }

  export function stream (buf: Uint8Array | Uint8ArrayList, opts?: DecodeOptions<MessageWithoutOneOfs>): Generator<MessageWithoutOneOfsFieldOneFieldEvent | MessageWithoutOneOfsFieldTwoFieldEvent | MessageWithoutOneOfsFieldThreeFieldEvent | MessageWithoutOneOfsFieldFourFieldEvent | MessageWithoutOneOfsFieldFiveFieldEvent | MessageWithoutOneOfsFieldSixMessageStart | MessageWithoutOneOfsFieldSixMessageEnd | MessageWithoutOneOfsFieldSixFooFieldEvent | MessageWithoutOneOfsFieldSixBarFieldEvent | MessageWithoutOneOfsFieldSevenFieldEvent> {
    return streamMessage(buf, MessageWithoutOneOfs.codec(), opts)
  }
}

export interface ThreeMemberOneOf {
  a?: string
  b?: string
  c?: string
}

export interface ThreeMemberOneOfInput {
  a?: string
  b?: string
  c?: string
}

export namespace ThreeMemberOneOf {
  let _codec: Codec<ThreeMemberOneOf, ThreeMemberOneOfInput>

  export const codec = (): Codec<ThreeMemberOneOf, ThreeMemberOneOfInput> => {
    if (_codec == null) {
      _codec = message<ThreeMemberOneOf, ThreeMemberOneOfInput>((obj, w, opts = {}) => {
        if (opts.lengthDelimited !== false) {
          w.fork()
        }

        obj = { ...obj }

        if (obj.c != null) {
          obj.b = undefined
          obj.a = undefined
        }

        if (obj.b != null) {
          obj.c = undefined
          obj.a = undefined
        }

        if (obj.a != null) {
          obj.c = undefined
          obj.b = undefined
        }

        if (obj.a != null) {
          w.uint32(10)
          w.string(obj.a)
        }

        if (obj.b != null) {
          w.uint32(18)
          w.string(obj.b)
        }

        if (obj.c != null) {
          w.uint32(26)
          w.string(obj.c)
        }

        if (opts.lengthDelimited !== false) {
          w.ldelim()
        }
      }, (r, length, _opts, target) => {
        const obj: any = target ?? {}

        const end = length == null ? r.len : r.pos + length

        while (r.pos < end) {
          const tag = r.uint32()

          switch (tag >>> 3) {
            case 1: {
              obj.a = r.string()

              if (obj.b != null) {
                delete obj.b
              }

              if (obj.c != null) {
                delete obj.c
              }

              break
            }
            case 2: {
              obj.b = r.string()

              if (obj.a != null) {
                delete obj.a
              }

              if (obj.c != null) {
                delete obj.c
              }

              break
            }
            case 3: {
              obj.c = r.string()

              if (obj.a != null) {
                delete obj.a
              }

              if (obj.b != null) {
                delete obj.b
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
      }, function * (r, length, prefix) {
        const end = length == null ? r.len : r.pos + length

        if (prefix !== '.') {
          yield {
            field: prefix.endsWith('.') ? prefix.substring(0, prefix.length - 1) : prefix,
            type: 'start',
            message: 'ThreeMemberOneOf'
          }
        }

        while (r.pos < end) {
          const tag = r.uint32()

          switch (tag >>> 3) {
            case 1: {
              yield {
                field: `${prefix}a`,
                value: r.string()
              }
              break
            }
            case 2: {
              yield {
                field: `${prefix}b`,
                value: r.string()
              }
              break
            }
            case 3: {
              yield {
                field: `${prefix}c`,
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
            message: 'ThreeMemberOneOf'
          }
        }
      })
    }

    return _codec
  }

  export interface ThreeMemberOneOfAFieldEvent {
    field: '.a'
    value: string
  }

  export interface ThreeMemberOneOfBFieldEvent {
    field: '.b'
    value: string
  }

  export interface ThreeMemberOneOfCFieldEvent {
    field: '.c'
    value: string
  }

  export function encode (obj: ThreeMemberOneOfInput): Uint8Array<ArrayBuffer> {
    return encodeMessage(obj, ThreeMemberOneOf.codec())
  }

  export function decode (buf: Uint8Array | Uint8ArrayList, opts?: DecodeOptions<ThreeMemberOneOf>): ThreeMemberOneOf {
    return decodeMessage(buf, ThreeMemberOneOf.codec(), opts)
  }

  export function stream (buf: Uint8Array | Uint8ArrayList, opts?: DecodeOptions<ThreeMemberOneOf>): Generator<ThreeMemberOneOfAFieldEvent | ThreeMemberOneOfBFieldEvent | ThreeMemberOneOfCFieldEvent> {
    return streamMessage(buf, ThreeMemberOneOf.codec(), opts)
  }
}

export interface OneOfParent {
  child?: OneOfMessage
}

export interface OneOfParentInput {
  child?: OneOfMessageInput
}

export namespace OneOfParent {
  let _codec: Codec<OneOfParent, OneOfParentInput>

  export const codec = (): Codec<OneOfParent, OneOfParentInput> => {
    if (_codec == null) {
      _codec = message<OneOfParent, OneOfParentInput>((obj, w, opts = {}) => {
        if (opts.lengthDelimited !== false) {
          w.fork()
        }

        if (obj.child != null) {
          w.uint32(10)
          OneOfMessage.codec().encode(obj.child, w)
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
              obj.child = OneOfMessage.codec().decode(r, r.uint32(), {
                limits: opts.limits?.child
              }, obj.child)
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
            message: 'OneOfParent'
          }
        }

        while (r.pos < end) {
          const tag = r.uint32()

          switch (tag >>> 3) {
            case 1: {
              yield * OneOfMessage.codec().stream(r, r.uint32(), `${prefix}child.`, {
                limits: opts.limits?.child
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
            message: 'OneOfParent'
          }
        }
      })
    }

    return _codec
  }

  export interface OneOfParentChildMessageStart {
    field: '.child'
    type: 'start'
  }

  export interface OneOfParentChildMessageEnd {
    field: '.child'
    type: 'end'
  }

  export interface OneOfParentChildFieldOneFieldEvent {
    field: '.child.fieldOne'
    value: string
  }

  export interface OneOfParentChildFieldTwoFieldEvent {
    field: '.child.fieldTwo'
    value: string
  }

  export interface OneOfParentChildFieldThreeFieldEvent {
    field: '.child.fieldThree'
    value: EnumType
  }

  export interface OneOfParentChildFieldFourFieldEvent {
    field: '.child.fieldFour'
    value: EnumType
  }

  export interface OneOfParentChildFieldFiveFieldEvent {
    field: '.child.fieldFive'
    value: string
  }

  export interface OneOfParentChildFieldSixMessageStart {
    field: '.child.fieldSix'
    type: 'start'
  }

  export interface OneOfParentChildFieldSixMessageEnd {
    field: '.child.fieldSix'
    type: 'end'
  }

  export interface OneOfParentChildFieldSixFooFieldEvent {
    field: '.child.fieldSix.foo'
    value: string
  }

  export interface OneOfParentChildFieldSixBarFieldEvent {
    field: '.child.fieldSix.bar'
    value: number
  }

  export interface OneOfParentChildFieldSevenFieldEvent {
    field: '.child.fieldSeven'
    value: string
  }

  export function encode (obj: OneOfParentInput): Uint8Array<ArrayBuffer> {
    return encodeMessage(obj, OneOfParent.codec())
  }

  export function decode (buf: Uint8Array | Uint8ArrayList, opts?: DecodeOptions<OneOfParent>): OneOfParent {
    return decodeMessage(buf, OneOfParent.codec(), opts)
  }

  export function stream (buf: Uint8Array | Uint8ArrayList, opts?: DecodeOptions<OneOfParent>): Generator<OneOfParentChildMessageStart | OneOfParentChildMessageEnd | OneOfParentChildFieldOneFieldEvent | OneOfParentChildFieldTwoFieldEvent | OneOfParentChildFieldThreeFieldEvent | OneOfParentChildFieldFourFieldEvent | OneOfParentChildFieldFiveFieldEvent | OneOfParentChildFieldSixMessageStart | OneOfParentChildFieldSixMessageEnd | OneOfParentChildFieldSixFooFieldEvent | OneOfParentChildFieldSixBarFieldEvent | OneOfParentChildFieldSevenFieldEvent> {
    return streamMessage(buf, OneOfParent.codec(), opts)
  }
}
