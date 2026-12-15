import { expect } from 'aegir/chai'
import { concat } from 'uint8arrays/concat'
import { EnumType, MessageWithoutOneOfs, OneOfMessage, OneOfParent, ThreeMemberOneOf } from './fixtures/oneof.ts'
import { testEncodings } from './utils/compat.ts'
import type { MessageWithoutOneOfsInput } from './fixtures/oneof.ts'

describe('oneof', () => {
  it('should only encode one field', () => {
    const obj: OneOfMessage = {
      fieldOne: 'fieldOne',
      fieldTwo: 'fieldTwo',
      fieldThree: EnumType.Val2,
      fieldFour: EnumType.Val2,
      fieldFive: 'fieldFive'
    }

    const buf = OneOfMessage.encode(obj)
    const decoded = OneOfMessage.decode(buf)

    expect(decoded.fieldOne).to.be.undefined()
    expect(decoded.fieldTwo).to.equal(obj.fieldTwo)
    expect(decoded.fieldThree).to.be.undefined()
    expect(decoded.fieldFour).to.equal(obj.fieldFour)
    expect(decoded.fieldFive).to.equal(obj.fieldFive)
  })

  it('should only decode one field', () => {
    const obj: MessageWithoutOneOfsInput = {
      fieldOne: 'fieldOne',
      fieldTwo: 'fieldTwo',
      fieldThree: EnumType.Val2,
      fieldFour: EnumType.Val2,
      fieldFive: 'fieldFive'
    }

    const buf = MessageWithoutOneOfs.encode(obj)
    const decoded = OneOfMessage.decode(buf)

    expect(decoded.fieldOne).to.be.undefined()
    expect(decoded.fieldTwo).to.equal(obj.fieldTwo)
    expect(decoded.fieldThree).to.be.undefined()
    expect(decoded.fieldFour).to.equal(obj.fieldFour)
    expect(decoded.fieldFive).to.equal(obj.fieldFive)
  })

  it('should encode to same bytes as other implementations', () => {
    const obj: OneOfMessage = {
      fieldOne: 'fieldOne',
      fieldThree: EnumType.Val2,
      fieldFive: 'fieldFive'
    }

    testEncodings(obj, OneOfMessage, './test/fixtures/oneof.proto', 'OneOfMessage')
  })

  describe('decoding resolves members by wire order', () => {
    /**
     * Concatenate encodings that share OneOfMessage's field numbers but have no
     * oneofs. Later arguments come later on the wire, defaults are not written
     */
    function wire (...objs: MessageWithoutOneOfsInput[]): Uint8Array {
      return concat(objs.map(obj => MessageWithoutOneOfs.encode(obj)))
    }

    it('should keep the last scalar on the wire when it is declared first', () => {
      const decoded = OneOfMessage.decode(wire({ fieldTwo: 'two' }, { fieldOne: 'one' }))

      expect(decoded).to.have.property('fieldOne', 'one')
      expect(decoded).to.not.have.property('fieldTwo')
    })

    it('should keep the last scalar on the wire when it is declared last', () => {
      const decoded = OneOfMessage.decode(wire({ fieldOne: 'one' }, { fieldTwo: 'two' }))

      expect(decoded).to.have.property('fieldTwo', 'two')
      expect(decoded).to.not.have.property('fieldOne')
    })

    it('should keep the last enum on the wire', () => {
      const decoded = OneOfMessage.decode(wire({ fieldFour: EnumType.Val2 }, { fieldThree: EnumType.Val2 }))

      expect(decoded).to.have.property('fieldThree', EnumType.Val2)
      expect(decoded).to.not.have.property('fieldFour')
    })

    it('should keep a message that follows a scalar on the wire', () => {
      const decoded = OneOfMessage.decode(wire({ fieldSeven: 'seven' }, { fieldSix: { foo: 'foo', bar: 1 } }))

      expect(decoded).to.have.deep.property('fieldSix', { foo: 'foo', bar: 1 })
      expect(decoded).to.not.have.property('fieldSeven')
    })

    it('should keep a scalar that follows a message on the wire', () => {
      const decoded = OneOfMessage.decode(wire({ fieldSix: { foo: 'foo', bar: 1 } }, { fieldSeven: 'seven' }))

      expect(decoded).to.have.property('fieldSeven', 'seven')
      expect(decoded).to.not.have.property('fieldSix')
    })

    it('should resolve each oneof independently', () => {
      const decoded = OneOfMessage.decode(wire(
        { fieldTwo: 'two', fieldFour: EnumType.Val2, fieldSix: { foo: 'foo', bar: 1 } },
        { fieldOne: 'one', fieldFive: 'five' },
        { fieldThree: EnumType.Val2, fieldSeven: 'seven' }
      ))

      expect(decoded).to.deep.equal({
        fieldOne: 'one',
        fieldThree: EnumType.Val2,
        fieldFive: 'five',
        fieldSeven: 'seven'
      })
    })

    it('should keep a member that is cleared and then set again', () => {
      const decoded = OneOfMessage.decode(wire({ fieldOne: 'first' }, { fieldTwo: 'two' }, { fieldOne: 'one' }))

      expect(decoded).to.have.property('fieldOne', 'one')
      expect(decoded).to.not.have.property('fieldTwo')
    })

    // only meaningful once #217 merges repeated sub-messages
    it('should decode a message member that is cleared and then set again from scratch', () => {
      const decoded = OneOfMessage.decode(wire(
        { fieldSix: { foo: 'a', bar: 1 } },
        { fieldSeven: 'seven' },
        { fieldSix: { foo: 'b' } }
      ))

      expect(decoded).to.have.deep.property('fieldSix', { foo: 'b', bar: 0 })
      expect(decoded).to.not.have.property('fieldSeven')
    })

    it('should clear every other member of a oneof with more than two members', () => {
      // not in declaration order
      const decoded = ThreeMemberOneOf.decode(concat([
        ThreeMemberOneOf.encode({ c: 'c' }),
        ThreeMemberOneOf.encode({ a: 'a' }),
        ThreeMemberOneOf.encode({ b: 'b' })
      ]))

      expect(decoded).to.deep.equal({ b: 'b' })
    })

    it('should keep a last member that has the default value', () => {
      const decoded = OneOfMessage.decode(concat([
        MessageWithoutOneOfs.encode({ fieldOne: 'one' }),
        // oneof members are written even when set to the default
        OneOfMessage.encode({ fieldTwo: '' })
      ]))

      expect(decoded).to.have.property('fieldTwo', '')
      expect(decoded).to.not.have.property('fieldOne')
    })

    it('should clear an earlier member that has the default value', () => {
      const decoded = OneOfMessage.decode(concat([
        OneOfMessage.encode({ fieldOne: '' }),
        MessageWithoutOneOfs.encode({ fieldTwo: 'two' })
      ]))

      expect(decoded).to.have.property('fieldTwo', 'two')
      expect(decoded).to.not.have.property('fieldOne')
    })

    // only meaningful once #217 merges repeated sub-messages
    it('should resolve a oneof in a sub-message that appears more than once', () => {
      const decoded = OneOfParent.decode(concat([
        OneOfParent.encode({ child: { fieldTwo: 'two' } }),
        OneOfParent.encode({ child: { fieldOne: 'one' } })
      ]))

      expect(decoded.child).to.have.property('fieldOne', 'one')
      expect(decoded.child).to.not.have.property('fieldTwo')
    })
  })

  it('should only encode the last declared member of a mixed oneof', () => {
    // decode without oneofs so an extra member would show up
    const decoded = MessageWithoutOneOfs.decode(OneOfMessage.encode({
      fieldSix: { foo: 'foo', bar: 1 },
      fieldSeven: 'seven'
    }))

    expect(decoded).to.have.property('fieldSeven', 'seven')
    expect(decoded).to.not.have.property('fieldSix')
  })
})
