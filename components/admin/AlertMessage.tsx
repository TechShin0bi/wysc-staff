"use client";
import ImageWithBasePath from "@/components/imageWithBasePath";

const AlertMessage = () => {
    return (
        <div className="alert-message">
            <div
                className="alert alert-success rounded-pill d-flex align-items-center justify-content-between border-success mb-4"
                role="alert"
            >
                <div className="d-flex align-items-center">
                    <span className="me-1 avatar avatar-sm flex-shrink-0">
                        <ImageWithBasePath
                            src="/assets/img/profiles/avatar-27.jpg"
                            alt="Img"
                            className="img-fluid rounded-circle"
                        />
                    </span>
                    <p>
                        Fahed III,C has paid Fees for the <strong className="mx-1">“Term1”</strong>
                    </p>
                </div>
                <button type="button" className="btn-close p-0" data-bs-dismiss="alert" aria-label="Close">
                    <span>
                        <i className="ti ti-x" />
                    </span>
                </button>
            </div>
        </div>
    );
};

export default AlertMessage;
