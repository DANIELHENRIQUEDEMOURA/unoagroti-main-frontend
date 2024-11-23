import IframeWrapper from "../../../../iframe/IframeWrapper";

export default function Home() {

    return (
        <IframeWrapper
            src={'http://localhost:3333/signin'}
            title={'Recomendação de fungicidas baseado em análises foliares da cultura do milho'}
        />
    )
}
