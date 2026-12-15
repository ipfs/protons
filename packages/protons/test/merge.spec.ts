import { expect } from 'aegir/chai'
import all from 'it-all'
import { concat as uint8ArrayConcat } from 'uint8arrays/concat'
import { MergeOuter, MergeWrap } from './fixtures/merge.ts'
import type { MergeOuterInput, MergeWrapInput } from './fixtures/merge.ts'

/**
 * Encode each message separately and concatenate the bytes, which the
 * protobuf spec says must decode the same as a single merged message
 */
function concatenated (...messages: MergeOuterInput[]): Uint8Array {
  return uint8ArrayConcat(messages.map(m => MergeOuter.encode(m)))
}

function concatenatedWraps (...messages: MergeWrapInput[]): Uint8Array {
  return uint8ArrayConcat(messages.map(m => MergeWrap.encode(m)))
}

describe('merge', () => {
  it('should merge a repeated singular message field', () => {
    const buf = concatenated({
      inner: { items: ['a'], name: 'first', count: 1 }
    }, {
      inner: { items: ['b'], name: 'second' }
    })

    const decoded = MergeOuter.decode(buf)

    expect(decoded.inner?.items).to.deep.equal(['a', 'b'])
    expect(decoded.inner?.name).to.equal('second')
    expect(decoded.inner?.count).to.equal(1)
  })

  it('should merge nested singular message fields', () => {
    const buf = concatenated({
      inner: { leaf: { values: [1, 2], label: 'x' } }
    }, {
      inner: { leaf: { values: [3] } }
    }, {
      inner: { leaf: { label: 'y' } }
    })

    const decoded = MergeOuter.decode(buf)

    expect(decoded.inner?.leaf?.values).to.deep.equal([1, 2, 3])
    expect(decoded.inner?.leaf?.label).to.equal('y')
  })

  it('should replace map values with the same key instead of merging them', () => {
    const buf = concatenated({
      inner: { leaves: new Map([['k', { values: [1] }], ['a', { values: [5] }]]) }
    }, {
      inner: { leaves: new Map([['k', { values: [2] }]]) }
    })

    const decoded = MergeOuter.decode(buf)

    expect(decoded.inner?.leaves.get('k')?.values).to.deep.equal([2])
    expect(decoded.inner?.leaves.get('a')?.values).to.deep.equal([5])
  })

  it('should merge a message field that is a oneof member', () => {
    const buf = concatenated({
      leafChoice: { values: [1] }
    }, {
      leafChoice: { values: [2], label: 'z' }
    })

    const decoded = MergeOuter.decode(buf)

    expect(decoded.leafChoice?.values).to.deep.equal([1, 2])
    expect(decoded.leafChoice?.label).to.equal('z')
  })

  it('should not merge a oneof member with an earlier copy cleared by another member', () => {
    const buf = concatenated({
      leafChoice: { values: [1], label: 'a' }
    }, {
      text: 't'
    }, {
      leafChoice: { values: [2] }
    })

    const decoded = MergeOuter.decode(buf)

    expect(decoded.leafChoice?.values).to.deep.equal([2])
    expect(decoded.leafChoice?.label).to.equal('')
    expect(decoded).to.not.have.property('text')
  })

  it('should keep the oneof member that arrives last in a merged message', () => {
    const textThenLeaf = MergeWrap.decode(concatenatedWraps({
      outer: { text: 't' }
    }, {
      outer: { leafChoice: { values: [2] } }
    }))

    expect(textThenLeaf.outer?.leafChoice?.values).to.deep.equal([2])
    expect(textThenLeaf.outer).to.not.have.property('text')

    const leafThenText = MergeWrap.decode(concatenatedWraps({
      outer: { leafChoice: { values: [1] } }
    }, {
      outer: { text: 't' }
    }))

    expect(leafThenText.outer?.text).to.equal('t')
    expect(leafThenText.outer).to.not.have.property('leafChoice')
  })

  it('should merge the same oneof member across copies of a merged message', () => {
    const decoded = MergeWrap.decode(concatenatedWraps({
      outer: { leafChoice: { values: [1], label: 'a' } }
    }, {
      outer: { leafChoice: { values: [2] } }
    }))

    expect(decoded.outer?.leafChoice?.values).to.deep.equal([1, 2])
    expect(decoded.outer?.leafChoice?.label).to.equal('a')
  })

  it('should not merge elements of a repeated message field', () => {
    const buf = concatenated({
      list: [{ items: ['a'] }]
    }, {
      list: [{ items: ['b'] }]
    })

    const decoded = MergeOuter.decode(buf)

    expect(decoded.list).to.have.lengthOf(2)
    expect(decoded.list[0].items).to.deep.equal(['a'])
    expect(decoded.list[1].items).to.deep.equal(['b'])
  })

  it('should apply limits to the merged field', () => {
    const buf = concatenated({
      inner: { items: ['a'] }
    }, {
      inner: { items: ['b'] }
    })

    expect(() => MergeOuter.decode(buf, {
      limits: {
        inner: {
          items: 1
        }
      }
    })).to.throw().with.property('name', 'MaxLengthError')
  })

  it('should stream each occurrence of a repeated singular message field', () => {
    const buf = concatenated({
      inner: { items: ['a'] }
    }, {
      inner: { items: ['b'] }
    })

    const items = all(MergeOuter.stream(buf))
      .filter(evt => evt.field === '.inner.items[]')

    // the streaming decoder does not merge: each occurrence is streamed on its
    // own, so array indexes start again from 0 for the second occurrence

    expect(items).to.deep.equal([{
      field: '.inner.items[]',
      index: 0,
      value: 'a'
    }, {
      field: '.inner.items[]',
      index: 0,
      value: 'b'
    }])
  })
})
