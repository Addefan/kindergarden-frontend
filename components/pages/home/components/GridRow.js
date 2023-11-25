import React from "react";
import {CardLink} from "./CardLink";
import {Row} from "react-bootstrap";
import {Pages} from "../data/enum";
import {RedirectForm} from "../../../shared/moleculs/RedirectForm/RedirectForm";
import {Card} from "./Card";
import {CardTitle} from "./CardTitle";
import {RedirectButton} from "../styled";


export function GridRow({row}) {
    return (
        <div className="d-flex justify-content-center">
            <Row className="w-auto d-flex justify-content-start gap-2">
                {row.map(({title, url}, index) =>
                    <>
                    {title === Pages.TESTING_SYSTEM ?
                            (<Card key={index}>
                                <RedirectForm redirectURL={url} title={title} Button={
                                    <RedirectButton className="text-white">{title}</RedirectButton>
                                }>
                                </RedirectForm>
                            </Card>) :
                            (<CardLink key={index} url={url}>
                                <Card>
                                    <CardTitle title={title}/>
                                </Card>
                            </CardLink>)
                    }
                    </>
                )}
            </Row>
        </div>
    )
}